---
title: "HubSpot API: what it returns on deals, pipelines and revenue"
description: "The HubSpot API returns deals, stages and pipelines. amount is the deal value, and closedate resets to today when a deal moves to closed won."
slug: "hubspot-api"
lang: "en"
translationKey: "hubspot-api"
publishedAt: 2026-12-22
tags: ["integration", "pipeline", "data-discrepancy", "attribution", "governance"]
draft: false
llmSummary: "HubSpot's knowledge base, read December 17, 2026, says that when a deal moves into a closed-won or closed-lost stage, its close date is set to today's date. Since March 30, 2026, HubSpot's REST APIs use date-based versions such as /crm/objects/2026-09/deals, and CRM search stops at 10,000 results."
citations: ["https://developers.hubspot.com/docs/developer-tooling/platform/versioning", "https://developers.hubspot.com/docs/api-reference/latest/crm/objects/deals/guide", "https://knowledge.hubspot.com/properties/hubspots-default-deal-properties", "https://developers.hubspot.com/docs/api-reference/latest/crm/pipelines/guide", "https://developers.hubspot.com/docs/api-reference/latest/crm/search-the-crm", "https://developers.hubspot.com/docs/developer-tooling/platform/usage-guidelines", "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/account-service-keys", "https://developers.hubspot.com/docs/apps/legacy-apps/private-apps/overview", "https://developers.hubspot.com/changelog/legacy-private-app-creation-sunset", "https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/scopes", "https://developers.hubspot.com/docs/api-reference/latest/crm/objects/forecasts/guide.md", "https://developers.hubspot.com/docs/api-reference/latest/crm/associations/associate-records/guide"]
about: ["https://en.wikipedia.org/wiki/HubSpot", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: regua
---
The HubSpot API returns your deals, with amount, stage, pipeline and close date, from `GET /crm/objects/2026-09/deals` (date-based versioning since March 30, 2026), and what it returns is bookings as your reps logged them, not revenue your finance team recognized. HubSpot's knowledge base defines `amount` as *"the total value of the deal in the deal's currency"* and notes that when a deal moves to closed won or closed lost, *"the close date is set to today's date"* ([default deal properties](https://knowledge.hubspot.com/properties/hubspots-default-deal-properties), read December 17, 2026).

> **HubSpot API (CRM)**: the REST endpoints that read and write HubSpot CRM objects such as contacts, companies, deals, pipelines and associations. Since March 30, 2026, per HubSpot's [versioning policy](https://developers.hubspot.com/docs/developer-tooling/platform/versioning), the URL carries a date-based version like `/2026-09/` where it used to say `v3`.

## What does the problem look like at quarter close?

The VP of Sales reports Q1 new bookings from HubSpot. The CFO's number for the same quarter is lower, and the monthly split is different. Two weeks into Q2, a deal that sat in the March forecast shows up as an April win.

Or the board deck pulls closed-won deals for the year through the API, and the total looks suspiciously flat. The script stopped at 10,000 records, the cap on [CRM search](https://developers.hubspot.com/docs/api-reference/latest/crm/search-the-crm). Paging past 10,000 returned a 400 that the script swallowed.

One lives in what `closedate` and `amount` mean, the other in the search ceiling.

## What does the API return on deals and pipelines?

A deal (object type ID `0-3`) is, per the [deals guide](https://developers.hubspot.com/docs/api-reference/latest/crm/objects/deals/guide), a record that *"stores data about an ongoing transaction"* and moves through pipeline stages *"until they're won or lost"*. The properties a revenue question touches:

| Property | HubSpot's description | What it means for reporting |
|---|---|---|
| `amount` | *"the total value of the deal in the deal's currency"* | Booking value as entered or calculated in the CRM |
| `closedate` | *"the day the deal is expected to close, or was closed"* | Expected and actual close share one field |
| `dealstage` | stage, by internal ID (e.g. `contractsent`) | Where the deal sits right now |
| `pipeline` | pipeline, by internal ID (e.g. `default`) | Which pipeline; omitted means the default one |
| `amount_in_home_currency` | amount converted at the account's exchange rate | The rate stops updating once the deal closes |
| `hs_projected_amount` | *Weighted amount*: amount times deal probability | Weighted pipeline, a forecast input |

Sources: [default deal properties](https://knowledge.hubspot.com/properties/hubspots-default-deal-properties) and the [forecasts guide](https://developers.hubspot.com/docs/api-reference/latest/crm/objects/forecasts/guide.md), read December 17, 2026.

Stages come back as internal IDs. To find which stages count as won, call `GET /crm/pipelines/2026-09/deals/{pipelineId}/stages`. Each deal stage carries `metadata.probability`, from `0.0` (*Closed Lost*) to `1.0` (*Closed Won*), and responses include `isClosed` ([pipelines guide](https://developers.hubspot.com/docs/api-reference/latest/crm/pipelines/guide)). A filter on one pipeline's won-stage ID misses wins in every other pipeline, since each pipeline has its own stages with their own IDs. Filtering stages where `isClosed` is true and `metadata.probability` is `1.0` catches won deals in every pipeline.

HubSpot also has an *Is Closed Won* property, *"true if the deal is in the closed won state"*. We did not find its internal name on the developer pages we read, so confirm it in your portal with `GET /crm/properties/2026-09/deals`, which lists every deal property, custom ones included.

For a SaaS team, ARR and MRR are not `amount`. HubSpot calculates them from recurring line items, and they require Sales Hub Professional or Enterprise. Total contract value *"does not take into account the value in the Amount property"*. One deal can carry three totals with three different origins.

## Why does a March deal land in April?

HubSpot rewrites `closedate`. In its own words: *"When a deal moves into a closed-won or a closed-lost deal stage, the close date is set to today's date"* ([default deal properties](https://knowledge.hubspot.com/properties/hubspots-default-deal-properties)). The automation can be turned off in pipeline settings.

While it's on, the close date is the day someone dragged the deal to closed won. A contract countersigned Friday and updated Monday moves weeks. One signed March 31 and updated April 2 moves quarters. HubSpot's default forecast is built on the same pair, `amount` and `closedate` ([forecasts guide](https://developers.hubspot.com/docs/api-reference/latest/crm/objects/forecasts/guide.md)), so the forecast moves with the drag as well.

A synthetic example with round numbers: a team wins three deals in Q1 worth $40,000, $25,000 and $35,000, for $100,000 in bookings. The $35,000 deal is signed March 31 and moved to closed won on April 2. Summing `amount` by `closedate`, Q1 shows $65,000 and Q2 picks up $35,000 that finance booked in Q1.

The stage history is retrievable. `propertiesWithHistory` returns *"current and historical"* values for the properties you ask for, and the example in the [deals guide](https://developers.hubspot.com/docs/api-reference/latest/crm/objects/deals/guide) uses `dealstage`. That stage sequence is what you audit a quarter against.

## Why isn't closed-won amount the revenue number?

Because a deal records a sale, not cash or recognized revenue. In HubSpot's default deal properties we found no field for payment, refund or credit memo. If the discount, cancellation or partial invoice happens outside HubSpot and nobody edits the deal or its line items, `amount` keeps its closing value.

Currency adds a second gap. `amount` is in the deal's currency. The converted value follows the account's exchange rate, and HubSpot says rate changes *"will update the value until the deal is in a closed-won or closed-lost stage"*. After that, the conversion freezes at the rate on the day the deal entered that stage.

Finance closes the books in the general ledger, under its own rules, as covered in [why marketing and finance close different revenue numbers](https://precisian.io/blog/en/posts/marketing-finance-revenue-definition/). HubSpot bookings answer "what did sales close"; the GL answers "what did we earn".

## How do you get API access in 2026?

The setup changed this year. *"As of October 26, 2026, legacy private apps can no longer be created"* ([legacy private apps](https://developers.hubspot.com/docs/apps/legacy-apps/private-apps/overview), modified October 30, 2026). Existing apps keep working, and the [changelog](https://developers.hubspot.com/changelog/legacy-private-app-creation-sunset) names the replacement: service keys.

| Option | Use it for | What the docs say |
|---|---|---|
| Service key | A single-account integration with no signed-in user | `Bearer` token with scopes, created under *Development > Keys > Service keys*; REST only ([service keys](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/account-service-keys)) |
| OAuth app | An app installed in several accounts | `marketplace` or `private` distribution; private caps at 10 accounts |
| Legacy private app | Integrations built before the cutoff | Still works; can't be created since October 26, 2026 |

Read scopes, per the [scopes reference](https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/scopes) (modified December 10, 2026): `crm.objects.deals.read` (*"Available to all accounts"*), `crm.schemas.deals.read` for property definitions, `crm.objects.line_items.read` for line items, and `crm.objects.forecasts.read` for forecasts. Highly sensitive deal data needs `crm.objects.deals.highly_sensitive.read.v2`.

Old tutorials that call `/crm/v3/objects/deals` still work: *"All legacy APIs using semantic versions (e.g., v4, v3, v2, and v1) are still supported."* The CRM guides now use `2026-09`. HubSpot ships a new version every six months, in March and September, and each becomes *Unsupported* 18 months after release ([versioning](https://developers.hubspot.com/docs/developer-tooling/platform/versioning)).

## Which limits break a pipeline export?

| Limit | Documented value | Source |
|---|---|---|
| Private-distribution app, Free and Starter | 100 calls per 10 s per app; 250,000 per day per account | [Usage guidelines](https://developers.hubspot.com/docs/developer-tooling/platform/usage-guidelines) |
| Same, Professional | 190 per 10 s; 625,000 per day | same |
| Same, Enterprise | 190 per 10 s; 1,000,000 per day | same |
| Search (`/deals/search`) | 5 requests per second per account; up to 200 per page | [Search the CRM](https://developers.hubspot.com/docs/api-reference/latest/crm/search-the-crm) |
| Search ceiling | 10,000 results per query; paging past it returns a 400 | same |
| Search filters | up to 5 groups, 6 filters each, 18 total | same |
| Batch read | `/deals/batch/read` *"cannot retrieve associations"* | [deals guide](https://developers.hubspot.com/docs/api-reference/latest/crm/objects/deals/guide) |

The daily limit is shared by every app in the account and resets at midnight in the account's time zone. Search responses carry no rate-limit headers (*"Responses from the search API endpoints will not include any of the rate limit headers"*), so a script doesn't see the ceiling coming until it gets a 429.

The 10,000 cap on [search](https://developers.hubspot.com/docs/api-reference/latest/crm/search-the-crm) is what flattens an annual total. In a synthetic case, a portal with 14,000 deals a year has to slice the search by date (month by month on `createdate`, say) or switch to the paged list endpoint, `GET /crm/objects/2026-09/deals`.

## How do you check your own portal?

| Check | Call or setting | What a gap looks like |
|---|---|---|
| Which stages are won | `GET /crm/pipelines/2026-09/deals`, then each pipeline's `stages` | A won filter tied to one pipeline |
| Stage sequence | `propertiesWithHistory=dealstage` | Close date in one quarter, signature in the other |
| Close-date automation | Pipeline settings | If on, the date is the drag date |
| Currency | `amount` vs. `amount_in_home_currency` | Euro or pound deals summed as dollars |
| Truncation | Search count vs. list count | A total stuck at 10,000 |
| Deal-to-company links | `POST /crm/associations/2026-09/deals/companies/batch/read` (up to 1,000 IDs) | Deals with no company, invisible in account-level reporting |

Sources: the [pipelines](https://developers.hubspot.com/docs/api-reference/latest/crm/pipelines/guide), [deals](https://developers.hubspot.com/docs/api-reference/latest/crm/objects/deals/guide) and [associations](https://developers.hubspot.com/docs/api-reference/latest/crm/associations/associate-records/guide) guides, read December 17, 2026. Batch reads of deals don't return associations, so an account-level ARR rollup needs that second call.

## How do you fix it?

**Store the won definition per pipeline.** A stage table per pipeline, keyed on `isClosed` and probability `1.0`, fixes the filter that only saw one pipeline.

**Load stage history along with current state.** Pulling `propertiesWithHistory=dealstage` keeps every stage value in order. If the business needs the signature date, that takes its own field, filled in as part of the deal desk process.

**Keep bookings and revenue as two numbers.** Closed-won `amount` answers "what did sales close". Recognized revenue comes from billing or the ERP, as a separate source. Ad platforms have the same split. What [LinkedIn's Conversions API](https://precisian.io/blog/en/posts/linkedin-conversions-api/) receives is a matched event, not closed pipeline.

**Extract with a service key, by period.** For unattended jobs, a service key with `crm.objects.deals.read` and searches sliced below 10,000 results each.

That's the layer Precisian works on. HubSpot enters a customer's lake as a connection through its open API, next to native connectors such as Google Ads, LinkedIn and Magento, in a data lake isolated per customer on Precisian's infrastructure. In the semantic layer, "closed-won bookings" and "recognized revenue" are two versioned definitions, and the customer's own AI, BI or automation asks for each by name through MCP, the API or a direct BI connection. If your team asks HubSpot questions through an assistant instead, what the official server reads is in [HubSpot MCP server](https://precisian.io/blog/en/posts/hubspot-mcp-server/).

## When can't you fix it?

**When the signature date was never captured.** If the close-date automation was on and nobody recorded the signature elsewhere, stage history shows when the deal moved, not when the customer signed.

**When the amount was edited after the fact.** A spreadsheet total saved last year, before someone corrected `amount`, won't reconcile on its own with today's CRM.

**When the exchange rate already froze.** `amount_in_home_currency` stops updating at close. Invoice-rate conversion needs finance's data.

When Precisian is the wrong answer: if HubSpot is the only system anyone reads for revenue and finance signs off on that number, there is nothing to reconcile it against. The need shows up when CRM bookings have to agree with billing, the GL and ad spend.

## What does this article not cover?

It doesn't cover writing to the CRM (`crm.objects.deals.write`) or webhooks, which service keys don't support. It doesn't cover HubSpot's invoice, payment or subscription objects. The same opportunity-to-revenue question for the other big CRM is in [Salesforce API](https://precisian.io/blog/en/posts/salesforce-api/), and the governance side of an AI agent reading Salesforce is in [Salesforce MCP server](https://precisian.io/blog/en/posts/salesforce-mcp-server/).

Pull this quarter's closed-won deals with `propertiesWithHistory=dealstage` and list the ones that reached closed won in the first week of October: each is a candidate for a September signature reported as a Q4 win. [See this article's question answered on a model retail operation with simulated data](https://precisian.io/en/demo?origem=blog.hubspot-api.texto), with no contract commitment.
