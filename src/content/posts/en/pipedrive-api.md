---
title: "Pipedrive API: what it returns on won deals and pipeline, and is there an MCP?"
description: "The Pipedrive API returns won deals with value, status and won_time: what a rep entered, not billed revenue. Pipedrive announced an MCP on June 30, 2026."
slug: "pipedrive-api"
lang: "en"
translationKey: "pipedrive-api"
publishedAt: 2026-12-22
tags: ["integration", "data-discrepancy", "pipeline", "attribution", "mcp", "governance"]
draft: false
llmSummary: "Per Pipedrive's docs (read December 17, 2026), GET /api/v2/deals returns value, status and won_time, and the v1 deal endpoints have been out of support since August 1, 2026. Pipedrive defines a won deal as a sale made or a marketing goal met; the object has no payment field."
citations: ["https://developers.pipedrive.com/docs/api/v1/Deals", "https://pipedrive.readme.io/docs/pipedrive-api-v2", "https://pipedrive.readme.io/docs/pipedrive-api-v2-migration-guide", "https://developers.pipedrive.com/changelog/post/deprecation-of-selected-api-v1-endpoints", "https://developers.pipedrive.com/changelog/post/deprecated-apiv1-endpoints-become-out-of-support", "https://pipedrive.readme.io/docs/core-api-concepts-authentication", "https://pipedrive.readme.io/docs/marketplace-scopes-and-permissions-explanations", "https://pipedrive.readme.io/docs/core-api-concepts-rate-limiting", "https://pipedrive.readme.io/docs/guide-for-optimizing-api-usage", "https://pipedrive.readme.io/docs/guide-for-webhooks-v2", "https://developers.pipedrive.com/docs/api/v1/DealProducts", "https://support.pipedrive.com/en/article/how-can-i-edit-the-deal-won-time", "https://www.pipedrive.com/en/newsroom/pipedrive-launches-native-mcp-server-bringing-crm-workflows-directly-into-ai-assistants", "https://support.pipedrive.com/en/article/mcp-tools", "https://support.pipedrive.com/en/article/mcp-claude", "https://support.pipedrive.com/en/article/mcp-chatgpt"]
about: ["https://en.wikipedia.org/wiki/Pipedrive", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: regua
---
The Pipedrive API returns deals through `GET /api/v2/deals`, with `value`, `currency`, `status` (`open`, `won`, `lost` or `deleted`), `won_time`, `stage_id` and `pipeline_id` ([Deals reference](https://developers.pipedrive.com/docs/api/v1/Deals), read December 17, 2026). A won deal is whatever a rep marked as won: Pipedrive's own definition is a closed deal where "a sale was made, or the intended marketing goal was met." Pipedrive also announced an official MCP server on June 30, 2026, available on all plans.

> **Pipedrive API**: the REST API of the Pipedrive CRM, served from each company's own domain (`https://companydomain.pipedrive.com/api/v2/...`) and authorized with either an API token or OAuth 2.0. Version 2 covers deals, pipelines, stages, products, persons and organizations; parts of version 1 remain for endpoints that haven't moved ([API v2](https://pipedrive.readme.io/docs/pipedrive-api-v2)).

## What does the problem look like?

At the quarterly business review, the VP of Sales presents closed-won from Pipedrive and the controller presents billed revenue from the billing system, a smaller figure. Marketing asks which campaigns sourced the deals, and nobody can point to the join. Someone opens the API to settle it and finds the old report, built on `GET /v1/deals`, returning the same deal in a different shape than the new integration.

Each one has an address: what `value` measures, the v1-to-v2 switch, and the gap between a sales pipeline stage and a marketing funnel stage.

## What does the deals endpoint return?

Pipedrive describes the resource this way: "Deals represent ongoing, lost or won sales... Each deal has a monetary value and must be placed in a stage." The fields that matter for revenue and pipeline, defined in the [Deals reference](https://developers.pipedrive.com/docs/api/v1/Deals):

| Field | What Pipedrive says | What it means for you |
|---|---|---|
| `value` | "The value of the deal" | The amount typed into the deal, not the amount invoiced |
| `currency` | "The currency associated with the deal" | Can differ from deal to deal |
| `status` | `open`, `won`, `lost`, `deleted` | With no filter, every non-deleted deal comes back |
| `won_time` | "The date and time of changing the deal status as won" | When the status flipped, not when the customer paid |
| `close_time` | Can only be set if status is `won` or `lost` | Covers both outcomes |
| `expected_close_date` | "The expected close date of the deal" | The rep's forecast |
| `probability` | "The success probability percentage of the deal" | An integer percentage |
| `stage_id`, `pipeline_id` | Stage and pipeline IDs | Sales pipeline, not marketing funnel |

The v2 object still carries `acv`, `arr` and `mrr`, while `acv_currency`, `arr_currency` and `mrr_currency` were dropped because they were "always equivalent to the value of `currency`" ([migration guide](https://pipedrive.readme.io/docs/pipedrive-api-v2-migration-guide)). For a SaaS team those fields look like finance numbers, but they sit on the same deal record the rep edits.

A page holds up to 500 deals (default 100). Filters include `status`, `pipeline_id`, `stage_id`, `owner_id`, `updated_since` and `updated_until`; `updated_since` filters on `update_time`, not on the won date. Archived deals don't show up: the reference says the endpoint "Returns data about all not archived deals," and they have their own route, `GET /api/v2/deals/archived`. Line items come from `GET /api/v2/deals/{id}/products`, with `item_price`, `quantity`, `discount`, `tax` and `billing_frequency` ([Deal Products](https://developers.pipedrive.com/docs/api/v1/DealProducts)).

## What changed between API v1 and v2?

API v2 has been stable since March 13, 2025, and Pipedrive marks the matching v1 endpoints for deprecation with "a grace period of at least 1 year" ([API v2](https://pipedrive.readme.io/docs/pipedrive-api-v2)); for deals, pipelines and stages, the changelog gave less than that, as the table shows:

| Date | What happened | Source |
|---|---|---|
| April 14, 2025 | Deprecation of selected v1 endpoints announced, including `GET /v1/deals`, `/v1/pipelines` and `/v1/stages` | [changelog](https://developers.pipedrive.com/changelog/post/deprecation-of-selected-api-v1-endpoints) |
| December 31, 2025 | Last day of guaranteed access; after it, "availability and functionality will no longer be guaranteed" | same page |
| August 1, 2026 | Deprecated endpoints go out of support: they "may remain functional" but "may be changed or removed without further notice" | [changelog](https://developers.pipedrive.com/changelog/post/deprecated-apiv1-endpoints-become-out-of-support) |

The shape changed too, which is how two integrations end up reading one deal two ways. Per the [migration guide](https://pipedrive.readme.io/docs/pipedrive-api-v2-migration-guide), v2 uses RFC 3339 dates, cursor pagination instead of `start`, custom fields nested under `custom_fields` (a monetary one becomes `{ "value": 2300, "currency": "EUR" }`), `owner_id` instead of `user_id`, and no more `person_name`, `org_name` or `owner_name`. `weighted_value` is gone; the guide says it "can be derived as `value * probability/100`." In a synthetic, round-number example, a $50,000 deal with `probability` 40 contributes $20,000 to a weighted pipeline you now compute yourself.

Some endpoints stayed on v1: the value summary by status (`/api/v1/deals/summary`), the timeline (`/api/v1/deals/timeline`) and per-deal history (`/api/v1/deals/{id}/flow` and `/changelog`), per the reference.

## How do you get access to the Pipedrive API?

Two routes. A private integration uses an API token, sent in the `x-api-token` header; a distributed app uses OAuth 2.0 ([Authentication](https://pipedrive.readme.io/docs/core-api-concepts-authentication)). The token "is tied to a specific user and company, giving access to all user's data," and the docs warn: "You can only have one active API token at any time." Regenerating it breaks every integration still using the old one.

For a data pull, that ties the extract to one user. A token created by an account executive may not return the same deals as one created by an admin, depending on the account's visibility settings.

With OAuth, the read scope is `deals:read`, which covers "most of the data about deals and related entities," including pipelines, stages and statistics, but "does not include access to activities" beyond the last and next one ([scopes](https://pipedrive.readme.io/docs/marketplace-scopes-and-permissions-explanations)). `deals:full` adds create, update and delete.

## What are the Pipedrive API rate limits?

Pipedrive uses a daily token budget per company: 30,000 base tokens × the plan multiplier × the number of seats, shared by every integration on the account ([Rate limiting](https://pipedrive.readme.io/docs/core-api-concepts-rate-limiting), read December 17, 2026). Multipliers are Lite 1, Growth 2, Premium 5 and Ultimate 7. The budget resets at midnight in the server's time zone, and an exhausted account gets `429` until then. With OAuth, "tokens are drawn from the end-user's account budget" ([optimization guide](https://pipedrive.readme.io/docs/guide-for-optimizing-api-usage)).

In a synthetic, round-number example, a Growth account with 10 seats gets 30,000 × 2 × 10 = 600,000 tokens a day. The reference lists a cost of 10 next to `GET /api/v2/deals`, so reading 20,000 deals in pages of 500 is 40 pages, or 400 tokens. Cost becomes a problem when the same read repeats for every question an agent asks, because one budget covers the whole CRM.

On top of the daily budget there's a burst limit over a rolling 2-second window, per token ([Rate limiting](https://pipedrive.readme.io/docs/core-api-concepts-rate-limiting)): with an API token, 20 (Lite), 40 (Growth), 100 (Premium) and 120 (Ultimate) requests; with OAuth, 80, 160, 400 and 480. Search is capped at 10 requests per 2 seconds on every plan, and `GET /api/v2/deals/search` filtered by `status` returns at most 2,000 deals. The `x-ratelimit-remaining` and `x-daily-requests-left` headers show what's left.

## Is there an official Pipedrive MCP server?

Yes. Pipedrive announced a native MCP server on June 30, 2026, "available to customers on all Pipedrive plans," with OAuth and a "full audit trail" ([Pipedrive newsroom](https://www.pipedrive.com/en/newsroom/pipedrive-launches-native-mcp-server-bringing-crm-workflows-directly-into-ai-assistants), read December 17, 2026). The endpoint is `https://mcp.pipedrive.ai/mcp`, and "permissions are inherited from your existing Pipedrive role and visibility settings" ([Claude setup article](https://support.pipedrive.com/en/article/mcp-claude), updated November 3, 2026). That article, read December 17, 2026, carries no beta or preview label. Connecting it to ChatGPT requires a Pro, Business, Enterprise or Edu plan and developer mode ([ChatGPT setup article](https://support.pipedrive.com/en/article/mcp-chatgpt)).

The [tool list](https://support.pipedrive.com/en/article/mcp-tools) has `getDeals`, `getDeal`, `searchDeals`, `getStages` and `getAccountContext` for reading, plus `addDeal` and `updateDeal` for writing. A connector authorized by a user with edit rights can change deals, which is the governance question we cover in [MCP security for marketing data](https://precisian.io/blog/en/posts/mcp-security-marketing-data/). The list we read has no tool that summarizes won value, so "how much did we close this quarter" tends to become pagination and arithmetic done by the model, over the same rep-entered `value`.

## Why isn't a won deal revenue?

Because the deal object has no invoice, charge or payment field. That conclusion is our reading of the reference, and it rests on three documented facts:

1. **Won is a status a person sets.** "A deal is marked as WON when it's closed and a sale was made, or the intended marketing goal was met" ([Pipedrive support](https://support.pipedrive.com/en/article/how-can-i-edit-the-deal-won-time)). A met marketing goal counts too.
2. **The won date can be edited.** Users with deal admin rights change the won time in the UI, and the article covers the case of a deal marked won too early.
3. **The value is declared.** `value` is "the value of the deal." If the discount was given outside Pipedrive and nobody updated the deal or its products, `value` keeps the old amount.

In a synthetic, round-number example: four deals won in Q4 add up to $400,000 in `value`. Deal A, a $120,000 annual contract, starts billing in February. Deal B, $80,000, signed at 15% off and nobody updated the deal, so it invoices $68,000 in Q4. Deals C and D, $200,000 together, invoice in Q4. Pipedrive shows $400,000 closed-won in Q4; what those deals billed in Q4 is $268,000.

The funnel has the same mismatch. `stage_id` points to a stage in the sales pipeline; marketing's lead and MQL stages are defined in another tool, under another rule. Agreeing on which of these numbers counts as revenue is the subject of [one revenue definition for marketing and finance](https://precisian.io/blog/en/posts/marketing-finance-revenue-definition/).

## How do you check your own extract?

| Check | Where to look | What a problem looks like |
|---|---|---|
| API version | Request paths (`/v1/deals` or `/api/v2/deals`) | v1 deal endpoints, out of support since August 1, 2026 |
| Token owner | The user behind the `x-api-token` | A rep's token: the extract may cover only that rep's data |
| Date filter | `updated_since` used as a "won date" | A deal won in October and edited in November lands in November |
| Archived deals | `GET /api/v2/deals` total vs. the UI total | Archived deals drop out of the standard list |
| Currency | `currency` across won deals | `value` summed across currencies |
| Weighted pipeline | Code reading `weighted_value` | Field removed in v2 |
| Budget | `x-daily-requests-left` through the day | A load that stops on `429` before finishing |

## How do you fix it?

**Move every read that has a v2 route to v2** (deals, pipelines, stages, products), and isolate the calls that only exist on v1 (`/summary`, `/timeline`, `/flow`, `/changelog`). Mixing v1 and v2 in one report gives you `user_id` on one side, `owner_id` on the other, and custom fields in two places.

**Capture status changes when they happen.** Webhooks v2 fire on `create`, `change` and `delete` for `deal` and include a `previous` block with the fields that changed ([Webhooks v2](https://pipedrive.readme.io/docs/guide-for-webhooks-v2)). If you store every delivery, you keep the history of `status`, `value` and `won_time` even after someone edits them. Mind the limit: after 3 days in a row without a successful delivery, Pipedrive deletes the webhook.

**Extract with a dedicated integration user** that can see every deal, not with the token of whoever set up the integration.

**Write down the revenue definition.** Sales sums `value` by `won_time`, finance sums invoices, and treasury sums what cleared the bank. The key between a deal and an invoice (the deal ID stored in billing, or the reverse) has to exist before the first join. The same split shows up in other CRMs: see [HubSpot API](https://precisian.io/blog/en/posts/hubspot-api/) and [Salesforce API](https://precisian.io/blog/en/posts/salesforce-api/).

## When can't it be fixed?

**History nobody stored.** If `won_time` was edited and no webhook kept the prior value, the history endpoints the reference offers are `/flow` and `/changelog`, still on v1, and we found nothing in them guaranteeing that every date edit appears.

**Deals deleted more than 30 days ago.** The [migration guide](https://pipedrive.readme.io/docs/pipedrive-api-v2-migration-guide) says a deal with `is_deleted = true` is "fully deleted after 30 days of last activity." After that, `status=deleted` won't return it.

**A value that was never updated.** If the discount or the cancellation lives only in billing, Pipedrive doesn't have the real amount to give you. The right number is outside the CRM.

**When the CRM is already the ledger.** If a company sells only through Pipedrive, invoices exactly what it closes, and never joins pipeline to ad spend or to billing, the API plus Pipedrive's own reports cover it.

## Where does Precisian fit?

Pipedrive isn't one of Precisian's native connectors; it comes into the lake as an additional connection, next to native sources such as Google Ads, Meta and LinkedIn. Everything lands in a data lake isolated per client on Precisian's infrastructure. The definitions of closed-won, billed and collected, and the key between deal and invoice, are written and versioned in the semantic layer. The client's own AI, BI or automation consumes them through MCP, API or a direct BI connection.

## What does this article not cover?

Writes through the API (creating and editing deals), leads, activities and email sync.

Take last quarter's closed-won deals and count how many have an invoice in the same quarter, and how far their `value` sits from the billed amount. [See this article's question answered on a real lake](https://precisian.io/en/demo?utm_source=blog&utm_medium=cta&utm_campaign=pipedrive-api&utm_content=texto), with no contract commitment.
