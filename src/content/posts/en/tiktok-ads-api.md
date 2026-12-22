---
title: "TikTok Ads API: what the Marketing API returns, and how access works"
description: "The TikTok Ads API returns spend and conversions through /report/integrated/get/. Access needs a company developer account, an approved app and a token."
slug: "tiktok-ads-api"
lang: "en"
translationKey: "tiktok-ads-api"
publishedAt: 2026-12-08
tags: ["integration", "attribution", "data-discrepancy", "roas", "pipeline", "ecommerce"]
draft: false
llmSummary: "Per TikTok API for Business documentation (read December 8, 2026), reporting runs through /report/integrated/get/ in v1.3 and in Reporting API v2.0 (launched October 23, 2026), developer accounts require a verified company-domain email, and app review takes 2 to 3 business days."
citations: ["https://business-api.tiktok.com/portal/docs/run-a-synchronous-report/v1.3", "https://business-api.tiktok.com/portal/docs/run-a-synchronous-report/v2.0", "https://business-api.tiktok.com/portal/docs/changelog/v2.0", "https://business-api.tiktok.com/portal/docs/about-the-guide/v2.0", "https://business-api.tiktok.com/portal/docs/about-the-guide/v1.3", "https://business-api.tiktok.com/portal/docs/create-an-asynchronous-report-task/v1.3", "https://business-api.tiktok.com/portal/docs/basic-reports-supported-metrics/v1.3", "https://business-api.tiktok.com/portal/docs/attribution-window-and-event-count/v1.3", "https://business-api.tiktok.com/portal/docs/data-latency-for-reports/v1.3", "https://business-api.tiktok.com/portal/docs/reporting-faqs/v1.3", "https://business-api.tiktok.com/portal/docs/register-as-a-developer/v1.3", "https://business-api.tiktok.com/portal/docs/create-a-developer-app/v1.3", "https://business-api.tiktok.com/portal/docs/app-permissions/v1.3", "https://business-api.tiktok.com/portal/docs/obtain-an-advertiser-access-token/v2.0", "https://business-api.tiktok.com/portal/docs/rate-limits/v1.3", "https://business-api.tiktok.com/portal/docs/events-api-2.0/v1.3", "https://business-api.tiktok.com/portal/docs/available-tools-in-tiktok-for-business-mcp-server/v1.3"]
about: ["https://en.wikipedia.org/wiki/TikTok", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: regua
---
The TikTok Ads API is TikTok API for Business, and campaign reporting comes from the `/report/integrated/get/` endpoint. It returns spend (`spend`, `billed_cost`), impressions and the conversions TikTok credits to its own ads (`conversion`, `complete_payment`, `complete_payment_roas`). To call it you need a developer account on a company email domain, an app that passed review (TikTok says *"2 to 3 business days"*) and an advertiser token ([Create a developer app](https://business-api.tiktok.com/portal/docs/create-a-developer-app/v1.3), read December 8, 2026).

We read every TikTok page cited here on December 8, 2026. Field, parameter and endpoint names appear exactly as TikTok writes them, in code format, with a link to the page.

> **TikTok Reporting API**: the part of TikTok API for Business that returns ad metrics at the advertiser, campaign, ad group and ad level, either synchronously (`/report/integrated/get/`) or as an async task (`/report/task/create/`). Since October 23, 2026 it exists in two versions, v1.3 and v2.0 ([Reporting API v2.0 changelog](https://business-api.tiktok.com/portal/docs/changelog/v2.0)).

## What does the problem look like?

Your TikTok pull into the warehouse shows one purchase count, Ads Manager shows another, and Shopify shows a third that is lower than both. Yesterday's spend went up overnight. Campaign totals don't add up to the account total.

Each comes from a rule written in TikTok's own docs, and one of them can't be fixed from the API side at all.

## How do you get access to the TikTok Ads API?

Three steps, and the first one rules out individual developers. TikTok requires a *"verified company domain"* email to register as a developer and states that *"we are unable to onboard personal accounts or individual developers"* ([Register as a developer](https://business-api.tiktok.com/portal/docs/register-as-a-developer/v1.3)). A freelancer on a Gmail address can't sign up; the brand or the agency has to.

Then the app. It declares up to 10 redirect URLs and a *"Scope of permission"* that decides which endpoints it can call. Review *"may take 2 to 3 business days"*, and each developer can hold up to five apps ([Create a developer app](https://business-api.tiktok.com/portal/docs/create-a-developer-app/v1.3)). Changing scopes later goes back through review, also two to three business days ([App permissions](https://business-api.tiktok.com/portal/docs/app-permissions/v1.3)).

Then the token. The advertiser authorizes the app and you receive an `auth_code` that is *"valid for one hour and can only be used once"*. You exchange it at `/oauth2/access_token/` with `app_id` and `secret`. The default is *"a long-term advertiser access token with no expiration"* (`is_long_term=true`); the alternative is a 24-hour token with a `refresh_token` good for 365 days ([Obtain an advertiser access token](https://business-api.tiktok.com/portal/docs/obtain-an-advertiser-access-token/v2.0)). Every call sends it in the `Access-Token` header.

| Step | Requirement | Time | Source |
|---|---|---|---|
| Developer account | Verified company-domain email, no individuals | n.a. | [Register](https://business-api.tiktok.com/portal/docs/register-as-a-developer/v1.3) |
| App | Approved profile, redirect URL (up to 10), scopes | 2 to 3 business days | [Create app](https://business-api.tiktok.com/portal/docs/create-a-developer-app/v1.3) |
| Authorization | `auth_code`, single use | valid 1 hour | [Token](https://business-api.tiktok.com/portal/docs/obtain-an-advertiser-access-token/v2.0) |
| Token | Long-term, no expiration (default) | n.a. | [Token](https://business-api.tiktok.com/portal/docs/obtain-an-advertiser-access-token/v2.0) |

Rate limits are per app. Every app starts at the Basic tier: 10 QPS, 600 QPM and 864,000 calls a day, moving up one tier at a time; throttling returns code `40100` ([Rate limits](https://business-api.tiktok.com/portal/docs/rate-limits/v1.3)). For async reports the documentation gives two numbers: the rate-limit table lists 2 QPS for `/report/task/create/`, while the endpoint page says 1 QPS per app plus 500 task creations per ad account per hour ([async report task](https://business-api.tiktok.com/portal/docs/create-an-asynchronous-report-task/v1.3)).

TikTok also ships an official MCP server. Its docs say the *"TikTok for Business MCP Server includes approximately 400 tools"*, including `report_integrated_get`, which calls the same `/v1.3/report/integrated/get/` ([Available tools](https://business-api.tiktok.com/portal/docs/available-tools-in-tiktok-for-business-mcp-server/v1.3)). An AI agent reading TikTok through it inherits the same windows, the same daily adjustment and the same attributed conversions.

## What does /report/integrated/get/ return?

In v1.3 the endpoint is `https://business-api.tiktok.com/open_api/v1.3/report/integrated/get/`, called with `GET` ([Run a synchronous report v1.3](https://business-api.tiktok.com/portal/docs/run-a-synchronous-report/v1.3)). You choose a `report_type` (`BASIC`, `AUDIENCE`, `PLAYABLE_MATERIAL`, `CATALOG`, `BC`, `TT_SHOP`), a `data_level` (`AUCTION_AD` up to `AUCTION_ADVERTISER`), required `dimensions` such as `["campaign_id", "stat_time_day"]`, and `metrics`, which default to `["spend", "impressions"]`. Dates follow the ad account's time zone. If the ad account was created in UTC and the Shopify store reports in Eastern time, a purchase at 9:30 p.m. EST on the 14th is 2:30 a.m. UTC on the 15th, so the same order lands on two different dates in the two systems.

The cost and conversion fields, with TikTok's wording from the [supported metrics list](https://business-api.tiktok.com/portal/docs/basic-reports-supported-metrics/v1.3):

| Field | What TikTok says | What it means for you |
|---|---|---|
| `spend` | *"Sum of your total ad spend."* | Gross spend, including ad credits and coupons |
| `billed_cost` | *"Sum of your total ad spend, excluding ad credit or coupons used."* | Net cost |
| `cash_spend` | May lag *"from 24h to 48h"*; advertiser level only | Cash that left the bank, reported late |
| `conversion` | *"Number of times your ad resulted in the optimization event you selected."* | Counts whatever event the ad group optimizes for |
| `real_time_conversion` | *"Conversions by conversion time"* | Conversions dated when they happened |
| `complete_payment` | *"Number of website purchase actions attributed to your ads."* | Purchases TikTok attributes to itself |
| `total_complete_payment_rate` | *"Total value of website purchase actions attributed to your ads."* | Purchase value, despite *rate* in the name |
| `complete_payment_roas` | *"Purchase ROAS (website)"* | TikTok's ROAS on purchases it attributed |

A round-number example: an account that spent $10,000 last month and burned $1,000 in ad credits reports `spend` of $10,000 and `billed_cost` of $9,000, both correct under the [metric definitions](https://business-api.tiktok.com/portal/docs/basic-reports-supported-metrics/v1.3). Your ROAS depends on which one you divide by.

## What changed in Reporting API v2.0?

TikTok launched Reporting API v2.0 on October 23, 2026, and the v2.0 reference *"exclusively documents Reporting endpoints"*; everything else stays on v1.3 ([About the guide v2.0](https://business-api.tiktok.com/portal/docs/about-the-guide/v2.0)). The changes that hit a data pipeline, per the [changelog](https://business-api.tiktok.com/portal/docs/changelog/v2.0) and the [v2.0 sync report page](https://business-api.tiktok.com/portal/docs/run-a-synchronous-report/v2.0):

| | v1.3 | v2.0 |
|---|---|---|
| Report types | `BASIC`, `AUDIENCE`, `CATALOG` separate | *"merged into a single Ad Report"* |
| Accounts per call | up to 5 in `advertiser_ids` | up to 20 |
| Weekly and monthly rollups | none | `stat_time_week`, `stat_time_month` |
| Sorting | `order_field` / `order_type` | `sort_field` / `sort_type` |
| Deprecated parameters | n.a. | `advertiser_id`, `service_type`, `report_type`, `data_level`, `query_mode` |
| HTTP method | `GET` | the page header says `POST`; its cURL sample uses `GET` |

We found no sunset date for v1.3. Swapping only the version number in the URL isn't enough: v2.0 deprecates `report_type` and `data_level` and renames `order_field` to `sort_field`, and the docs don't say whether the old names error out or are silently ignored.

## How much data fits in one call?

Not much, synchronously. In v1.3, a call with `stat_time_day` covers at most 30 days, with `stat_time_hour` 1 day, and without a day dimension 365 days ([v1.3](https://business-api.tiktok.com/portal/docs/run-a-synchronous-report/v1.3)). v2.0 adds 180 days for `stat_time_week` ([v2.0](https://business-api.tiktok.com/portal/docs/run-a-synchronous-report/v2.0)). In v2.0, a sync call returns up to 20,000 ads ([v2.0](https://business-api.tiktok.com/portal/docs/run-a-synchronous-report/v2.0)); in v1.3, `page_size` runs from 1 to 1,000.

History itself doesn't expire: *"Report data is retained forever, and there is no query lookback range restriction"* ([Reporting FAQs](https://business-api.tiktok.com/portal/docs/reporting-faqs/v1.3)). For a long backfill, use async: `/report/task/create/`, `/report/task/check/`, `/report/task/download/`, with *"no limits on starting times and ending times"* and tasks valid for 30 days ([async report task](https://business-api.tiktok.com/portal/docs/create-an-asynchronous-report-task/v1.3)).

## Which attribution window does the API use?

The ad group's. The window is set *"at the ad group level"*, and the API reports what was counted under it ([Attribution window and event count](https://business-api.tiktok.com/portal/docs/attribution-window-and-event-count/v1.3), read December 8, 2026). Maximums: `click_attribution_window` 28 days, `engaged_view_attribution_window` 7 days (counted after *"at least six seconds"* of video), `view_attribution_window` 7 days. How actions are counted lives in `attribution_event_count`, and the allowed values and defaults, which vary by objective, sit behind `/tool/attribution_window/`. Two ad groups in one campaign can count purchases under different rules, and the campaign total blends them.

The split comes ready-made: `cta_conversion` (*"attributed to a click"*), `vta_conversion` (*"attributed to an ad impression"*) and `engaged_view_through_conversions`. For purchases, `vta_complete_payment` counts *"Website purchase events attributed to someone only viewing your ad"* ([supported metrics](https://business-api.tiktok.com/portal/docs/basic-reports-supported-metrics/v1.3)): people who watched, never clicked, and bought later.

## Why does yesterday's number change today?

Because TikTok keeps two datasets. *"Real-time Data"* typically lands within 30 minutes, can reach or exceed two hours *"in extreme cases"*, and *"will be adjusted the following day to align with Offline Data"* ([Data latency for reports](https://business-api.tiktok.com/portal/docs/data-latency-for-reports/v1.3)). Reach, frequency, `voucher_spend` and `cash_spend` lag 16 hours, and `reach` is estimated.

The adjustment time is documented twice. The latency page describes a daily data fix script at 12:00 UTC; the [Reporting FAQs](https://business-api.tiktok.com/portal/docs/reporting-faqs/v1.3) say to pull after 8:00 UTC because the script runs at 8:00 UTC. With two times on record, the safe D-1 load runs after the later one, which is 7:00 a.m. Eastern in winter.

And the Ads Manager export won't match a sync pull by design: it *"should be compared with its counterpart, an asynchronous report, rather than a synchronous report"* ([v1.3](https://business-api.tiktok.com/portal/docs/run-a-synchronous-report/v1.3)).

## How do you audit your extraction?

Run these on a closed month:

| Check | Where to look | What signals a gap | Source |
|---|---|---|---|
| Deleted campaigns | no `campaign_status` filter | Default `STATUS_NOT_DELETE` hides spend from deleted campaigns; ask for `STATUS_ALL` | [FAQs](https://business-api.tiktok.com/portal/docs/reporting-faqs/v1.3) |
| Cost definition | `spend` vs `billed_cost` | The gap is ad credits and coupons | [metrics](https://business-api.tiktok.com/portal/docs/basic-reports-supported-metrics/v1.3) |
| Conversion date | `conversion` vs `real_time_conversion` | `real_time_conversion` dates by conversion time; the docs don't state the rule for `conversion` | [metrics](https://business-api.tiktok.com/portal/docs/basic-reports-supported-metrics/v1.3) |
| View-only purchases | `vta_complete_payment` over `complete_payment` | Share of purchases with no click | [metrics](https://business-api.tiktok.com/portal/docs/basic-reports-supported-metrics/v1.3) |
| Window per ad group | windows across ad groups in one campaign | Mixed counting rules | [attribution](https://business-api.tiktok.com/portal/docs/attribution-window-and-event-count/v1.3) |
| Reload timing | D-1 loaded before the daily fix | A day stored as real-time data | [latency](https://business-api.tiktok.com/portal/docs/data-latency-for-reports/v1.3) |
| Multi-account | `advertiser_ids` with no ID dimension | Cost returns as `-`; currencies differ by account | [v1.3](https://business-api.tiktok.com/portal/docs/run-a-synchronous-report/v1.3) |

## How do you fix it?

"TikTok purchases" has three legitimate readings: `complete_payment` with clicks and views, `cta_conversion` clicks only, or a paid Shopify order that arrived with a [`ttclid`](https://precisian.io/blog/en/posts/what-is-ttclid/) in the URL. Pinning down in writing which reading answers which question, and querying it the same way every time, is the job of a [semantic layer](https://precisian.io/blog/en/posts/what-goes-into-a-semantic-layer/).

What TikTok's docs ask of a pipeline:

1. **Store cost twice.** `spend` and `billed_cost` in separate columns, named after the field.
2. **Store the attribution split.** `cta_conversion`, `vta_conversion` and `engaged_view_through_conversions`, not just `conversion`.
3. **Reload D-1 after the daily fix.** Close reach after the 16-hour lag the [latency page](https://business-api.tiktok.com/portal/docs/data-latency-for-reports/v1.3) declares, and `cash_spend` only after 48 hours, the upper bound the [metrics list](https://business-api.tiktok.com/portal/docs/basic-reports-supported-metrics/v1.3) gives between the charge and the API.
4. **Use async for backfills** and for any comparison with Ads Manager.

Orders, refunds and revenue come from Shopify. TikTok only knows a purchase if the Pixel or the Events API sent it (`/event/track/`, with `event_id` for deduplication) ([Events API 2.0](https://business-api.tiktok.com/portal/docs/events-api-2.0/v1.3)).

Precisian collects TikTok, Meta and Google Ads automatically into each client's lake, isolated on Precisian's infrastructure, next to the Shopify orders. Which cost and which conversion answer which question lives in the semantic layer, versioned, and the client's own AI, BI or automation reads it. It's the same discipline as [the Meta Ads API](https://precisian.io/blog/en/posts/meta-ads-api/) and [the Google Ads API](https://precisian.io/blog/en/posts/google-ads-api/).

## When can't it be fixed?

**The conversion belongs to TikTok.** Every purchase metric is *"attributed to your ads."* No parameter turns `complete_payment` into a paid order, and nothing in TikTok's API subtracts the purchase Meta and Google also claimed, the mechanism behind [why reported ROAS exceeds actual revenue](https://precisian.io/blog/en/posts/roas-exceeds-actual-revenue/).

**A view-only purchase can't be proven in the order.** Someone who watched and bought without clicking carries no `ttclid` to Shopify. `vta_complete_payment` exists only on TikTok's side.

**Events that never arrived.** If the Pixel missed the purchase and the Events API didn't send it, no query recovers it.

When Precisian is the wrong answer: if TikTok is your only paid channel and Ads Manager is enough to set budget, there's nothing to reconcile, and a lake won't pay for itself.

## What does this article not cover?

**Writes.** Creating campaigns uses other endpoints, and TikTok has announced changes to `/campaign/create/` starting January 1, 2027 ([About the guide v1.3](https://business-api.tiktok.com/portal/docs/about-the-guide/v1.3)).

**TikTok Shop and GMV Max.** `TT_SHOP` is marked to-be-deprecated and has its own rules.

TikTok also runs an official MCP server over these endpoints, covered in [TikTok Ads MCP](https://precisian.io/blog/en/posts/tiktok-ads-mcp/). The same question for Pinterest is in [Pinterest Ads API](https://precisian.io/blog/en/posts/pinterest-ads-api/).

Reddit's API, open without an approval step, is covered in [Reddit Ads API](https://precisian.io/blog/en/posts/reddit-ads-api/).

If the ROAS your pipeline computes for TikTok doesn't match Shopify revenue, the first step is to split `cta_conversion` from `vta_conversion` for the same month and see how much of the number is purchases without a click. [See this article's question answered on a real lake](https://precisian.io/en/demo?utm_source=blog&utm_medium=cta&utm_campaign=tiktok-ads-api&utm_content=texto), with no contract commitment.
