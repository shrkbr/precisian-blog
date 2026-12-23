---
title: "Shopify API: what the Admin API returns on orders, refunds and payouts"
description: "Shopify's GraphQL Admin API gives at least four answers to how much a store sold, and by default it only sees orders from the last 60 days."
slug: "shopify-api"
lang: "en"
translationKey: "api-da-shopify-dados-de-pedido"
publishedAt: 2026-12-22
tags: ["ecommerce", "data-discrepancy", "integration", "pipeline"]
draft: false
llmSummary: "Per Shopify's docs read December 17, 2026 (API version 2026-10), the GraphQL Admin API's Order object only exposes the last 60 days of orders by default, read_all_orders extends it, and since December 10, 2026 new custom apps must enable protected customer data access to read orders."
citations: ["https://shopify.dev/docs/api/usage/versioning", "https://shopify.dev/docs/api/admin-rest", "https://shopify.dev/docs/api/admin-graphql/latest/objects/Order", "https://shopify.dev/docs/api/admin-graphql/latest/queries/orders", "https://shopify.dev/docs/api/admin-graphql/latest/enums/OrderDisplayFinancialStatus", "https://shopify.dev/docs/api/admin-graphql/latest/objects/MoneyBag", "https://shopify.dev/docs/api/admin-graphql/latest/objects/ShopifyPaymentsPayout", "https://shopify.dev/docs/api/admin-graphql/latest/objects/ShopifyPaymentsBalanceTransaction", "https://shopify.dev/docs/api/usage/access-scopes", "https://shopify.dev/docs/apps/launch/protected-customer-data", "https://shopify.dev/changelog/new-custom-apps-must-enable-access-to-protected-customer-data", "https://shopify.dev/docs/apps/build/apis/graphql-admin/rate-limits", "https://shopify.dev/docs/apps/build/apis/graphql-admin/bulk-operations/queries", "https://shopify.dev/docs/api/admin-graphql/latest/enums/WebhookSubscriptionTopic", "https://shopify.dev/docs/apps/build/webhooks/ignore-duplicates", "https://shopify.dev/docs/apps/build/webhooks/troubleshooting-webhooks", "https://shopify.dev/docs/api/admin-graphql/latest/queries/shopifyqlQuery", "https://shopify.dev/docs/api/admin-graphql/latest/objects/InventoryItem", "https://shopify.dev/docs/api/admin-graphql/latest/mutations/orderDelete", "https://shopify.dev/changelog/rest-admin-api-draft-order-create-update-and-complete-now-redact-protected-customer-data"]
about: ["https://en.wikipedia.org/wiki/Shopify", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 10
cta: regua
---
The Shopify API for order data is the GraphQL Admin API, and its `Order` object answers "how much did we sell?" with at least four numbers: `totalPriceSet` (before returns), `currentTotalPriceSet` (after returns), `netPaymentSet` (received minus refunded) and, outside the order, the Shopify Payments payout that reaches the bank. By default it also only sees recent orders: *"Only the last 60 days' worth of orders from a store are accessible from the `Order` object by default"* ([Order object](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order), read December 17, 2026).

API version `2026-10`, which Shopify listed as "Latest stable" on December 17, 2026 ([API versioning](https://shopify.dev/docs/api/usage/versioning)), is the one every field below was checked against.

> **Shopify GraphQL Admin API**: the API an app uses to read and write a store's back-office data, including orders, refunds, transactions and Shopify Payments payouts. Shopify calls the REST Admin API *"a legacy API as of October 1, 2024"* and has required GraphQL for every new public app since April 1, 2025 ([REST Admin API](https://shopify.dev/docs/api/admin-rest)).

## What does the problem look like?

Take a hypothetical outdoor-gear brand in Denver, selling direct on Shopify and buying ads on Meta and Google. The controller books November revenue in the accounting system. The warehouse table built from the Admin API shows more for the same month, and the AI assistant the growth team connected to the store quotes a third figure. The Shopify Payments deposits that reached the bank in November come in under all three.

In January a second problem appears: the year-over-year job that used to return twelve months of orders brings back about two, and last year's columns are empty.

The money gaps come from which field and which object you read; the missing history comes from a scope.

## GraphQL or REST: which Shopify API should you use?

GraphQL. The REST Admin API is legacy, and since April 1, 2025 *"all new public apps must be built exclusively with the GraphQL Admin API"* ([REST Admin API](https://shopify.dev/docs/api/admin-rest)). REST hasn't been switched off: the same page warns that *"Some newer platform features may only be available in GraphQL,"* and REST is still receiving new restrictions. On December 16, 2026, its changelog announced that REST draft order create, update and complete *"now redact protected customer data"* ([Shopify changelog](https://shopify.dev/changelog/rest-admin-api-draft-order-create-update-and-complete-now-redact-protected-customer-data)).

Versions age on a schedule. Shopify *"releases a new API version every three months"* and supports each stable version *"for a minimum of 12 months."* An app pinned to a retired version doesn't error out: *"Shopify falls forward and responds using the oldest accessible stable version"* ([API versioning](https://shopify.dev/docs/api/usage/versioning)). As of December 17, 2026, `2025-10` and older are listed as unsupported, so a forgotten integration may already be getting answers from a version it was never tested on.

Inside GraphQL, the old scalar money fields on `Order` are deprecated too: `totalPrice`, `subtotalPrice`, `totalDiscounts`, `totalReceived`, `totalRefunded`, `netPayment` and `totalTax`, among others ([Order object](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order), "Deprecated fields").

## Which money fields does the Order object return?

The `*Set` money fields are `MoneyBag` objects, with `shopMoney` (*"Amount in shop currency"*) and `presentmentMoney` (*"Amount in presentment currency"*) ([MoneyBag](https://shopify.dev/docs/api/admin-graphql/latest/objects/MoneyBag)). Definitions below are quoted from the [Order object](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order) page:

| Field | What Shopify says | Changes after a return? |
|---|---|---|
| `totalPriceSet` | *"The total price of the order, before returns"*; *"This includes taxes and discounts"* | No |
| `currentTotalPriceSet` | *"The total price of the order, after returns"*, taxes and discounts included | Yes |
| `subtotalPriceSet` | Line items *"after discounts and before returns"*; includes tax only if `taxesIncluded` is `true` | No |
| `currentSubtotalPriceSet` | *"after returns and refunds"*, taxes and discounts included | Yes |
| `totalRefundedSet` | *"The total amount that was refunded"* | Grows |
| `totalReceivedSet` | *"The total amount received from the customer before returns"* | No |
| `netPaymentSet` | *"based on the total amount received minus the total amount refunded"* | Yes |
| `currentShippingPriceSet` | *"The current shipping price after applying refunds and discounts"* | Yes |

Two cautions from the same page. First, Shopify describes `currentSubtotalPriceSet` and `currentTotalPriceSet` with nearly identical wording, and doesn't spell out the difference; pull both on a sample of real orders before you pick one. Second, `totalShippingPriceSet` is defined as *"The total shipping costs returned to the customer,"* which is not what the name suggests. For shipping after refunds and discounts, use `currentShippingPriceSet`; `totalRefundedShippingSet` holds *"The total amount of shipping that was refunded."*

A round-number, synthetic example using the definitions on the [Order object](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order) page: a $500 order where the customer returns a $100 item keeps a `totalPriceSet` of $500, moves to a `currentTotalPriceSet` of $400 and shows a `totalRefundedSet` of $100. Summing the first measures what was sold; summing the second measures what stayed sold.

## Which financial status counts as a sale?

Shopify doesn't define one. `displayFinancialStatus` is *"An order's financial status for display in the Shopify admin"* ([Order object](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order)), and the enum has eight values: `AUTHORIZED`, `EXPIRED`, `PAID`, `PARTIALLY_PAID`, `PARTIALLY_REFUNDED`, `PENDING`, `REFUNDED`, `VOIDED` ([OrderDisplayFinancialStatus](https://shopify.dev/docs/api/admin-graphql/latest/enums/OrderDisplayFinancialStatus)). Shopify leaves `AUTHORIZED` and `PARTIALLY_REFUNDED` to you; whichever way you go, put it in the query comment, because two analysts can decide it differently.

Two more filters belong in every revenue query. `cancelledAt` *"Returns `null` if the order hasn't been canceled,"* and `test` marks orders placed through the Bogus Gateway or a provider in test mode, which *"can't be converted into a real order"* (same page).

## Where do refunds and payouts live?

Refunds sit inside the order. `refunds` lists *"money returned to customers for returned items, cancellations, or adjustments,"* and `transactions` lists *"A list of transactions associated with the order"* ([Order object](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order)). The original total doesn't change when a refund happens; the `current*` fields do. A December return on a November order lowers November's `currentTotalPriceSet`, so a November report saved in early December stops matching the store a few weeks later.

Processing fees aren't among the `Order` money fields above. For stores on Shopify Payments, they live in two other objects:

| Object | What Shopify says | Key fields |
|---|---|---|
| `ShopifyPaymentsBalanceTransaction` | *"Records money movement from charges, refunds, payouts, adjustments"*; *"Includes the gross amount, processing fees, and resulting net amount"* | `amount`, `fee`, `net`, `type`, `associatedOrder`, `associatedPayout`, `transactionDate` |
| `ShopifyPaymentsPayout` | *"A transfer of funds between a merchant's Shopify Payments balance and their `ShopifyPaymentsBankAccount`"* | `net`, `issuedAt`, `status`, `summary` (`gross` is deprecated) |

Sources: [ShopifyPaymentsBalanceTransaction](https://shopify.dev/docs/api/admin-graphql/latest/objects/ShopifyPaymentsBalanceTransaction) and [ShopifyPaymentsPayout](https://shopify.dev/docs/api/admin-graphql/latest/objects/ShopifyPaymentsPayout), read December 17, 2026.

Continuing the synthetic example: if the $500 charge carries a $14.80 `fee`, its balance transaction shows `amount` $500.00 and `net` $485.20. A margin model built only on the `Order` money fields doesn't see that $14.80. The link from an order to the money is the balance transaction's `associatedOrder` and `sourceOrderTransactionId`; we found no Shopify page that maps a payout back to a list of orders directly.

Reading these objects needs its own scope. `read_shopify_payments_payouts` covers payouts and balance transactions, and the store user needs the `view_payouts` permission ([access scopes](https://shopify.dev/docs/api/usage/access-scopes); [ShopifyPaymentsPayout](https://shopify.dev/docs/api/admin-graphql/latest/objects/ShopifyPaymentsPayout)).

## Why does the API only show 60 days of orders?

Because that's the default scope. `read_orders` and `write_orders` *"cover orders created within the last 60 days"* ([access scopes](https://shopify.dev/docs/api/usage/access-scopes)). Full history needs `read_all_orders`, which *"Doesn't grant access on its own"* and must be declared alongside `read_orders` or `write_orders`.

Who needs Shopify's approval depends on who built the app. An app from a Partner organization requests it in the Dev Dashboard (Apps, Settings, Access requests, "Read all orders"). An app *"created in the Dev Dashboard under a merchant organization for use on stores in that organization"* doesn't need to request approval (same page). And `read_marketplace_orders` is not a shortcut: it returns *"only the orders attributed to your app, not every order on the store."*

## What changed for custom apps on December 10, 2026?

New custom apps must enable protected customer data access before reading customer data, and Shopify's level 1 description names data *"such as customers and orders."* The changelog says: *"Starting today, all apps need access to protected customer data before they can read customer data,"* and the change *"affects custom apps created on or after December 10, 2026,"* while older custom apps *"keep their existing access"* ([Shopify changelog](https://shopify.dev/changelog/new-custom-apps-must-enable-access-to-protected-customer-data), read December 17, 2026). Level 1 covers customer data *"excluding name, address, phone, and email fields"*; level 2 includes them. For custom apps, *"you request both levels in the Dev Dashboard, and Shopify grants them right away"*; public apps go through review ([protected customer data](https://shopify.dev/docs/apps/launch/protected-customer-data)).

Without that access, the page documents what happens: queries return `null` with an error such as *"This app is not approved to access the Customer object,"* missing scopes return `ACCESS_DENIED`, and unapproved fields come back redacted. An agent built this month on a fresh custom app can hit either result without anyone noticing that the answer is incomplete.

The aggregate report path asks for more access. `shopifyqlQuery` requires `read_reports` *"Also: Level 2 access to Customer data including name, address, phone, and email fields"* ([shopifyqlQuery](https://shopify.dev/docs/api/admin-graphql/latest/queries/shopifyqlQuery)). Getting a total sales figure from ShopifyQL means granting the most sensitive customer access tier.

## What are the Admin API rate limits?

Shopify limits by query cost. Limits are *"based on calculated query cost"* and apply per app and store ([rate limits](https://shopify.dev/docs/apps/build/apis/graphql-admin/rate-limits), read December 17, 2026):

| Plan (as Shopify labels it) | Points restored per second | Bucket size |
|---|---|---|
| Standard | 100 | 2,000 |
| Advanced | 200 | 4,000 |
| Shopify Plus | 1,000 | 20,000 |
| Shopify for enterprise (Commerce Components) | 2,000 | 40,000 |

*"A single query may not exceed a cost of 1,000 points, regardless of plan limits."* Objects cost 1, mutations 10, and connections are sized by `first` and `last`. The page also warns that totals and nested connections can force Shopify to process every related record and *"can return an `INTERNAL_SERVER_ERROR`"* even inside the budget. Current budget is reported in `extensions.cost.throttleStatus`.

For volume, Shopify points to bulk. Bulk operations *"don't have the max cost limits or rate limits that single queries have"* (same page). Since version `2026-01`, *"each app can run up to five bulk query operations per shop simultaneously,"* each must finish within 10 days, and the signed JSONL file URL *"will expire after one week"* ([bulk operations](https://shopify.dev/docs/apps/build/apis/graphql-admin/bulk-operations/queries)).

## Is the order webhook enough?

Not by itself. Topics such as `orders/create`, `orders/paid` and `refunds/create` announce events, and Shopify notes `refunds/create` fires *"independent from the movement of money"* ([WebhookSubscriptionTopic](https://shopify.dev/docs/api/admin-graphql/latest/enums/WebhookSubscriptionTopic)). Delivery has two documented failure modes. Duplicates: *"your app might receive the same webhook more than once,"* deduplicated by `X-Shopify-Webhook-Id` ([ignore duplicates](https://shopify.dev/docs/apps/build/webhooks/ignore-duplicates)). Loss: Shopify *"retries 8 times over the next 4 hours,"* and after 8 consecutive failures the subscription *"is automatically deleted if it was configured using the Admin API"* ([troubleshooting webhooks](https://shopify.dev/docs/apps/build/webhooks/troubleshooting-webhooks)). A listener that went down for an afternoon can lose a subscription created through the Admin API, and orders stop arriving until someone recreates it. A periodic bulk reconciliation catches that.

## How do you diagnose your Shopify extraction?

Pick a month that closed more than 60 days ago, past the default cutoff of the [order scopes](https://shopify.dev/docs/api/usage/access-scopes), so late refunds and the scope limit both have time to appear:

| Check | Where to look | What a mismatch means |
|---|---|---|
| Scope | App's granted scopes | `read_orders` without `read_all_orders`: history stops at 60 days |
| Protected data | Dev Dashboard, app created on or after December 10, 2026 | `null` or `ACCESS_DENIED` on orders |
| Revenue field | Stored column | `totalPriceSet` compared against a report that nets out returns |
| Deprecated field | App's query | `totalPrice` or `netPayment` still in use |
| Status filter | Extraction `WHERE` | `PENDING`, `AUTHORIZED` or `VOIDED` counted as sales |
| Cleanup | `test` and `cancelledAt` | Test or canceled orders inside revenue |
| Fees | `ShopifyPaymentsBalanceTransaction.fee` | Margin computed without processing fees |
| Webhook | Active subscriptions | Subscription deleted, silent gap in orders |

A minimal check for September 2026, using the `created_at` filter and cursor pagination documented on the [orders query](https://shopify.dev/docs/api/admin-graphql/latest/queries/orders):

```graphql
query {
  orders(first: 50, query: "created_at:>=2026-09-01 created_at:<2026-10-01") {
    nodes {
      name
      test
      cancelledAt
      displayFinancialStatus
      totalPriceSet { shopMoney { amount currencyCode } }
      currentTotalPriceSet { shopMoney { amount currencyCode } }
      totalRefundedSet { shopMoney { amount } }
      netPaymentSet { shopMoney { amount } }
    }
    pageInfo { hasNextPage endCursor }
  }
}
```

If `hasNextPage` comes back `true`, repeat with `after: <endCursor>` until it turns `false`, or move the same selection into `bulkOperationRunQuery`.

## How do you fix it?

Pick the revenue field per report and put it in the report's name: "gross orders (`totalPriceSet`)", "kept after returns (`currentTotalPriceSet`)", "cash in (`netPaymentSet`)", "deposited (payout `net`)". Add the status filter and the currency to the same label. When [three MCP servers report three different revenues](https://precisian.io/blog/en/posts/three-mcps-three-revenues/) for one store, the label is what tells you which gap you're looking at.

On the extraction side:

1. **Request `read_all_orders` with `read_orders`** and confirm the history passes 60 days ([access scopes](https://shopify.dev/docs/api/usage/access-scopes)).
2. **Enable protected customer data** on any custom app created on or after December 10, 2026.
3. **Store both values**, the original and the `current*`, plus the date you read them.
4. **Store `shopMoney`** with its currency; treat `presentmentMoney` as what the customer saw.
5. **Reload orders that received refunds**, because an old order's current value moves.
6. **Pull balance transactions** if margin or cash matters, and reconcile by bulk even with webhooks running.

## When can't it be fixed?

**Deleted orders.** `orderDelete` *"Permanently deletes an `Order`"*, and Shopify warns *"You can't recover deleted orders"* ([orderDelete](https://shopify.dev/docs/api/admin-graphql/latest/mutations/orderDelete)). The 60-day default is different: grant `read_all_orders` and read the history again.

**Attribution.** `customerJourney`, `landingPageUrl` and `referrerUrl` are on the deprecated list ([Order object](https://shopify.dev/docs/api/admin-graphql/latest/objects/Order)). What remains is `customerJourneySummary`, *"The customer's visits and interactions with the online store before placing the order."* That's not the sale Google and Meta claim, and when checkout runs off-site the browser side breaks too, as covered in [redirect payments break the GA4 purchase](https://precisian.io/blog/en/posts/redirect-payments-break-ga4-purchase/).

**Cost of goods.** `Order` has price, discount, shipping and tax. Cost lives on the inventory item as `unitCost`, which can require the *"View product costs"* permission ([InventoryItem](https://shopify.dev/docs/api/admin-graphql/latest/objects/InventoryItem)), or in your ERP.

**A Shopify-only store with no ad spend to reconcile.** Shopify's own Analytics answers it; there's nothing to join.

## Where does Precisian fit?

Precisian's Shopify connector is being released, with no announced date. Once connected, orders land in a lake isolated per client, on Precisian's infrastructure, alongside Google Ads, Meta and other sources, and the Lake keeps the history of the whole contract, beyond what the source platforms offer. The revenue definition, with its field, status and currency, is versioned in the semantic layer, where the client's own AI, BI or automation reads it over MCP, API or a direct BI connection. Why the store and GA4 disagree in the first place is in [Shopify vs GA4 revenue](https://precisian.io/blog/en/posts/shopify-ga4-revenue-mismatch/), and the same order-data questions for Amazon are in [the Amazon SP-API](https://precisian.io/blog/en/posts/amazon-sp-api-sales-data/).

## What does this article not cover?

**Writes.** Creating, editing and refunding orders use mutations and `write_orders`.

**The Storefront API and Shopify's MCP servers.** What the buyer-side and developer MCP servers can and can't answer about sales is in [Shopify MCP servers explained](https://precisian.io/blog/en/posts/shopify-mcp-servers-explained/).

Run October, now closed, through `currentTotalPriceSet`, `netPaymentSet` and payout `net`, and see which gap is returns and which is fees. [See this article's question answered on a model retail operation with simulated data](https://precisian.io/en/demo?origem=blog.shopify-api.texto), with no contract commitment.
