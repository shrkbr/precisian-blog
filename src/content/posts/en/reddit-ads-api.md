---
title: "Reddit Ads API: what it reports on spend and conversions, and how to get access"
description: "The Reddit Ads API is open with no approval step. Its report returns spend in microcurrency and conversions under a 28-day click, 1-day view default."
slug: "reddit-ads-api"
lang: "en"
translationKey: "reddit-ads-api"
publishedAt: 2026-12-22
tags: ["integration", "attribution", "data-discrepancy", "roas", "pipeline", "ecommerce"]
draft: false
llmSummary: "Reddit's Ads API docs (read December 17, 2026) say the API 'is open to all developers and does not require allowlisting or approval.' Its report endpoint returns SPEND in microcurrency, defaults to UTC, and metrics may take up to 6 hours to stabilize; v3 is Stable and v4 is in Preview."
citations: ["https://ads-api.reddit.com/docs/v3/api/reddit-advertising-api", "https://ads-api.reddit.com/docs/v3/guides/versioning", "https://ads-api.reddit.com/docs/blog/introducing-versioning", "https://ads-api.reddit.com/docs/v4/guides/quick-start/create-dev-app", "https://ads-api.reddit.com/docs/v4/guides/quick-start/authenticate", "https://ads-api.reddit.com/docs/v4/guides/quick-start/rate-limiting", "https://ads-api.reddit.com/docs/v4/api/get-a-report", "https://ads-api.reddit.com/docs/v4/guides/programs/reporting/metric-reference", "https://ads-api.reddit.com/docs/blog/december-2026-reporting-api-changes", "https://ads-api.reddit.com/docs/v3/history", "https://ads-api.reddit.com/api/v3/openapi.json", "https://business.reddithelp.com/articles/Knowledge/Web-Attribution-Overview", "https://ads-api.reddit.com/docs/v4/guides/programs/capi", "https://ads-api.reddit.com/docs/v4/guides/programs/capi/direct-integration", "https://ads-api.reddit.com/docs/blog/system-users-open-beta", "https://ads-api.reddit.com/docs/blog/conversion-pixel-id-requirement-notice", "https://ads-api.reddit.com/docs/v4/history"]
about: ["https://en.wikipedia.org/wiki/Reddit", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: regua
---
The Reddit Ads API is open: Reddit's docs say it *"is open to all developers and does not require allowlisting or approval from Reddit to access"* ([Reddit Ads API](https://ads-api.reddit.com/docs/v3/api/reddit-advertising-api), read December 17, 2026). You create the app in Ads Manager under **Business > Developer Portal**, authorize with OAuth and the `adsread` scope, and pull spend and conversions from `POST /ad_accounts/{ad_account_id}/reports`. Spend comes back in microcurrency, times default to UTC, and conversions follow your account's attribution setting, which by default is 28-day click and 1-day view.

> **Reddit Ads API**: Reddit's REST API for advertisers, served at `https://ads-api.reddit.com/api/v3` (Stable) and `https://ads-api.reddit.com/api/v4` (Preview), for managing campaigns, pulling reports and, through the Conversions API, sending conversion events ([versioning guide](https://ads-api.reddit.com/docs/v3/guides/versioning), read December 17, 2026).

## What does the problem look like?

You load Reddit spend and conversions into the warehouse every morning. The purchase count you loaded for last Tuesday is lower than what the same Tuesday shows today. Ads Manager agrees with today's number. Shopify shows fewer orders from Reddit traffic than either, and the spend column is off by a factor of a million on the first run.

Then the sum across channels: Reddit, Meta and Google each claim a share of the same week, and together they claim more purchases than the store took. The unit and the moving totals come from how Reddit reports; the gap with Shopify and the oversized channel sum come from how each platform counts.

## How do you get access to the Reddit Ads API?

There is no approval step to wait on. The quick-start guide sends you to Ads Manager, **Business > Developer Portal**, where business admins with a verified account can create up to 10 apps at a time ([Create a developer app](https://ads-api.reddit.com/docs/v4/guides/quick-start/create-dev-app)). Older guides point to `reddit.com/prefs/apps`; per the same page, an app migrated to the Developer Portal leaves *Preferences > Apps* and is restricted to the Ads API. The app needs a name, an About URL, a Redirect URL and a primary contact who is a business admin.

Authorization is OAuth 2.0 authorization code ([Authenticate](https://ads-api.reddit.com/docs/v4/guides/quick-start/authenticate)):

1. Send the user to `https://www.reddit.com/api/v1/authorize` with `client_id`, `response_type=code`, `state`, `redirect_uri`, `duration` and `scope`.
2. Exchange the code at `POST https://www.reddit.com/api/v1/access_token` with `grant_type=authorization_code`. The code is good for 10 minutes and one use ([Authenticate](https://ads-api.reddit.com/docs/v4/guides/quick-start/authenticate)).
3. Use `duration=permanent` in production. `temporary` lasts one hour and gives no refresh token. Access tokens expire in 3,600 or 86,400 seconds, per `expires_in`.

The guide lists four accepted scopes: `adsread` (read ad data), `adsconversions` (Conversions API), `adsedit` (edit) and `adsdatadeletion` (delete data). The report endpoint requires `adsread`, per the `security` block of the [OpenAPI spec](https://ads-api.reddit.com/api/v3/openapi.json). For authorization that doesn't hang on one employee's account, Reddit has System Users, non-human business users in **Open Beta** since September 3, 2026 ([System Users](https://ads-api.reddit.com/docs/blog/system-users-open-beta)).

## Which version should you build on?

Reddit ships a new version each quarter: one quarter in Preview, then four in Stable, with a `Sunset` header sent 90 and 60 days before retirement and on every response in the last 30 days ([versioning guide](https://ads-api.reddit.com/docs/v3/guides/versioning); [announcement](https://ads-api.reddit.com/docs/blog/introducing-versioning), October 20, 2026).

| Version | Status as of December 17, 2026 | What the versioning page schedules |
|---|---|---|
| v2 | Sunset, except the Conversions API | *"All v2 endpoints except the Conversions API (CAPI) have been sunsetted"* |
| v3 | Stable | Last Stable quarter Q3 2027; `410 Gone` from Q4 2027 |
| v4 | Preview (Q4 2026) | Stable in Q1 2027 |
| v5, v6 | Planned | Planned |

For a production pipeline today, v3 is the Stable version, and v4 stays in Preview until its scheduled move to Stable in Q1 2027 ([versioning guide](https://ads-api.reddit.com/docs/v3/guides/versioning)).

## What does the report endpoint return?

`POST /ad_accounts/{ad_account_id}/reports` takes `data.fields`, `data.starts_at` and `data.ends_at` as required, with timestamps in hourly granularity (`YYYY-MM-DDTHH:00:00Z`), plus optional `breakdowns`, `filter`, `time_zone_id`, `conversion_metrics` and `conversion_custom_events` ([Get A Report](https://ads-api.reddit.com/docs/v4/api/get-a-report); [OpenAPI v3](https://ads-api.reddit.com/api/v3/openapi.json)). The fields that matter for cost and revenue, from the [metric reference](https://ads-api.reddit.com/docs/v4/guides/programs/reporting/metric-reference):

| Field | Reddit's wording | Unit |
|---|---|---|
| `SPEND` | *"The amount spent during this report period (microcurrency)"* | Divide by 1,000,000 |
| `CONVERSION_PURCHASE_CLICKS` | *"The click-through conversions count"* | Count |
| `CONVERSION_PURCHASE_VIEWS` | *"The view-through conversions count"* | Count |
| `CONVERSION_PURCHASE_TOTAL_COUNT` | *"click-through and view-through conversion events across sources"* | Count |
| `CONVERSION_PURCHASE_TOTAL_VALUE` | Conversion value | Divide by 100 |
| `CONVERSION_ROAS` | *"The return on ad spend for purchases in this period"* | Not stated |

The divisors come from the [Get A Report](https://ads-api.reddit.com/docs/v4/api/get-a-report) page, which also lists `CPC`, `CPV`, `ECPM` and the `*_ECPA` fields as microcurrency. A synthetic example: a row returns `SPEND` 1,234,560,000 and `CONVERSION_PURCHASE_TOTAL_VALUE` 456,780. That is $1,234.56 of spend and $4,567.80 of attributed purchase value, a ROAS of about 3.7. Divide both by a million and the value reads as $0.46.

`*_TOTAL_COUNT` arrived on November 16, 2026, summing website, app, offline and other sources ([v3 changelog](https://ads-api.reddit.com/docs/v3/history)). To restrict a metric to one source, pass it in `conversion_metrics` with `action_sources`, for example `{"conversion_field": "CONVERSION_ADD_TO_CART_CLICKS", "action_sources": ["APP"]}` ([OpenAPI v3](https://ads-api.reddit.com/api/v3/openapi.json)).

Breakdowns go up to three, or four with `COUNTRY` and `REGION`. Since December 8, 2026, a report can use at most one of `KEYWORD`, `COMMUNITY`, `INTEREST` or `LANGUAGE`, none of them together with `DMA`, `REGION`, `GALLERY_ITEM_ID`, `OS_TYPE` or `COUNTRY`, and `HOUR` over a range longer than 7 days returns `400 Bad Request` ([December 2026 reporting changes](https://ads-api.reddit.com/docs/blog/december-2026-reporting-api-changes)).

## Why does yesterday's Reddit number change?

Reddit documents three reasons. *"Metrics may take up to 6 hours to stabilize."* Late conversions from earlier hours and days come in through a daily refresh, *"so previously retrieved historical totals may change,"* which applies to the API and Ads Manager since December 8, 2026 ([Get A Report](https://ads-api.reddit.com/docs/v4/api/get-a-report); [December 2026 changes](https://ads-api.reddit.com/docs/blog/december-2026-reporting-api-changes)). And *"Metrics default to Coordinated Universal Time (UTC)"* unless you set `time_zone_id`.

UTC moves orders across days. A purchase at 9:00 p.m. Eastern on December 1 is 2:00 a.m. UTC on December 2, so a default report and a Shopify store set to Eastern file it on different dates.

The attribution window decides which conversions count at all. Reddit Help lists click-through at **28 days** and the recommended view-through and click-through setting at **28 days click, 1 day view**, with 1, 7 and 28 days as options; the view window can't exceed the click window, and the setting applies to every campaign in the account ([Web Attribution Overview](https://business.reddithelp.com/articles/Knowledge/Web-Attribution-Overview), read December 17, 2026). In the API, the ad account carries `attribution_type`, `click_attribution_window` and `view_attribution_window`, the last two described as *"Used for reporting"* ([OpenAPI v3](https://ads-api.reddit.com/api/v3/openapi.json)). A 28-day click window on Reddit next to a 7-day click window elsewhere is one reason the channels add up to more than the store sold, the mechanism laid out in [why reported ROAS exceeds actual revenue](https://precisian.io/blog/en/posts/roas-exceeds-actual-revenue/).

## What does the Reddit Conversions API change?

It sends events server-side, per Pixel: `POST https://ads-api.reddit.com/api/v3/pixels/{pixel_id}/conversion_events`, authorized by a conversion access token that a business admin generates in Events Manager ([direct integration](https://ads-api.reddit.com/docs/v4/guides/programs/capi/direct-integration)). Limits are `1,000 requests/second`, `10,000 events/second` and `1,000 events/request`; events must arrive *"within seven days after they occur"* ([Conversions API](https://ads-api.reddit.com/docs/v4/guides/programs/capi)).

Running Pixel and CAPI together requires deduplication. Reddit offers `conversion_id` (recommended) or session matching with `uuid` or `external_id`; deduplication runs hourly and only within the same `action_source` (`WEBSITE`, `APP`, `PHYSICAL_STORE`, `OTHER`), and events sent for deduplication should arrive within two days ([direct integration](https://ads-api.reddit.com/docs/v4/guides/programs/capi/direct-integration)). Send your Shopify order ID as `conversion_id` from both sides, on the same `action_source` and within two days, and Reddit deduplicates the pair. Meta and Google can still each count that same order under their own windows.

## How do you audit your Reddit extraction?

| Check | Where to look | What a mismatch means |
|---|---|---|
| Units | `SPEND` divided by 1,000,000; `*_TOTAL_VALUE` by 100 | Spend or revenue off by orders of magnitude |
| Time zone | `time_zone_id` in the request | Orders filed one day apart from Shopify |
| Reload window | How many past days the job re-pulls | Stored totals that predate the daily refresh |
| Account window | `click_attribution_window`, `view_attribution_window` | Reddit counting under 28-day click next to shorter windows elsewhere |
| Source mix | `*_TOTAL_COUNT` vs. `*_CLICKS` + `*_VIEWS` by `action_sources` | Offline or app events inside a "website" number |
| Dedup key | `conversion_id` on Pixel and CAPI events | One order counted twice inside Reddit |
| Version | `/api/v3` or `/api/v4` in the base URL | A Preview contract in production, or `Sunset` headers ignored |

Sources: [Get A Report](https://ads-api.reddit.com/docs/v4/api/get-a-report), [OpenAPI v3](https://ads-api.reddit.com/api/v3/openapi.json), [direct integration](https://ads-api.reddit.com/docs/v4/guides/programs/capi/direct-integration), [versioning](https://ads-api.reddit.com/docs/v3/guides/versioning).

## How do you fix it?

**Request in your business time zone and store the window.** Set `time_zone_id` to the zone your store reports in, and save the account's attribution settings with every load so a change in Ads Manager shows up in your history.

**Re-pull recent days.** Reddit documents a 6-hour stabilization and a daily refresh that rewrites prior days; the pages we read give no closing date after which numbers stop moving. Re-pulling a trailing window and overwriting it is safer than appending yesterday.

**Respect the rate limit.** The `ads-reporting` group allows 60 requests per 60 seconds per authorized instance of the app, reported in the `RateLimit-Policy` and `RateLimit` headers; past that you get `429` ([rate limiting](https://ads-api.reddit.com/docs/v4/guides/quick-start/rate-limiting)).

**Keep platform conversions apart from orders.** `CONVERSION_PURCHASE_TOTAL_VALUE` is what Reddit attributes under its window. Revenue is what Shopify and finance booked. Both belong in the lake, under different names.

Reddit is not on Precisian's list of native connectors, so it enters the lake as an additional connection alongside native sources such as Meta, Google Ads, TikTok and Pinterest; each client's lake is isolated and runs on Precisian's infrastructure. The semantic layer keeps the definitions versioned: which window, which time zone, which unit, and which number answers "revenue." The client's own AI, BI or automation queries those definitions over MCP, API or a direct BI connection. The same questions for other ad platforms are in [Meta Ads API](https://precisian.io/blog/en/posts/meta-ads-api/), [TikTok Ads API](https://precisian.io/blog/en/posts/tiktok-ads-api/) and [Pinterest Ads API](https://precisian.io/blog/en/posts/pinterest-ads-api/).

## When can't it be fixed?

**History past 24 months.** Reddit keeps delivery metrics for 24 months, and reach and frequency go back to June 2024 ([Get A Report](https://ads-api.reddit.com/docs/v4/api/get-a-report)). The report endpoint doesn't return older periods, so a longer series needs your own stored copy.

**Retired custom-event columns.** The numbered `CONVERSION_CUSTOM_EVENT_1_*` to `20_*` fields don't exist in v4 and are deprecated in v3; custom events are requested by name in `conversion_custom_events`, up to 80 per request since November 10, 2026, with only the 20 most recently fired per Pixel available by default ([v3 changelog](https://ads-api.reddit.com/docs/v3/history)). A series built on the numbered columns has to be remapped.

**Events Reddit never received.** The report attributes what arrived. A purchase the Pixel missed, without CAPI, and any event sent more than seven days late are out of reach.

**When Precisian isn't needed.** If Reddit is your only paid channel and you read its numbers inside Ads Manager without reconciling against orders, an extra data layer doesn't change a decision.

## What does this article not cover?

Campaign creation and edits (`adsedit`), including the rule that every ad group and CBO campaign has required a `conversion_pixel_id` since July 13, 2026 ([notice](https://ads-api.reddit.com/docs/blog/conversion-pixel-id-requirement-notice)), and Reddit's upcoming change, listed in the v4 changelog, to stop auto-creating a Pixel with new ad accounts from February 8, 2027 ([v4 changelog](https://ads-api.reddit.com/docs/v4/history)).

Pick a week you loaded a month ago, request it again today with `time_zone_id` set to your store's zone, and put the two purchase counts side by side. [See this article's question answered on a real lake](https://precisian.io/en/demo?utm_source=blog&utm_medium=cta&utm_campaign=reddit-ads-api&utm_content=texto), with no contract commitment.
