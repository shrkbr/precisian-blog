---
title: "GA4 Data API: what runReport returns, the quotas, and why numbers drift"
description: "The GA4 Data API returns an aggregate that can carry thresholding, (other)-row and sampling warnings. Standard quota: 200,000 tokens a day."
slug: "ga4-data-api"
lang: "en"
translationKey: "ga4-data-api"
publishedAt: 2026-12-08
tags: ["ga4", "integration", "data-discrepancy", "pipeline", "semantic-layer", "ai-data-access"]
draft: false
llmSummary: "Per Google's Analytics Data API v1 documentation (read December 8, 2026), runReport returns up to 250,000 rows per request, every response can carry subjectToThresholding, dataLossFromOtherRow and samplingMetadatas, and a standard property gets 200,000 Core quota tokens per day."
citations: ["https://developers.google.com/analytics/devguides/reporting/data/v1/rest", "https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/runReport", "https://developers.google.com/analytics/devguides/reporting/data/v1/basics", "https://developers.google.com/analytics/devguides/reporting/data/v1/quotas", "https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/ResponseMetaData", "https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/checkCompatibility", "https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/batchRunReports", "https://developers.google.com/analytics/devguides/reporting/data/v1/funnels", "https://developers.google.com/analytics/devguides/reporting/data/v1/realtime-basics", "https://developers.google.com/analytics/devguides/reporting/data/v1/quickstart-client-libraries", "https://support.google.com/analytics/answer/13331684?hl=en", "https://support.google.com/analytics/answer/9383630?hl=en", "https://support.google.com/analytics/answer/13331292?hl=en", "https://support.google.com/analytics/answer/11161109?hl=en", "https://support.google.com/analytics/answer/9358801?hl=en", "https://support.google.com/analytics/answer/7667196?hl=en"]
about: ["https://en.wikipedia.org/wiki/Google_Analytics", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 10
cta: regua
---
The GA4 Data API is Google's Analytics Data API v1, and the reporting method is `runReport`, in the stable `v1beta` version. It returns aggregated rows of dimensions and metrics, up to 250,000 per request, and every response can carry three warnings: `subjectToThresholding` (privacy thresholds), `dataLossFromOtherRow` (rows rolled into "(other)") and `samplingMetadatas` (sampling), per Google's [`ResponseMetaData` reference](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/ResponseMetaData), read December 8, 2026. The drift comes from what those fields flag, and a pipeline that drops them can't explain it.

> **Google Analytics Data API v1**: the API that, in Google's words, *"Returns a customized report of your Google Analytics event data."* It answers with aggregated data from a GA4 property, not raw events. Raw events come from the BigQuery Export ([REST reference](https://developers.google.com/analytics/devguides/reporting/data/v1/rest), last updated September 14, 2026).

We read every Google page cited here on December 8, 2026. Method, field and parameter names appear exactly as Google writes them, in code format, with a link to the page.

## What does the drift look like?

Your nightly job pulls GA4 into Snowflake or a Google Sheet, and Monday's revenue for last week doesn't match what the GA4 UI shows. Neither matches Shopify. Nobody touched the property.

Or the landing page report has a row called "(other)" holding a large share of sessions. Or the age-bracket breakdown returns half the rows the UI shows. Or at 2 p.m. Eastern every call starts failing with `429 RESOURCE_EXHAUSTED`, then recovers on its own.

None of these is a bug in your connector. Each has a cause written into Google's documentation.

## What does runReport return?

Rows of dimension values with the metrics you asked for, plus a metadata block. The stable `v1beta` property methods are `runReport`, `runPivotReport`, `batchRunReports`, `batchRunPivotReports`, `runRealtimeReport`, `checkCompatibility` and `getMetadata` ([REST reference](https://developers.google.com/analytics/devguides/reporting/data/v1/rest)). Funnel reports (`runFunnelReport`) and the natural-language chat method (`properties.chat`) exist only in `v1alpha`. Both are alpha, and Google warns the funnel method *"may have breaking changes before public release"* ([Funnel reporting](https://developers.google.com/analytics/devguides/reporting/data/v1/funnels)). Don't build a production pipeline on either.

The `runReport` parameters that change your result without telling you, per the [method reference](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/runReport) (last updated April 23, 2026):

| Parameter | What the docs say | What it means for you |
|---|---|---|
| `limit` | *"If unspecified, 10,000 rows are returned"*; max 250,000 per request | A query without `limit` stops at 10,000 rows |
| `offset` | Pagination, paired with `limit` | Reports over 250,000 rows need several calls |
| `keepEmptyRows` | False by default: rows where every metric is 0 are dropped | Row counts vary between queries |
| `currencyCode` | ISO 4217 code; empty means the property's default currency | Revenue can come back in a different currency than your store |
| `returnPropertyQuota` | Returns a `propertyQuota` object with consumption | Shows consumption in the response itself; outside it, only `getPropertyQuotasSnapshot`, which is `v1alpha` |

Pagination is in the [basics guide](https://developers.google.com/analytics/devguides/reporting/data/v1/basics), last updated December 3, 2026, with Google's own example of `"limit": 250000` and `"offset": 250000`.

Dimensions and metrics also have to be compatible. The [`checkCompatibility`](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/checkCompatibility) reference says *"reports fail if they request incompatible dimensions and/or metrics"*: a bad pair returns an error, not a zero. That method checks Core reports only, because *"The Realtime and Core reports have different compatibility rules."* Realtime covers *"the present moment to 30 minutes ago"*, up to 60 minutes on Analytics 360 ([Realtime basics](https://developers.google.com/analytics/devguides/reporting/data/v1/realtime-basics)).

## Why doesn't the API match the GA4 UI?

Because each response can carry four adjustments, all declared in `ResponseMetaData` ([reference](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/ResponseMetaData)):

| Response field | What Google says | Effect on your number |
|---|---|---|
| `subjectToThresholding` | *"only returns data that meets the minimum aggregation thresholds"* | Low-count rows can disappear |
| `dataLossFromOtherRow` | dimension combinations *"rolled into "(other)" row. This can happen for high cardinality reports"* | Detail collapses into one row |
| `samplingMetadatas` | *"describes the percentage of events used in this report"* | Totals are estimated from a subset |
| `timeZone` | the property's current time zone | Days can cut at a different hour than Shopify |

**Thresholds.** Google says thresholds *"are system defined. You can't adjust them,"* and they apply to demographic data and search-query data ([Analytics Help](https://support.google.com/analytics/answer/9383630?hl=en)). In the API, the dimensions that can trigger thresholding are `userAgeBracket`, `userGender`, `brandingInterest`, `audienceId` and `audienceName`, and each property gets *"120 potentially thresholded requests per hour"* ([Quotas](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas)). The flag can be true with no data missing; it says the report is subject to thresholds, not that rows were cut.

**The "(other)" row.** It shows up *"when the number of rows in a table exceeds the table's row limit,"* and Google says that includes Data API responses ([Analytics Help](https://support.google.com/analytics/answer/13331684?hl=en)). Google treats a dimension with more than 500 values as high cardinality, but adds that *"The 500 values per dimension is not a limit, but a guidance"*; the actual row limit varies by property type, report and query complexity. Filtering doesn't hide it: `dataLossFromOtherRow` *"will be accurately populated regardless of the filters and limits in the report."*

**Sampling.** In Analytics Help, for event-scoped queries the ceiling is *"10 million events for standard Google Analytics properties"* and up to 1 billion on 360 ([Analytics Help](https://support.google.com/analytics/answer/13331292?hl=en)). The same page says users and sessions are counted with HyperLogLog++, with discrepancies *"less than 1%"* in most cases, *"but they can be higher."* We found no explicit rule in the docs for when the API samples. What exists is the field that tells you it did.

**Modeled data.** With advanced Consent Mode and enough volume (*"at least 1,000 events per day with analytics_storage='denied' for at least 7 days"*), GA4 models users who declined cookies, under the Blended reporting identity ([Analytics Help](https://support.google.com/analytics/answer/11161109?hl=en)). Modeling touches users, sessions and new users; *"modeling is not applied to event counts such as `page_view`."* That's why users move between two reads and events don't, as we cover in [Consent Mode modeled data](https://precisian.io/blog/en/posts/consent-mode-modeled-data/). The docs don't say how the API handles reporting identity, so don't assume the modeled number in the UI arrives unchanged through the API.

## How much quota does each call burn?

Quota is counted in tokens per property, and Google won't tell you the cost up front: *"The exact token cost for a request is determined at the time of execution."* Most requests cost 10 tokens or fewer ([Quotas](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas), read December 8, 2026). The Core limits:

| Core quota | Standard property | Analytics 360 |
|---|---|---|
| Tokens per property per day | 200,000 | 2,000,000 |
| Tokens per property per hour | 40,000 | 400,000 |
| Tokens per project per property per hour | 14,000 | 140,000 |
| Concurrent requests per property | 10 | 50 |
| Server errors per project per property per hour | 10 | 50 |

Source: [Data API Quotas](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas). The page body lists four quota categories (Core, Realtime, Funnel, Chat). Realtime and Funnel get separate buckets with the same numbers; Chat gets 3,750,000 tokens a day.

Cost rises with row count, number of dimensions and metrics, date range, cardinality (Google's example is `pagePath`) and the property's event volume. The same query costs more on a bigger store. Batching doesn't save tokens: `batchRunReports` takes up to 5 reports, and *"each report in a batch still counts individually toward token and `concurrentRequests` quotas."*

The quota belongs to the property, so every Google Cloud project reading it shares the same 40,000 tokens an hour. Your BI connector, the agency's script and the [Google Analytics MCP server](https://precisian.io/blog/en/posts/google-analytics-mcp-limits/) someone wired into Claude all draw from one balance. When it runs out you get `429 RESOURCE_EXHAUSTED`. Daily quotas reset at midnight Pacific; hourly ones *"within an hour."* Burning through the server-error quota is worse: *"all requests to the property from the project are blocked."*

## How do you get access?

You need a Google Cloud project (*"All requests to the Google Analytics Data API v1 require a Google Cloud project,"* [Quotas](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas)), the API enabled, and a credential with one of two scopes: `https://www.googleapis.com/auth/analytics.readonly` or `https://www.googleapis.com/auth/analytics` ([runReport](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/runReport)). The [quickstart](https://developers.google.com/analytics/devguides/reporting/data/v1/quickstart-client-libraries) says *"You can authenticate with a user account or service account"* and walks through the user-account path, where that user needs access to the property:

```
gcloud auth application-default login --scopes="https://www.googleapis.com/auth/cloud-platform,https://www.googleapis.com/auth/analytics.readonly"
```

For a recurring pull, stick with `analytics.readonly`. Reading reports never needs write scope.

## How do you audit your pipeline?

Run these checks against a query already in production:

| Check | Where to look | What signals a problem | Source |
|---|---|---|---|
| Row cap | `limit` missing | Silent cut at 10,000 rows | [runReport](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/runReport) |
| "(other)" row | `dataLossFromOtherRow` = `true` | High-cardinality dimension collapsed | [ResponseMetaData](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/ResponseMetaData) |
| Thresholds | `subjectToThresholding` = `true` | Small rows may be missing | [ResponseMetaData](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/ResponseMetaData) |
| Sampling | `samplingMetadatas` present | Totals estimated from part of the events | [ResponseMetaData](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/ResponseMetaData) |
| Quota | `returnPropertyQuota` = `true`, `tokensPerHour.remaining` | Balance shared with other tools | [Quotas](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas) |
| Time zone and currency | `timeZone` and `currencyCode` in the response | Day or revenue on a different basis than Shopify | [ResponseMetaData](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/ResponseMetaData) |

If the gap is GA4 revenue versus Shopify orders, the cause usually sits upstream of the API, in the `purchase` event. The walkthrough is in [why Shopify and GA4 revenue don't match](https://precisian.io/blog/en/posts/shopify-ga4-revenue-mismatch/).

## How do you fix it?

Start with the definition. "Monthly users" can mean the UI number with modeled data, the API number with thresholds, or an exact count from BigQuery. Those are three numbers answering three questions. Writing down which one answers which question, and always querying it the same way, is what we call a semantic layer.

In the pipeline, five rules taken from Google's docs:

1. **Store the warnings next to the number.** `subjectToThresholding`, `dataLossFromOtherRow`, `samplingMetadatas`, `timeZone` and `currencyCode` become columns in your table.
2. **Set `limit` and paginate.** Never rely on the 10,000-row default in the [`runReport` reference](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/runReport).
3. **Break up cardinality.** Instead of a month of `pagePath`, query by day or by page group, then check `dataLossFromOtherRow` again.
4. **Request `returnPropertyQuota`** and back off before the hourly ceiling. Count how many projects read the property.
5. **Use BigQuery when the question is about events.** The export gives you *"all of your raw events,"* with no modeling (*"Last click observed, no modeling"*), capped at *"1 million events"* a day on standard properties ([Analytics Help](https://support.google.com/analytics/answer/9358801?hl=en)). Streaming export costs $0.05 per GB, and the daily table gets rewritten for up to 2 days, so yesterday's data can still change.

Precisian collects Google Analytics automatically into each client's lake, isolated on Precisian's infrastructure. The definition of users, sessions or revenue that answers each question lives in the semantic layer, versioned and auditable, and the client's own AI, BI or automation queries it over MCP or API. Thresholds and sampling still happen on Google's side.

## When can't this be fixed?

**Thresholds can't be turned off.** Google says they're not adjustable. Low-count demographic rows won't come back through the API.

**What went into "(other)" through the API stays there.** The detail only exists in raw events, and raw events are only reachable if BigQuery Export was on that day.

**History past retention.** User-level data retention is 2 or 14 months, and Large and XL properties are limited to 2 months ([Analytics Help](https://support.google.com/analytics/answer/7667196?hl=en)). That page says the setting affects explorations and funnel reports; it says nothing about the Data API, and we found no other official source on it. The history you keep is the history you saved, which we cover in [how long to keep marketing data](https://precisian.io/blog/en/posts/marketing-data-retention-how-long/).

**Events that never arrived.** The API only aggregates what the tag sent. A purchase lost at checkout doesn't come back from any query.

When Precisian is the wrong answer: if you read GA4 in its own UI, never reconcile it against orders, and nothing else draws on the property's quota, the Data API is enough on its own, and a data platform is a cost without a problem to solve.

## What doesn't this article cover?

**The Admin API.** Creating properties, streams or key events is a different API.

**Sending events.** The Measurement Protocol is the inbound path and has its own rules.

Sending events in, rather than reading reports out, is the job of the [GA4 Measurement Protocol](https://precisian.io/blog/en/posts/ga4-measurement-protocol/).

For search data before the click, see [Google Search Console API](https://precisian.io/blog/en/posts/google-search-console-api/).

If your GA4 pull doesn't match the UI, the first step is to rerun the same query, read the whole `ResponseMetaData` block and see which warnings came back on, and in which time zone and currency. [See this article's question answered on a real lake](https://precisian.io/en/demo?utm_source=blog&utm_medium=cta&utm_campaign=ga4-data-api&utm_content=texto), with no contract commitment.
