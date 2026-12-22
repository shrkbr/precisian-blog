---
title: "Google Search Console MCP: what an AI agent can read, and the data limits"
description: "Google ships no official Search Console MCP server. Community servers wrap the Search Analytics API: 50,000 rows a day and 16 months of history."
slug: "google-search-console-mcp"
lang: "en"
translationKey: "google-search-console-mcp"
publishedAt: 2026-11-29
tags: ["mcp", "ai-data-access", "governance", "security", "data-discrepancy", "semantic-layer", "ga4", "ecommerce"]
draft: false
llmSummary: "Google has no official Search Console MCP server (Google's lists, read November 29, 2026). Community servers call the Search Console API, whose searchAnalytics.query returns at most 50,000 rows per day, per site and search type, excludes anonymized queries and covers only 16 months."
citations: ["https://github.com/google/mcp", "https://docs.cloud.google.com/mcp/supported-products", "https://developers.google.com/webmaster-tools/v1/searchanalytics/query", "https://developers.google.com/webmaster-tools/v1/api_reference_index", "https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data", "https://developers.google.com/webmaster-tools/limits", "https://developers.google.com/search/blog/2022/10/performance-data-deep-dive", "https://developers.google.com/search/blog/2018/06/new-url-inspection-tool-more-in-search", "https://developers.google.com/search/blog/2026/11/search-analytics-api-update", "https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports", "https://support.google.com/webmasters/answer/17010575", "https://support.google.com/webmasters/answer/17011259", "https://support.google.com/webmasters/answer/7576553", "https://support.google.com/webmasters/answer/7687615", "https://support.google.com/webmasters/answer/12917675", "https://support.google.com/webmasters/answer/12917991", "https://support.google.com/analytics/answer/13682862", "https://docs.cloud.google.com/bigquery/docs/use-bigquery-mcp", "https://github.com/AminForou/mcp-gsc", "https://github.com/ahonn/mcp-server-gsc"]
about: ["https://en.wikipedia.org/wiki/Model_Context_Protocol", "https://en.wikipedia.org/wiki/Google_Search_Console", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: demo
---
Google doesn't ship an official MCP server for Search Console. Google's [list of official MCP servers](https://github.com/google/mcp) and the [Google Cloud page of products with remote MCP servers](https://docs.cloud.google.com/mcp/supported-products), both read on November 29, 2026, include Google Analytics, BigQuery and Google Sheets, but not Search Console. Every Search Console MCP server is community code calling the Search Console API, whose `searchAnalytics.query` method returns at most 50,000 rows per day, per site, per search type ([Google](https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data)), and only the last 16 months ([Search Central](https://developers.google.com/search/blog/2018/06/new-url-inspection-tool-more-in-search)). That slice is what your AI agent reads.

> **Google Search Console MCP**: the name for Model Context Protocol servers, all third-party as of today, that wrap the Google Search Console API (`searchAnalytics.query`, `sitemaps`, `sites` and `urlInspection.index.inspect`) and hand a language model a property's search performance and indexing data.

## Is there an official Google Search Console MCP server?

No, as of November 29, 2026. The `google/mcp` repository describes itself as "a list of Google's official Model Context Protocol (MCP) servers" and lists 32 remote and local servers ([GitHub](https://github.com/google/mcp)); the only marketing one on that list is Google Analytics; Google Ads ships separately in `googleads/google-ads-mcp` ([Google Ads MCP](https://precisian.io/blog/en/posts/google-ads-mcp-what-it-sees/)). The Google Cloud page lists 87 products with remote MCP servers, BigQuery and the Workspace apps among them, and Search Console isn't one of them ([Google Cloud](https://docs.cloud.google.com/mcp/supported-products)). The Search Console team's latest API announcement, dated November 16, 2026, covers new filters and says nothing about MCP ([Search Central](https://developers.google.com/search/blog/2026/11/search-analytics-api-update)).

What turns up when you search "google search console mcp" is community projects. Two examples, described by their own docs, not endorsed:

| Project | What the README says about access | Write tools |
|---|---|---|
| [`AminForou/mcp-gsc`](https://github.com/AminForou/mcp-gsc) | Read-only scope by default; OAuth or service account; `GSC_DATA_STATE` defaults to `"all"` | `add_site`, `delete_site` and `delete_sitemap` only with `GSC_ALLOW_DESTRUCTIVE=true` |
| [`ahonn/mcp-server-gsc`](https://github.com/ahonn/mcp-server-gsc) | Requests `webmasters.readonly` by default; for read-only use, tells you to add the service account as a **Restricted** user | `submit_sitemap`, `delete_sitemap`, `add_site` and `delete_site` only with `GSC_ALLOW_WRITE=true` |

READMEs read November 29, 2026. Both call the same public Google API, so the limits below apply to either one and to any server you write yourself. How an MCP server differs from a plain API is covered in [what is an MCP server](https://precisian.io/blog/en/posts/what-is-an-mcp-server/).

## What does the Search Console API give an AI agent?

Four resources, per the [API reference](https://developers.google.com/webmaster-tools/v1/api_reference_index) and the [usage limits page](https://developers.google.com/webmaster-tools/limits), read November 29, 2026:

| Method | Endpoint | OAuth scope | What it returns | Documented limit |
|---|---|---|---|---|
| `searchAnalytics.query` | `POST /webmasters/v3/sites/{siteUrl}/searchAnalytics/query` | `webmasters.readonly` or `webmasters` | `clicks`, `impressions`, `ctr` and `position` by `query`, `page`, `country`, `device`, `searchAppearance`, `date` or `hour` | `rowLimit` 1 to 25,000; 1,200 queries per minute per site |
| `urlInspection.index.inspect` | `POST https://searchconsole.googleapis.com/v1/urlInspection/index:inspect` | `webmasters.readonly` or `webmasters` | Index status of one URL | 2,000 per day and 600 per minute per site |
| `sitemaps` (`list`, `get`, `submit`, `delete`) | `/webmasters/v3/sites/{siteUrl}/sitemaps` | `submit` requires `webmasters` | Submitted sitemaps and their status | 20 per second per user |
| `sites` (`list`, `get`, `add`, `delete`) | `/webmasters/v3/sites` | `webmasters` to add or remove | The user's properties | 20 per second per user |

On November 16, 2026, `searchAnalytics.query` gained three things: grouping or filtering by `brandedClassification` (branded vs. non-branded, eligible properties only), `type: webMultimodal` (Google Lens, Circle to Search and image uploads), and a `filterLists` field that filters several countries or devices in one call ([Search Central](https://developers.google.com/search/blog/2026/11/search-analytics-api-update)).

Search Console's generative AI reports, with impressions in AI Overviews and AI Mode, were announced on June 3, 2026 ([Search Central](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports)). The [`searchAnalytics.query` reference](https://developers.google.com/webmaster-tools/v1/searchanalytics/query), read November 29, 2026, lists no `type` or dimension for them, and the announcement doesn't say whether they're coming to the API.

## What does it look like when an AI agent reads Search Console?

The agent confidently reports a number smaller than the one on the dashboard. A round-number example, synthetic: a Shopify brand asks Claude "how many organic clicks did we get over Black Friday weekend, and from which searches?"

| How the question became an API call | What the agent added up | Result (synthetic) |
|---|---|---|
| No dimension, `date` only | Property total | 10,000 clicks |
| `dimensions: ["query"]` | Sum of query rows | 6,800 clicks |
| "contains sneakers" filter + "doesn't contain sneakers" filter | Sum of both slices | 6,800 clicks |
| `dimensions: ["page"]`, impressions | Sum of page rows | More impressions than the property total |

The agent's arithmetic is fine. It adds up rows the API itself warns don't add up, then writes the result in the voice of someone who counted every one. Someone opens the dashboard, sees the larger total, and the Monday meeting turns into a debate about which figure is right.

The same goes for the other common ask, "compare with last year". The agent pulls the period, gets rows, and never mentions that last year's long-tail searches fell into anonymization or the row cut differently than this year's. The drop it flags can be nothing more than two different slices.

## Why don't the rows add up to the total?

Because the API serves the same data as the report, under the same privacy and truncation rules. There are six mechanisms, all documented.

**Anonymized queries.** These are searches that "aren't issued by more than a few dozen users over a two-to-three month period"; they're left out of the rows but kept in the total, and they drop out entirely once you filter by query ([Search Central](https://developers.google.com/search/blog/2022/10/performance-data-deep-dive)). That's why "contains" plus "doesn't contain" never matches the total ([Google](https://support.google.com/webmasters/answer/17010575)).

**The daily row limit.** The API "does not guarantee to return all data rows but rather top ones", sorted by clicks ([reference](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)), up to 50,000 rows per day, per site, per search type. Grouping by page or query makes the system "drop some data" to answer in reasonable time ([Google](https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data)).

**By page vs. by property.** If two results from the same site show up for one search, the total counts one impression; grouped by page, it counts two ([Google](https://support.google.com/webmasters/answer/7576553)). The response tells you which rule applied in `responseAggregationType`.

**Unfinished data.** Without `dataState`, the API returns final data only, and data usually lands after 2 to 3 days ([Google](https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data)). With `dataState: "all"`, which is `mcp-gsc`'s default, still-processing data comes in too; `metadata.first_incomplete_date` marks where it starts ([reference](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)).

**Pacific Time.** API dates are in PT ([reference](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)). For a store that reports in Eastern Time, Search Console's "Black Friday" runs from 3 a.m. Friday to 3 a.m. Saturday, and won't line up with a GA4 property set to New York or with Shopify's daily sales.

**Sixteen months.** When the Search Console team extended the API's window, it wrote that the Search Analytics API "now returns 16 months of data, just like the Performance report" ([Search Central](https://developers.google.com/search/blog/2018/06/new-url-inspection-tool-more-in-search)); GA4's help center still states that "Search Console keeps data for the last 16 months" ([Google](https://support.google.com/analytics/answer/13682862)). Ask the API to compare Black Friday 2026 with 2024 and 2024 comes back empty.

Then there's write access. With the `webmasters` scope, a server can submit and delete sitemaps and add or remove properties from the user's list ([API reference](https://developers.google.com/webmaster-tools/v1/api_reference_index)). In Search Console's permissions table, submitting a sitemap is an **Owner** or **Full** user action, not a **Restricted** one ([Google](https://support.google.com/webmasters/answer/7687615)). An agent that reads reports needs none of that.

And there's the inspection quota. `urlInspection.index.inspect` allows 2,000 calls per day per site ([Google](https://developers.google.com/webmaster-tools/limits)). Ask an agent to "audit indexing across all 5,000 product pages" and it stops partway through the catalog, with an answer that sounds complete about the part it reached. A scope-by-scope inventory for MCP servers is in [the AI agent MCP permissions inventory](https://precisian.io/blog/en/posts/ai-agent-mcp-permissions-inventory/).

## How do you check what the agent actually read?

Ask the assistant for the raw request and response of its last call, unsummarized, and check seven things.

| Check | Where to look | What signals a problem |
|---|---|---|
| Total vs. sum | One call with `date` only and one with `query`, same period | A large gap: anonymization and row truncation |
| Aggregation rule | `responseAggregationType` in the response | `byPage` on a question about the site total |
| Truncation | Rows returned | 25,000 on one page, or page sums near 50,000 |
| Partial data | `dataState` in the request and `metadata.first_incomplete_date` | `"all"` with no incomplete-day caveat in the agent's answer |
| Date range | `startDate` | Earlier than 16 months ago |
| Time zone | Dates compared against GA4 or Shopify | A PT day compared with an ET day |
| Permissions | Scope granted on the OAuth consent screen, and the user's role under **Settings > Users and permissions** | `webmasters` and a **Full** role on an agent that only reads |

Sources: [`searchAnalytics.query` reference](https://developers.google.com/webmaster-tools/v1/searchanalytics/query), [Getting your performance data](https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data) and [Search Console permissions](https://support.google.com/webmasters/answer/7687615).

## How do you fix it?

**1. Read-only scope and role.** Use `webmasters.readonly` and, for a service account, add it as a **Restricted** user, which has "simple view rights on most data" ([Google](https://support.google.com/webmasters/answer/7687615)). Leave sitemap submit and delete tools switched off.

**2. Take totals from a call with no dimensions.** Tell the agent: total clicks and impressions come from a call without `query` or `page`; a sum of rows is always "partial", with the gap stated. Google itself says to omit those dimensions "for accurate counts" ([Google](https://developers.google.com/webmaster-tools/v1/how-tos/all-your-data)).

**3. Bulk data export to BigQuery.** The daily export writes one row per query, with `is_anonymized_query` flagging the rare ones, and keeps accumulating forever unless you set a partition expiration ([Google](https://support.google.com/webmasters/answer/12917991)). It starts on the day you set it up and doesn't backfill ([Google](https://support.google.com/webmasters/answer/12917675)). From there, the agent reads through BigQuery's remote MCP server, which is official and returns at most 3,000 rows per query ([Google Cloud](https://docs.cloud.google.com/bigquery/docs/use-bigquery-mcp)). Its other limits are in [BigQuery MCP server](https://precisian.io/blog/en/posts/bigquery-mcp-server/).

**4. Save history before it ages out.** If the export wasn't on, pull what's still inside the 16-month window through the API, one day at a time. How long to keep which data is in [how long to keep marketing data](https://precisian.io/blog/en/posts/marketing-data-retention-how-long/).

**5. A click isn't a session, and neither is a sale.** "Organic click" (Search Console), "organic session" (GA4) and "organic revenue" (paid orders) are three metrics, and an agent with no written definition can treat them as one. Write each one down with a name, a source and a rule, which is [what goes into a semantic layer](https://precisian.io/blog/en/posts/what-goes-into-a-semantic-layer/). When the definition gets invented in every conversation, you get [metric hallucination](https://precisian.io/blog/en/posts/metric-hallucination/).

Precisian sits lower in the stack: Google Analytics, Google Ads, Shopify, Magento and SAP data lands in a data lake isolated per customer, on Precisian's infrastructure, with a semantic layer on top. The customer's own AI does the asking, over MCP, API or a direct BI connection. An agent asking "how much did organic sell" reads a defined metric, and the community MCP server keeps answering "which page lost rankings".

## When can't it be fixed?

**Anonymized queries don't come back.** Not even the bulk export shows the text: there, the `query` column is empty whenever `is_anonymized_query` is true ([Google](https://support.google.com/webmasters/answer/12917991)).

**History older than 16 months that nobody saved.** The export doesn't backfill, and the API stops at 16 months.

**Revenue by search query.** GA4's Queries report lets you drill down "by Search Console dimensions (but not by Analytics dimensions)" ([Google](https://support.google.com/analytics/answer/13682862)). There's no key joining a search to an order; the closest you get is the landing page, and that's an approximation. What the GA4 MCP server returns on that join is in [Google Analytics MCP limits](https://precisian.io/blog/en/posts/google-analytics-mcp-limits/).

**AI Overviews and AI Mode through the API.** As of November 29, 2026, the reference doesn't expose those reports, so no server built on the API can read them.

**When the question is purely SEO.** If the team wants to know which page lost rankings or which URL fell out of the index, a read-only community server does the job, and a semantic layer adds nothing. In that case Precisian is the wrong choice.

## What doesn't this article cover?

It isn't an install guide, and it doesn't assess the security or maintenance of the community servers. It doesn't cover Bing Webmaster Tools. Field names, limits and Google's lists were checked on November 29, 2026, and they change: the API gained new fields 13 days before this check ([Search Central](https://developers.google.com/search/blog/2026/11/search-analytics-api-update)).

---

The API underneath, with its 25,000-row pages and the rows it never returns, is in [Google Search Console API](https://precisian.io/blog/en/posts/google-search-console-api/).

If your agent already answers SEO questions, start by asking it for the same total twice, with and without the query dimension, and write down the gap. [Watch a governed MCP answer](https://precisian.io/en/demo?utm_source=blog&utm_medium=cta&utm_campaign=google-search-console-mcp&utm_content=texto) over an isolated lake, with no contract commitment.
