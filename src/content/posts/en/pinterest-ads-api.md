---
title: "Pinterest Ads API: what v5 returns on spend and conversions, and how to get access"
description: "Pinterest API v5 returns spend and attributed checkouts by account, campaign and ad. Click window defaults to 30 days, view to 1, and you can change both."
slug: "pinterest-ads-api"
lang: "en"
translationKey: "api-do-pinterest-ads"
publishedAt: 2026-12-10
tags: ["integration", "attribution", "data-discrepancy", "roas", "pipeline", "ecommerce"]
draft: false
llmSummary: "Per Pinterest's official OpenAPI spec for API v5 (version 5.32.0, read December 10, 2026), ad analytics default to 30-day click and 1-day view windows, synchronous queries reach 90 days back and async reports 914 days, and reporting_timezone can move the reporting day from UTC to the account's zone."
citations: ["https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml", "https://developers.pinterest.com/docs/key-concepts/access-tiers/", "https://developers.pinterest.com/docs/getting-started/set-up-authentication-and-authorization/", "https://developers.pinterest.com/docs/reference/rate-limits/", "https://developers.pinterest.com/docs/track-conversions/track-conversions-in-the-api/"]
about: ["https://en.wikipedia.org/wiki/Pinterest", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: regua
---
The Pinterest Ads API is Pinterest API v5, and ad reporting comes from its analytics endpoints for the ad account, campaign, ad group and ad. They return spend, clicks and the checkouts Pinterest attributes to its own ads, counted under a 30-day click window and a 1-day view window unless you ask for others ([Pinterest OpenAPI spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml), version 5.32.0, read December 10, 2026). The window is a query parameter, so two pipelines reading the same campaign can return different checkout counts.

We read the OpenAPI spec Pinterest publishes on GitHub (`pinterest/api-description`, release 5.32.0, committed November 19, 2026) and the access-tier, authentication and rate-limit pages on developers.pinterest.com on December 10, 2026; the conversions-tracking page was read December 8, 2026. Anything in code format is spelled as it is in the spec.

> **Pinterest API v5 (ad analytics)**: the endpoints under `https://api.pinterest.com/v5` that return ad metrics by ad account, campaign, ad group and ad, either as a synchronous query or as an async report. Reading them requires an approved app and the `ads:read` scope ([OpenAPI spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml)).

## What does the problem look like?

Your Pinterest pull shows one checkout count, Ads Manager shows another, and Shopify shows fewer orders from Pinterest traffic than either. Or yesterday's spend lands on two different days in the warehouse and in the store, because one of them closes the day in UTC and the other in Eastern time. Or the backfill stops three months back, because the synchronous query only reaches 90 days ([OpenAPI spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml)).

All three trace back to a parameter or a default in the spec, not to a bug in the pull.

## What do the analytics endpoints return?

Four synchronous endpoints and one async report, all under `/ad_accounts/{ad_account_id}` ([OpenAPI spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml)):

| Endpoint | Level | Note |
|---|---|---|
| `GET /ad_accounts/{ad_account_id}/analytics` | Ad account | Aggregate metrics |
| `GET /ad_accounts/{ad_account_id}/campaigns/analytics` | Campaign | |
| `GET /ad_accounts/{ad_account_id}/ad_groups/analytics` | Ad group | |
| `GET /ad_accounts/{ad_account_id}/ads/analytics` | Ad | |
| `POST /ad_accounts/{ad_account_id}/reports` | Async report | Returns a `token`; a `GET` on the same path returns the file URL |

`granularity` is required on the synchronous calls and takes `TOTAL`, `DAY`, `HOUR`, `WEEK` or `MONTH`. The reader has to be the account owner or hold a Business Access role of *"Admin, Analyst, Campaign Manager"*, on top of the `ads:read` scope.

The spend and conversion columns, with their exact names:

| Column | What the name says |
|---|---|
| `SPEND_IN_DOLLAR`, `SPEND_IN_MICRO_DOLLAR` | Spend, in the ad account's currency |
| `TOTAL_CHECKOUT`, `TOTAL_CHECKOUT_VALUE_IN_MICRO_DOLLAR`, `CHECKOUT_ROAS` | Attributed checkouts, their value, and ROAS |
| `TOTAL_CLICK_CHECKOUT`, `TOTAL_VIEW_CHECKOUT`, `TOTAL_ENGAGEMENT_CHECKOUT` | Checkouts by interaction type |
| `TOTAL_WEB_CHECKOUT`, `TOTAL_OFFLINE_CHECKOUT` | Checkouts by source |
| `TOTAL_CONVERSIONS` | All conversions |

The spec lists the names but gives no written definition for each column. We found no official text that says how `TOTAL_CHECKOUT` relates to `TOTAL_WEB_CHECKOUT`, so a pipeline should record which one it stores and not assume they match. One more rule from the spec: *"If a column has no value, it may not be returned."* Code that expects the column on every row breaks on a day without conversions.

On currency, the "dollar" in the name is the account's currency. Metrics defined as MICRO_DOLLARS return *"a value based on the advertiser profile's currency field. For USD, … it's microdollars. Otherwise, it's in microunits of the advertiser's currency"* ([OpenAPI spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml)). For a US brand that also runs a Canadian ad account, `SPEND_IN_DOLLAR` from that account is Canadian dollars. Read `AdAccount.currency` before you sum accounts.

## Which day does a Pinterest number belong to?

By default, a UTC day. The `reporting_timezone` parameter takes `PINTEREST_TIME_ZONE` (the default, UTC) or `AD_ACCOUNT_TIME_ZONE`, and the spec warns that the second option *"requires the ad account to have a time_zone configured; otherwise the request fails with a 400"* ([OpenAPI spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml), read December 10, 2026). The account's zone lives in `AdAccount.time_zone`, as an IANA name.

Take a store on the East Coast. In a round-number example, a Shopify store set to Eastern time closes its day at midnight Eastern, which is 5:00 a.m. UTC in winter. Spend and checkouts from 7:00 p.m. to midnight Eastern land on the next UTC day in a default Pinterest pull. Passing `AD_ACCOUNT_TIME_ZONE`, with the account set to the store's zone, puts both on the same calendar.

The date of the conversion moves too. `conversion_report_time` defaults to `TIME_OF_AD_ACTION`, the day of the click or view; `TIME_OF_CONVERSION` uses the day of the purchase. Under the default, a purchase made today by someone who clicked two weeks ago is credited to the day of the click.

Before you close a day, `GET /resources/metrics_ready_state` tells you *"whether conversion or non-conversion metrics are finalized and ready to query"* (same spec).

## Which attribution window does the API use?

The one you ask for. The three windows are query parameters on the analytics endpoints (and body fields on the async report), with allowed values `0`, `1`, `7`, `14`, `30` and `60` days ([OpenAPI spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml)):

| Parameter | Default | What it counts |
|---|---|---|
| `click_window_days` | 30 | Conversions after a click |
| `view_window_days` | 1 | Conversions after a view |
| `engagement_window_days` | 30 | Conversions after an engagement; no new data |
| `conversion_report_time` | `TIME_OF_AD_ACTION` | Day of the ad interaction, or `TIME_OF_CONVERSION` |

Three caveats from the spec. The defaults apply to the Pinterest Tag: *"Applies to Pinterest Tag conversion metrics. Prior conversion tags use their defined attribution windows."* The engagement window *"no longer returns new data. However, you can still access historic data through Sept 30, 2027."* We did not find the date it stopped. And the same campaign queried with `click_window_days=7` and with `click_window_days=30` can return a different `TOTAL_CHECKOUT`, and both responses are correct.

Meta sets its defaults elsewhere, so a Pinterest pull and a Meta pull left on defaults may not count clicks over the same span. The Meta side of that comparison is in [what the Meta Ads API returns](https://precisian.io/blog/en/posts/meta-ads-api/), and TikTok sets its window on the ad group instead of the query, as covered in [the TikTok Ads API](https://precisian.io/blog/en/posts/tiktok-ads-api/).

## How much history fits in one request?

Ninety days on the synchronous endpoints. *"If granularity is not HOUR, you can pull data from up to 90 days before the current date in UTC time, with a maximum time range of 90 days."* Hourly data reaches 8 days back, with a 3-day range at the campaign, ad group and ad level ([OpenAPI spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml)).

For longer series, use the async report: *"up to 914 days before the current date in UTC time, with a maximum time range of 186 days."* The `PRODUCT_ITEM` level reaches 92 days back with a 31-day range. The report takes its parameters in a JSON body (*"This endpoint does not support URL query parameters"*), accepts `level` values such as `ADVERTISER`, `CAMPAIGN`, `AD_GROUP` and `PIN_PROMOTION`, and returns `JSON` or `CSV`. Download promptly: *"The link is valid for five minutes and the report is valid for one hour."*

| | Synchronous query | Async report |
|---|---|---|
| How far back | 90 days (8 hourly) | 914 days |
| Max range per request | 90 days | 186 days |
| Delivery | JSON response | Token, then a URL valid for 5 minutes |
| Source | [spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml) | [spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml) |

## How do you get access to the Pinterest Ads API?

With an approved app, OAuth and the `ads:read` scope. The analytics endpoints accept a user token or `client_credentials`, both with `ads:read` ([OpenAPI spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml)).

Access comes in two tiers. *"If approved for API use, your app receives Trial access"*, and Standard is the tier Pinterest recommends for production. Both allow reading and creating ads ([Access tiers](https://developers.pinterest.com/docs/key-concepts/access-tiers/), read December 10, 2026). To move up, Pinterest asks you to *"Prepare a video recording of your app completing an action using the Pinterest API"*, including the OAuth flow. The page says *"Standard upgrade requests are reviewed regularly"* and gives no turnaround in days.

The access token lasts 30 days (`expires_in: 2592000`). For apps created on or after September 25, 2025, the refresh token is a *"continuous refresh token (60-day expiration, refreshable indefinitely)"* ([authentication](https://developers.pinterest.com/docs/getting-started/set-up-authentication-and-authorization/), read December 10, 2026). The 365-day refresh token in older examples belongs to the previous flow. A pipeline that refreshes on schedule keeps running; one that lets the refresh token lapse past 60 days has to send the user through OAuth again.

The limits, from the [rate limits](https://developers.pinterest.com/docs/reference/rate-limits/) page:

| Category | Trial | Standard |
|---|---|---|
| Universal | 1,000 requests per day for all API requests | 100 requests per second per user per app |
| `ads_analytics` | 1,000 per day per app | 300 per minute per user per app |

On Trial, an agency pulling daily ad-level reports for several brands shares 1,000 analytics calls a day across all of them ([rate limits](https://developers.pinterest.com/docs/reference/rate-limits/)).

## How do you diagnose your extraction?

| Check | Where to look | What a mismatch means | Source |
|---|---|---|---|
| Explicit window | `click_window_days`, `view_window_days` missing from the call | Numbers under the Tag defaults, 30-day click and 1-day view | [spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml) |
| Engagement window | `engagement_window_days` still in the code | A column with no new data | [spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml) |
| Day boundary | `reporting_timezone` not set | UTC days compared with Eastern or Pacific store days | [spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml) |
| Conversion date | `conversion_report_time` not stored | Sale credited to the click date, not the order date | [spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml) |
| Readiness | `metrics_ready_state` never queried | Day closed before conversion metrics were final | [spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml) |
| Currency | `AdAccount.currency` not stored next to spend | Non-USD accounts summed as dollars | [spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml) |
| Token | Refresh job missing | Pull stops after 30 days | [authentication](https://developers.pinterest.com/docs/getting-started/set-up-authentication-and-authorization/) |

## How do you fix it?

"Pinterest checkouts" changes with the parameters ([OpenAPI spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml)): `TOTAL_CHECKOUT` under a 30-day click window, `TOTAL_CLICK_CHECKOUT` under a 7-day window, or a paid Shopify order that arrived from a Pin. Each is right for a different question, and the pipeline has to record which one it stored.

On extraction:

1. **Send the windows, `conversion_report_time` and `reporting_timezone` on every call**, and store them on every row.
2. **Store currency and time zone** from `AdAccount` next to the numbers.
3. **Check `metrics_ready_state`** before closing a day.
4. **Use the async report for history** and download the file within the five minutes.
5. **Match browser and server events.** The Conversions API (`POST /ad_accounts/{ad_account_id}/events`, up to *"5,000 calls per minute per ad account"*) deduplicates when *"the `eventID` from a browser or app event"* matches *"the `event_id` in the corresponding server event"* ([Track conversions in the API](https://developers.pinterest.com/docs/track-conversions/track-conversions-in-the-api/), read December 8, 2026). It is the same logic behind [what Meta's Conversions API recovers and what it doesn't](https://precisian.io/blog/en/posts/meta-conversions-api-limits/). The analytics columns we read are aggregates and carry no `event_id`, so matching Pinterest to store orders still happens by day, campaign and value.

Pinterest is one of Precisian's native connectors. Its spend and checkouts sit in a lake isolated per client, on Precisian's infrastructure, beside Shopify, Magento or VTEX orders and the Meta, TikTok and Google Ads pulls. Currency, window, time zone and the checkout that answers each question are versioned definitions in the semantic layer, and the client's own AI, BI or automation queries them over MCP, API or direct BI.

## When can't it be fixed?

**A holiday ROAS readout is Pinterest grading its own work.** `TOTAL_CHECKOUT` and `CHECKOUT_ROAS` count conversions Pinterest credits to its ads, so the Black Friday shopper who also clicked a Meta ad and a Google Shopping listing can show up in all three reports. No parameter turns those checkouts into paid Shopify orders, and nothing in the API removes the purchase the other two also claimed, the mechanism behind [why reported ROAS exceeds actual revenue](https://precisian.io/blog/en/posts/roas-exceeds-actual-revenue/).

**The engagement series has ended.** A series built on `engagement_window_days` has no continuation, and its history leaves the API after September 30, 2027.

**History past 914 days.** As of December 10, 2026, the limit falls on June 9, 2024. A brand that started on Pinterest before then can't rebuild its first seasons from the API, even through the async report ([OpenAPI spec v5](https://github.com/pinterest/api-description/blob/main/v5/openapi.yaml)); those numbers exist only if someone exported them.

**Offline duplicates.** The spec notes that *"events that took place offline cannot be deduplicated."*

**Where Precisian doesn't belong:** a team that buys Pinterest for reach, reads it in Ads Manager and never sets its checkouts against Shopify orders has no second number to reconcile.

## What does this article not cover?

**Writes.** Creating and editing campaigns uses other endpoints and their own `ads_write` rate-limit category.

**The Conversions API in depth.** Sending events has its own token, format and deduplication rules, covered here only where they affect reporting.

The same question for Reddit is in [Reddit Ads API](https://precisian.io/blog/en/posts/reddit-ads-api/).

If your Pinterest checkouts don't line up with Shopify, rerun one closed month with explicit windows, `conversion_report_time=TIME_OF_CONVERSION` and `reporting_timezone=AD_ACCOUNT_TIME_ZONE`, and measure how much of the gap closes. [See this article's question answered on a real lake](https://precisian.io/en/demo?utm_source=blog&utm_medium=cta&utm_campaign=pinterest-ads-api&utm_content=texto), with no contract commitment.
