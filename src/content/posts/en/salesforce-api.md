---
title: "Salesforce API: how to pull opportunity and revenue data out of the CRM"
description: "The Salesforce REST API (v68.0) returns opportunities through SOQL, 2,000 records per batch. Amount is an estimated sale amount, not recognized revenue."
slug: "salesforce-api"
lang: "en"
translationKey: "salesforce-api"
publishedAt: 2026-12-22
tags: ["integration", "pipeline", "data-discrepancy", "semantic-layer", "audit"]
draft: false
llmSummary: "The Salesforce REST API, version v68.0 (Winter '27), returns Opportunity records through SOQL at GET /services/data/v68.0/query, up to 2,000 records per batch. Salesforce documents the Amount field as 'Estimated total sale amount' (docs read December 17, 2026)."
citations: ["https://developer.salesforce.com/docs/platform/api-rest/guide/resources-query.html", "https://developer.salesforce.com/docs/platform/api-rest/guide/intro-rest-compatible-editions.html", "https://developer.salesforce.com/docs/platform/salesforce-app-limits-cheatsheet/guide/salesforce-app-limits-platform-api.html", "https://developer.salesforce.com/docs/platform/salesforce-app-limits-cheatsheet/guide/salesforce-app-limits-platform-bulkapi.html", "https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-intro.html", "https://developer.salesforce.com/docs/platform/api-asynch/guide/query-create-job.html", "https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html", "https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityhistory.html", "https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitystage.html", "https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitylineitem.html", "https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitysplit.html", "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-querying-currency-fields.html", "https://developer.salesforce.com/docs/platform/api-rest/guide/intro-oauth-and-connected-apps.html", "https://developer.salesforce.com/blogs/2026/04/salesforce-hosted-mcp-servers-are-now-generally-available"]
about: ["https://en.wikipedia.org/wiki/Salesforce", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 10
cta: regua
---
To pull opportunity and revenue data out of Salesforce, you query the `Opportunity` object with SOQL through the REST API, currently version `v68.0` (Winter '27): `GET /services/data/v68.0/query?q=...` returns `Amount`, `StageName`, `IsWon` and `CloseDate` in batches of up to 2,000 records ([REST API, Query](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-query.html), read December 17, 2026). For larger pulls, Salesforce points you to Bulk API 2.0. What comes back is bookings as the CRM records them: Salesforce documents `Amount` as *"Estimated total sale amount"* ([OpportunityHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityhistory.html)).

> **Salesforce API**: the set of Salesforce Platform interfaces (REST, SOAP, Bulk API 2.0) that read and write an org's records over HTTP, authorized by an OAuth 2.0 token issued to an external client app or a connected app ([REST API, OAuth](https://developer.salesforce.com/docs/platform/api-rest/guide/intro-oauth-and-connected-apps.html), read December 17, 2026).

## What does the problem look like?

Sales closes the quarter in Salesforce with a closed-won number. Finance closes the same quarter with a smaller one, and marketing has to pick which to divide pipeline spend by. Your nightly sync didn't change, and the gap is a different size every month.

The second symptom shows up mid-afternoon: the sync starts failing with `REQUEST_LIMIT_EXCEEDED` once long-running requests pass [25 concurrent](https://developer.salesforce.com/docs/platform/salesforce-app-limits-cheatsheet/guide/salesforce-app-limits-platform-api.html), and the CPQ integration and marketing automation platform, which share the org, fail with it.

`Amount` explains the first. The second comes down to every integration on the org drawing on the same limits.

## What does the API return for an opportunity?

Salesforce defines `Opportunity` as *"a sale or pending deal"* ([Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)). As of December 17, 2026, the object reference lists each field's type and properties but no descriptions, so the meanings below come from related objects whose pages do describe them.

| Field | Type | Salesforce's wording | Source |
|---|---|---|---|
| `Amount` | currency | *"Estimated total sale amount"* | [OpportunityHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityhistory.html) |
| `ExpectedRevenue` | currency, no Create/Update | *"Calculated revenue based on the `Amount` and `Probability` fields"* | [OpportunityHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityhistory.html) |
| `StageName` | picklist | Won and closed are derived from it | [OpportunityStage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitystage.html) |
| `IsWon`, `IsClosed` | boolean, no Update | Set by the stage | [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html) |
| `CloseDate` | date | Close date | [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html) |
| `HasOpportunityLineItem` | boolean | Whether the deal has product lines | [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html) |

A minimal closed-won pull for last quarter:

```sql
SELECT Id, Name, Amount, StageName, CloseDate, HasOpportunityLineItem
FROM Opportunity
WHERE IsWon = true AND CloseDate = LAST_QUARTER
```

The response carries `totalSize`, `done`, `nextRecordsUrl` and `records`. When `done` is `false`, keep following `nextRecordsUrl`. Spaces in the query go as `+` or `%20`; a bad query returns `MALFORMED_QUERY` ([Query](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-query.html)).

For backfills, Salesforce says *"Any data operation that includes more than 2,000 records is a good candidate for Bulk API 2.0"* ([Bulk API 2.0](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-intro.html)). A query job starts with `POST /services/data/vXX.X/jobs/query`, `operation` set to `query` or `queryAll` (which includes deleted records), and results come back as CSV ([Create a Query Job](https://developer.salesforce.com/docs/platform/api-asynch/guide/query-create-job.html)). The same intro warns that *"Salesforce doesn't guarantee a service level agreement."*

## Why isn't closed-won the same as recognized revenue?

Salesforce doesn't say that in so many words. It's our reading of three passages: `Opportunity` is *"a sale or pending deal,"* `Amount` is an *"Estimated total sale amount,"* and the revenue recognition date lives on the product line, in `ServiceDate`, described as *"Date when the product revenue will be recognized and the product quantity will be shipped"* ([OpportunityLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitylineitem.html)). The CRM holds the booking. Invoices, cash and churn live in your billing system and your ERP. How finance and marketing can agree on one revenue definition is in [marketing and finance revenue definition](https://precisian.io/blog/en/posts/marketing-finance-revenue-definition/).

Inside Salesforce, three mechanisms change what `Amount` means.

**Won is an org setting.** `IsWon` comes from the stage, and the `OpportunityStage` reference says *"Multiple opportunity stage values can represent a won opportunity"* ([OpportunityStage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitystage.html)). Two orgs filtering on `IsWon = true` can be counting different things.

**Products take over the field.** *"Creating an OpportunityLineItem increments the Opportunity `Amount` value by the `TotalPrice`,"* and *"The Opportunity `Amount` becomes a read-only field when the opportunity has line items. The API ignores any attempt to update this field… Update requests aren't rejected, but the updated value is ignored"* ([OpportunityLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitylineitem.html)). One closed-won total can mix rep-typed amounts with price-book math, and an integration that writes `Amount` back gets a success response while nothing changes.

**Currency and splits change the sum.** With multiple currencies enabled, *"currency data returned by using an aggregate function, such as `SUM()` or `MAX()`, is in the org's default currency,"* and you can't wrap an aggregate result in `convertCurrency()`. Without advanced currency management, *"the most recent conversion date entered is used"* ([Currency Fields](https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-querying-currency-fields.html)). `OpportunitySplit` *"credits one or more opportunity team members with a portion of the opportunity amount"* ([OpportunitySplit](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitysplit.html)), so summing splits answers how much credit each rep got.

A synthetic example with round numbers: your org's default currency is USD, and a Canadian customer signs a CAD 100,000 deal in March. Without advanced currency management, a grouped `SUM(Amount)` converts at the latest rate entered. If the latest rate entered works out to $0.70 per Canadian dollar, the report shows $70,000; at a March rate of $0.74 it would have been $74,000. Nothing in the response tells you about the $4,000.

## How do you get Salesforce API access?

Edition first. *"API access is enabled by default in Enterprise, Performance, Unlimited, and Developer Edition orgs,"* and *"Professional Edition orgs can add API access as an add-on"* ([Editions](https://developer.salesforce.com/docs/platform/api-rest/guide/intro-rest-compatible-editions.html)). An org without it returns `API_DISABLED_FOR_ORG`. The integration user needs the **API Enabled** permission, and Salesforce offers a **Salesforce Integration** license for API-only users (same page).

Then the app. The REST docs say to *"use either an external client app or a connected app and an OAuth 2.0 authorization flow,"* and add: *"Creating connected apps is restricted as of Spring '26. You can continue to use existing connected apps… However, we recommend using external client apps instead"* ([OAuth and Connected Apps](https://developer.salesforce.com/docs/platform/api-rest/guide/intro-oauth-and-connected-apps.html)). For a new integration, Salesforce's recommendation is an external client app. The OAuth flows themselves are documented in Salesforce Help, which didn't render when we read it, so this post doesn't walk through any of them.

An MCP token won't open the REST API. Announcing its hosted MCP servers, Salesforce wrote: *"A new OAuth scope provides access to MCP, but not our existing REST APIs"* ([GA announcement](https://developer.salesforce.com/blogs/2026/04/salesforce-hosted-mcp-servers-are-now-generally-available)). What an AI agent can read through those servers, and under whose permissions, is in [Salesforce MCP server](https://precisian.io/blog/en/posts/salesforce-mcp-server/).

## How many API calls do you get per day?

The allocation belongs to the org, over 24 hours, and *"Limits and allocations are not on a per-user basis"* ([API Request Limits](https://developer.salesforce.com/docs/platform/salesforce-app-limits-cheatsheet/guide/salesforce-app-limits-platform-api.html)). For Enterprise, Unlimited and Performance, the formula is `100,000 + (number of licenses x calls per license type) + purchased API Call Add-Ons`.

| Edition | Calls per Salesforce license (24 h) | Total |
|---|---|---|
| Developer Edition | N/A | 15,000 |
| Enterprise; Professional with API | 1,000 | 100,000 + licenses × per-type calls |
| Unlimited; Performance | 5,000 | same formula |

Salesforce's own example: an Enterprise org with 15 Salesforce licenses gets 115,000 calls (100,000 + 15 × 1,000). A synthetic one: an Unlimited org with 50 Salesforce licenses gets 350,000 (100,000 + 50 × 5,000). REST, SOAP, Bulk API, Bulk API 2.0 and calls from installed managed packages all draw from the same pool, and requests running 20 seconds or longer are capped at 25 concurrent in production ([API Request Limits](https://developer.salesforce.com/docs/platform/salesforce-app-limits-cheatsheet/guide/salesforce-app-limits-platform-api.html)).

Bulk API 2.0 adds its own ceilings: 10,000 query jobs and 1 TB of results per 24 hours, and *"In Bulk API 2.0, only ingest jobs consume batches. Query jobs don't."* Query results stay available for 7 days ([Bulk API Limits](https://developer.salesforce.com/docs/platform/salesforce-app-limits-cheatsheet/guide/salesforce-app-limits-platform-bulkapi.html)).

## How do you audit your extraction?

| Check | Query or location | What a mismatch means |
|---|---|---|
| What counts as won | `SELECT MasterLabel, ApiName, IsWon, IsClosed, DefaultProbability FROM OpportunityStage` | More than one stage with `IsWon = true` |
| Typed vs. price book | `SELECT HasOpportunityLineItem, COUNT(Id), SUM(Amount) FROM Opportunity WHERE IsWon = true AND CloseDate = LAST_QUARTER GROUP BY HasOpportunityLineItem` | Two sources of `Amount` in one total |
| Currency | `CurrencyIsoCode` in the pull, plus the rate applied | Aggregates converted at the latest rate, not the close-date rate |
| Revenue date | `ServiceDate` on `OpportunityLineItem` | Revenue lands in a different month than `CloseDate` |
| Edits after close | `OpportunityHistory` (`Amount`, `StageName`, `CloseDate`) | Amount or stage changed after you loaded it |
| Quota | `Sforce-Limit-Info` header and the `/limits` resource | Your sync competing with every other integration |

Sources: [OpportunityStage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitystage.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [OpportunityLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitylineitem.html), [OpportunityHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityhistory.html), [API Request Limits](https://developer.salesforce.com/docs/platform/salesforce-app-limits-cheatsheet/guide/salesforce-app-limits-platform-api.html).

`OpportunityHistory` is read-only and is deleted along with the opportunity; `PrevAmount` and `PrevCloseDate` exist since API 50.0 and are null on records from before Winter '21 ([OpportunityHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityhistory.html)).

## How do you fix it?

**Store the rule next to the number.** Keep `StageName`, `IsWon`, `HasOpportunityLineItem`, `CurrencyIsoCode` and the extraction date on every row. Without them, a March closed-won total can't tell you whether it came from the price book, from a rep's keyboard or from an exchange rate.

**Define won from your org's stage table.** Which stages carry `IsWon = true` is a sales ops decision, and it changes. When it does, your history needs to know which list applied to which period.

**Keep three numbers apart.** Weighted pipeline (`ExpectedRevenue`), bookings (`Amount` on won opportunities) and recognized revenue (from billing or the ERP, with `ServiceDate` as the bridge when there are product lines). If you send closed-won deals back to an ad platform, as in [LinkedIn Conversions API](https://precisian.io/blog/en/posts/linkedin-conversions-api/), the value you send is `Amount`, typed by a rep or summed from the price book, not recognized revenue.

**Treat the quota as shared.** Backfill through Bulk API 2.0, whose query jobs don't consume batches; run the nightly delta through REST filtered on `CloseDate`, and read `Sforce-Limit-Info` on every response.

To hold the same way in the CRM, the ERP and your ad data, those definitions sit outside Salesforce, versioned in a semantic layer. With Precisian, Salesforce comes into each client's lake as an additional connection, alongside the native ad and order sources, in an environment isolated on Precisian's infrastructure. The definitions of won, booked and recognized are versioned in the semantic layer, and the client's own AI, BI or automation queries them through MCP, API or a direct BI connection. The same pull from a different CRM is in [HubSpot API](https://precisian.io/blog/en/posts/hubspot-api/).

## When can't it be fixed?

**Stage history nobody kept.** Delete an opportunity and its `OpportunityHistory` goes with it. Prior values on pre-Winter '21 records are null ([OpportunityHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunityhistory.html)).

**Hand-typed amounts.** When a rep types `Amount` with no product lines, there is no `ServiceDate` and no list price to rebuild revenue from. The bridge to finance needs another key, such as a contract or order number.

**Aggregate exchange rates.** Without advanced currency management, aggregate SOQL converts at the latest rate. Restating the past at the rate of the day requires having stored that rate.

**When Precisian isn't needed.** If finance also closes revenue in Salesforce, and nobody needs the CRM to line up with ad spend or the ERP, there is nothing to reconcile.

## What does this article not cover?

It doesn't cover writes through the API, a walkthrough of each OAuth flow, or forecasting with `ForecastCategory`.

Run the `HasOpportunityLineItem` grouping on last quarter's closed-won total and see how much of it a rep typed and how much the price book calculated. [See this article's question answered on a real lake](https://precisian.io/en/demo?utm_source=blog&utm_medium=cta&utm_campaign=salesforce-api&utm_content=texto), with no contract commitment.
