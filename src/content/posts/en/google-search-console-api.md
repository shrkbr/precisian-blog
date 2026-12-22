---
title: "Google Search Console API: what searchAnalytics.query returns, and what it hides"
description: "searchAnalytics.query returns clicks, impressions, CTR and position, up to 25,000 rows per call. Anonymized queries are left out of the rows."
slug: "google-search-console-api"
lang: "en"
translationKey: "google-search-console-api"
publishedAt: 2026-12-22
tags: ["data-discrepancy", "integration", "pipeline", "ga4", "governance", "data-warehouse"]
draft: false
llmSummary: "Per Google's Search Console API reference (read December 17, 2026), searchAnalytics.query returns clicks, impressions, CTR and position, 1 to 25,000 rows per call, and 'does not guarantee to return all data rows but rather top ones.' Anonymized queries are omitted from query rows."
citations: ["https://developers.google.com/webmaster-tools/v1/searchanalytics/query", "https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data", "https://developers.google.com/webmaster-tools/limits", "https://developers.google.com/webmaster-tools/pricing", "https://developers.google.com/webmaster-tools/v1/how-tos/authorizing", "https://developers.google.com/webmaster-tools/v1/urlInspection.index/inspect", "https://developers.google.com/webmaster-tools/v1/sitemaps", "https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms", "https://developers.google.com/search/blog/2026/11/search-analytics-api-update", "https://developers.google.com/search/blog/2025/04/san-hourly-data", "https://developers.google.com/search/blog/2022/10/performance-data-deep-dive", "https://developers.google.com/search/blog/2018/06/new-url-inspection-tool-more-in-search", "https://support.google.com/webmasters/answer/17011259", "https://support.google.com/webmasters/answer/17010575", "https://support.google.com/webmasters/answer/17011364", "https://support.google.com/webmasters/answer/12918484", "https://support.google.com/webmasters/answer/12917675", "https://support.google.com/webmasters/answer/12917991"]
about: ["https://en.wikipedia.org/wiki/Google_Search_Console", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: newsletter
---
The Google Search Console API's `searchAnalytics.query` method returns clicks, impressions, CTR and average position for a property, grouped by any of eight dimensions (`query`, `page`, `country`, `device`, `searchAppearance`, `date`, `hour`, `brandedClassification`), between 1 and 25,000 rows per call ([searchAnalytics.query reference](https://developers.google.com/webmaster-tools/v1/searchanalytics/query), read December 17, 2026). What it hides is written in the same reference: the API "does not guarantee to return all data rows but rather top ones," and anonymized queries are omitted from the rows.

> **Search Analytics API**: the part of the Google Search Console API that returns Performance report data through `POST https://www.googleapis.com/webmasters/v3/sites/siteUrl/searchAnalytics/query`. Requests are authorized with OAuth 2.0, and the method returns the last 16 months of data, "just like the Performance report" ([Search Central, 2018](https://developers.google.com/search/blog/2018/06/new-url-inspection-tool-more-in-search)).

Every limit and quote below comes from Google's own pages as they stood on December 17, 2026.

## What does the problem look like?

The SEO team loads Search Console into the warehouse every morning. Clicks summed across the `query` rows come out lower than the total in the Performance report. The same month grouped by `page` gives a third number. And last Tuesday, already in Monday's deck, has more clicks today than when it was loaded.

The first gap comes from anonymization and truncation, the second from aggregation, the third from data that wasn't final yet. Telling them apart is how you separate a real drop in search traffic from an artifact of how you asked.

## What does searchAnalytics.query return?

Four metrics: `clicks`, `impressions`, `ctr` (a value from 0 to 1) and `position`. The request body decides how they're cut. The parameters that change the answer, from the [reference](https://developers.google.com/webmaster-tools/v1/searchanalytics/query):

| Parameter | Values | What it changes |
|---|---|---|
| `dimensions` | `query`, `page`, `country`, `device`, `searchAppearance`, `date`, `hour`, `brandedClassification` | How rows are grouped. `searchAppearance` can't be combined with other dimensions |
| `type` | `web` (default), `image`, `video`, `news`, `discover`, `googleNews`, `webMultimodal` | Which surface. `searchType` is "Deprecated, use `type` instead" |
| `aggregationType` | `auto` (default), `byPage`, `byProperty`, `byNewsShowcasePanel` | How impressions and position are counted |
| `dataState` | `final` (default), `all`, `hourly_all` | Whether fresh, still-changing data is included |
| `rowLimit` | "Valid range is 1–25,000; Default is 1,000" | Rows per call |
| `startRow` | 0 by default | Pagination offset |
| `scope` | `overall` (default) or `generativeAi` | Whether to isolate AI-generated surfaces |

Rows come back sorted by clicks, descending; grouped by `date`, they come back by date, ascending. Dates are in "PT time (UTC - 7:00/8:00)", and days with no data are missing from a `date` breakdown.

`siteUrl` takes three forms: a URL-prefix property (`http://www.example.com/`), a domain property (`sc-domain:example.com`) and, since December 9, 2026, a platform property such as `sc-creator-profile:tiktok.com/user/xyz` ([reference](https://developers.google.com/webmaster-tools/v1/searchanalytics/query); [Search Central](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms)).

## Why doesn't the sum of query rows match the total?

Google documents three mechanisms behind the gap.

**Anonymized queries are left out of the rows.** Google omits queries that "aren't issued by more than a few dozen users over a two-to-three month period" ([Search Central, 2022](https://developers.google.com/search/blog/2022/10/performance-data-deep-dive)). The Help Center says they are omitted from the table but included in the chart total "unless a query filter is applied" ([Search Console Help](https://support.google.com/webmasters/answer/17011259)).

**There's a ceiling on rows.** The API exposes "a maximum of 50K rows of data per day per search type (web, image, and so on--sorted by clicks)" ([Getting all your data](https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data)). Below that line the API returns nothing; the bulk export to BigQuery carries those rows, except anonymized queries.

**Detail costs accuracy.** The same page warns that "When you group by page and/or query, our system may drop some data in order to be able to calculate results in a reasonable time," and says plainly: "For accurate counts, you must omit the page and query dimensions."

In a synthetic example with round numbers: a request with no dimensions returns 10,000 clicks for a day. The same day grouped by `query` sums to 8,200. The 1,800-click gap is anonymized queries plus truncated rows, and nothing in the response we read separates the two.

Grouping by page moves a different number. By property, two URLs from the same site in one search count as one impression at the higher position; by page, each URL counts, so CTR and position "tend to be higher" by property ([Search Console Help](https://support.google.com/webmasters/answer/17011364)). Clicks on a duplicate URL are credited to the canonical. The Help Center lists four reasons the chart and table disagree, including aggregation, anonymized queries and truncation ([Search Console Help](https://support.google.com/webmasters/answer/17010575)); its 1,000-row table cap applies to the UI, not to the API.

## What changed in the API in late 2026?

Google shipped two releases less than a month apart.

On November 16, 2026, Google added the `brandedClassification` dimension, with values `BRANDED` and `NON_BRANDED`, plus `filterLists` for filtering several countries or devices in one call ([Search Central](https://developers.google.com/search/blog/2026/11/search-analytics-api-update)). The reference limits the branded filter to the `equals` operator, rules out combining it with a `query` filter, and restricts it to eligible properties; others get a response with no rows. The Help Center says the branded history starts "from when it was first introduced in March 2025" and isn't available for sites with few impressions ([Search Console Help](https://support.google.com/webmasters/answer/17011259)).

On December 9, 2026, the API gained `scope: "generativeAi"`, which isolates AI Overviews and AI Mode in Search, and generative AI in Discover, for `type` `web`, `webMultimodal` or `discover`, with data back to May 18, 2026 ([Search Central](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms)). The same post says "average position and query-level breakdowns aren't included." You get clicks, impressions and CTR from AI surfaces, without the searches that produced them.

## How do you get access, and what are the quotas?

Through OAuth 2.0: "Your application must use OAuth 2.0 to authorize requests. No other authorization protocols are supported" ([Authorizing requests](https://developers.google.com/webmaster-tools/v1/how-tos/authorizing)). The scopes are `https://www.googleapis.com/auth/webmasters` (read and write) and `https://www.googleapis.com/auth/webmasters.readonly`. Community projects describe adding a service account as a user on the property; we found no page in the API docs that describes that step, so test it against your own property before you build a pipeline on it.

Google doesn't charge for using the API ([Pricing](https://developers.google.com/webmaster-tools/pricing)). The limits are in [Usage limits](https://developers.google.com/webmaster-tools/limits):

| Resource | Limit |
|---|---|
| Search Analytics, per site | 1,200 queries per minute |
| Search Analytics, per user | 1,200 queries per minute |
| Search Analytics, per project | 30,000,000 per day and 40,000 per minute |
| URL Inspection, per site | 2,000 per day and 600 per minute |
| URL Inspection, per project | 10,000,000 per day and 15,000 per minute |
| Other resources (sites, sitemaps), per user | 20 per second and 200 per minute |

Search Analytics also has a load quota, in 10-minute and daily windows ([Usage limits](https://developers.google.com/webmaster-tools/limits)). Grouping or filtering by both `page` and `query` is the most expensive request, and longer date ranges cost more.

## How fresh is the data, and when does it stop changing?

Data is "typically available after 2-3 days," and Google recommends one query per day for one day of data ([Getting all your data](https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data)). With `dataState: "all"` you get fresher data that can still change; with the `date` dimension, the response's `metadata.first_incomplete_date` marks where it starts, in `America/Los_Angeles` time. With `hourly_all` and the `hour` dimension, the API returns up to 10 days of hourly data, against 24 hours in the UI ([Search Central, April 2025](https://developers.google.com/search/blog/2025/04/san-hourly-data)).

A load that used `all` before the day was final stored a number that could still change, which is why last Tuesday moved.

## What do URL Inspection and Sitemaps return?

`POST https://searchconsole.googleapis.com/v1/urlInspection/index:inspect` takes `inspectionUrl` and `siteUrl` and returns the indexed status. The reference is explicit: "Presently only the status of the version in the Google index is available; you cannot test the indexability of a live URL" ([URL Inspection](https://developers.google.com/webmaster-tools/v1/urlInspection.index/inspect)). In a synthetic, round-number example, at 2,000 inspections per site per day, a 50,000-URL catalog takes 25 days to inspect once.

The Sitemaps resource returns `lastSubmitted`, `lastDownloaded`, `errors`, `warnings` and `contents[].submitted`. The `contents[].indexed` field is marked "Deprecated; do not use" ([Sitemaps](https://developers.google.com/webmaster-tools/v1/sitemaps)).

## How do you check your extract?

| Check | Where to look | What a mismatch means |
|---|---|---|
| Control total | A daily call with no `query` or `page` dimension | Without it you can't measure what the query rows are missing |
| Data state | `dataState` and the load date | Days loaded before they were final |
| Aggregation | `responseAggregationType` stored per row | Page-level and property-level numbers mixed in one table |
| Pagination | Whether `startRow` advances by 25,000 until zero rows | A load that stopped at the first 1,000 or 25,000 rows |
| Search type | `type` parameter (or the deprecated `searchType`) | Discover or image traffic counted as web, or missing |
| Time zone | Dates compared with GA4 | A one-day shift against reports in a different zone |

The GA4 comparison has its own list of causes (privacy, processing, the 2-to-3-day delay, Pacific time, JavaScript), per the [Help Center](https://support.google.com/webmasters/answer/17010575); the GA4 side is covered in [GA4 Data API](https://precisian.io/blog/en/posts/ga4-data-api/).

## How do you fix it?

**Store two grains.** Keep a daily total with no `query` or `page` dimension as the control, and the detailed rows next to it. The difference between them is the share of clicks the query rows can't attribute, measured every day.

**Load one finalized day at a time**, as Google recommends, and keep `dataState` at `final` for anything that goes into a report.

**Page through to the end.** Advance `startRow` by 25,000 until a call returns zero rows; the reference says a `startRow` past the end returns success with no rows.

**Turn on the bulk export to BigQuery.** It exports "all the performance data available to Search Console for your property, with the exception of anonymized queries" ([Search Console Help](https://support.google.com/webmasters/answer/12918484)) into `searchdata_site_impression` and `searchdata_url_impression`. It isn't retroactive: the first export arrives within 48 hours, and for earlier history Google says to "use the Search Console API" ([setup](https://support.google.com/webmasters/answer/12917675)). Google loads the tables incrementally, "resulting in table rows with repeated keys," so aggregate before you read a number; average position is `SUM(sum_top_position)/SUM(impressions) + 1` ([tables](https://support.google.com/webmasters/answer/12917991)). Storage and queries are subject to Google Cloud charges, with a free tier.

**Keep your own history.** Sixteen months is the window. Anything older is gone unless your own pipeline kept it, which is the argument in [how long to keep marketing data](https://precisian.io/blog/en/posts/marketing-data-retention-how-long/).

## When can't it be fixed?

**Anonymized queries.** They're omitted from API rows and excluded from the bulk export by Google's own description. In the bulk export, the gap to the control total is their weight; in the API, that gap also includes truncated rows.

**History past 16 months that nobody stored.** The API serves 16 months ([Search Central](https://developers.google.com/search/blog/2018/06/new-url-inspection-tool-more-in-search)), and the bulk export starts the day you turn it on ([setup](https://support.google.com/webmasters/answer/12917675)).

**Which searches triggered AI answers.** `scope: "generativeAi"` has no query breakdown and no position, per the December 9 announcement.

**Branded split for small or older data.** Not available to ineligible properties, and nothing before March 2025 ([Search Console Help](https://support.google.com/webmasters/answer/17011259)).

## Where does Precisian fit?

Search Console isn't on Precisian's list of native connectors; it comes into the lake as an additional connection, next to native sources such as Google Analytics and Google Ads. The data lands in a lake isolated per client on Precisian's infrastructure, and the Lake keeps the history of the whole contract, beyond what the source platforms offer. Which clicks count as organic, how the control total relates to the query rows, and how Search Console reconciles with GA4 sessions are written and versioned in the semantic layer, and the client's AI, BI or automation reads them through MCP, API or a direct BI connection.

## What does this article not cover?

MCP servers for Search Console, and which ones exist, are covered in [Google Search Console MCP](https://precisian.io/blog/en/posts/google-search-console-mcp/). Paid search queries come from a different API: see [Google Ads API](https://precisian.io/blog/en/posts/google-ads-api/). We also don't cover the Testing Tools API or the write operations on sites and sitemaps.

Add one call with no dimensions for the same day to your next load and record how much of it your query rows account for. What changed, what broke and what Precisian's research measured lands every two weeks, on Thursdays, in [Precisian's newsletter](https://precisian.io/en/newsletter?utm_source=blog&utm_medium=cta&utm_campaign=google-search-console-api&utm_content=texto).
