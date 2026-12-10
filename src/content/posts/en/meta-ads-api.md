---
title: "Meta Ads API: what the Marketing API and Insights return, and their limits"
description: "The Meta Ads API returns spend and conversions through the /insights edge. Skip use_unified_attribution_setting and it may not match Ads Manager."
slug: "meta-ads-api"
lang: "en"
translationKey: "meta-ads-api"
publishedAt: 2026-11-29
tags: ["integration", "attribution", "data-discrepancy", "roas", "pipeline", "ecommerce"]
draft: false
llmSummary: "Per Meta's Ads Insights API reference (read November 29, 2026), the default action_attribution_windows value is documented as 7d_click+1d_view for GET and 7d_view+1d_click for POST, and the reference says use_unified_attribution_setting=true reproduces Ads Manager behavior."
citations: ["https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights", "https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights", "https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights/best-practices", "https://developers.facebook.com/documentation/ads-commerce/marketing-api/overview/rate-limiting", "https://developers.facebook.com/documentation/ads-commerce/marketing-api/get-started/authorization", "https://developers.facebook.com/documentation/ads-commerce/marketing-api/marketing-api-changelog", "https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/", "https://developers.facebook.com/docs/marketing-api/reference/ads-action-stats/", "https://www.facebook.com/business/help/460276478298895", "https://developers.facebook.com/docs/business-management-apis/system-users/install-apps-and-generate-tokens", "https://developers.facebook.com/docs/facebook-login/guides/access-tokens/get-long-lived"]
about: ["https://en.wikipedia.org/wiki/Meta_Platforms", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: regua
---
The Meta Ads API is Meta's Marketing API, and campaign reporting comes from its Ads Insights API: the `/insights` edge, available on the ad account (`act_<ID>`), campaign, ad set and ad. It returns spend (`spend`), impressions, and the conversions Meta credits to its own ads (`actions`, `action_values`, `purchase_roas`), counted under whatever window you pass in `action_attribution_windows`. To reproduce the Ads Manager number, the reference tells you to send `use_unified_attribution_setting=true` ([Ad Account Insights](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights), read November 29, 2026).

I read every Meta page cited here on November 29, 2026. Field, parameter and endpoint names appear exactly as Meta writes them, in code format, with a link to the page.

> **Ads Insights API**: the part of the Marketing API that, in Meta's words, *"provides performance data and statistics for Meta ads"* and returns *"nearly any metric available in Meta Ads Manager."* To call it you need an app and the `ads_read` permission ([Insights API](https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights), updated April 27, 2026).

## What does the problem look like?

Your Meta pull into the warehouse shows one purchase count, Ads Manager shows another, and Shopify shows a third that is lower than both. Nobody touched the account.

Or yesterday's number changed today. Last week, already closed out in Monday's report, now has more conversions than it did when you loaded it. And reach history from two years ago came back empty on the last backfill.

All three have a cause written down in Meta's own documentation, and none of them is an integration bug.

## What does the /insights edge return?

A call with no parameters returns basic metrics for the object, *"typically from the past 30 days"* ([Insights API](https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights)). Everything else is requested in three parts: parameters (time range, window, level), fields (the metrics) and `breakdowns`.

The fields that matter for cost and conversions, with the wording from the [Ad Account Insights reference](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights):

| Field | What Meta says | What it means for you |
|---|---|---|
| `spend` | *"The estimated total amount of money you've spent,"* and *"This metric is estimated"* | API spend is an estimate by definition |
| `impressions` | Times your ads were on screen | Delivery metric, no attribution |
| `actions` | Actions *"attributed to your ads,"* as a list of `AdsActionStats` | Conversions counted under Meta's rules |
| `action_values` | *"The total value of all conversions attributed to your ads"* | Attributed revenue, not booked revenue |
| `purchase_roas` | Purchase ROAS *"attributed to your ads,"* from your connected business tools | Attributed revenue over estimated spend |
| `account_currency` | The ad account's currency | USD, for an account billed in dollars |

Four parameters change results without telling you. `level` takes `ad`, `adset`, `campaign` or `account`. `date_preset` defaults to `last_30d` and is ignored when `time_range` is set. `time_increment` takes 1 to 90 days, `monthly`, or `all_days`, the default. And `action_breakdowns` defaults to `["action_type"]` and requires the `actions` field alongside it ([Ad Account Insights](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights)).

## Which attribution window does the API use?

It depends on how you ask, and the docs disagree with themselves. On the same reference page, the GET description says *"the `default` option means `["7d_click","1d_view"]`,"* while the POST description, which creates an async report, says *"the `default` option means `["7d_view","1d_click"]`"* ([Ad Account Insights](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights), read November 29, 2026). The second version names a window Meta has already retired.

On January 12, 2026, the API stopped returning `7d_view` and `28d_view` in `action_attribution_windows`. What remains is 1-day, 7-day and 28-day click, 1-day engaged view (`1d_ev`) and 1-day view ([Meta for Developers](https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/), announced October 16, 2025). The reference enum, as read on November 29, 2026, still lists both removed values.

Ads Manager plays by different rules. Attribution settings are chosen per ad set, and for website conversions the Help Center lists 1-day or 7-day click-through, 1-day view-through and 1-day engage-through ([Meta Business Help Center](https://www.facebook.com/business/help/460276478298895), read November 29, 2026). That's why the POST section of the reference adds this note on `use_unified_attribution_setting`: *"Please set this to true to get the same behavior as in the Ads Manager."*

The date moves the number too. With `action_report_time=impression`, someone who saw the ad on January 1 and bought on January 2 shows up on the 1st; with `conversion`, on the 2nd. The parameter also accepts `mixed` and `lifetime` ([Ad Account Insights](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights)).

Inside each action, the [AdsActionStats reference](https://developers.facebook.com/docs/marketing-api/reference/ads-action-stats/) splits the value by window (`1d_click`, `7d_click`, `1d_view`, `1d_ev`) and defines `value` as *"Metric value of default attribution window."* If you only store `value`, you store a number without the rule that produced it.

## Which purchase action type should you count?

The `action_type` list has at least three purchases: `offsite_conversion.fb_pixel_purchase` (from the Pixel), `onsite_conversion.purchase` (on-Facebook purchases) and `omni_purchase`. The reference files `omni_purchase` under *"Grouped Action Types"* ([AdsActionStats](https://developers.facebook.com/docs/marketing-api/reference/ads-action-stats/)). Going by that label, adding the grouped type to the types it groups counts one purchase twice. The page doesn't say which types roll up into each group, so pick one and write down which.

The same logic applies to anything that isn't checkout. Messaging campaigns report `onsite_conversion.messaging_conversation_started_7d`, which Meta calls *"Messaging Conversations Started"* (same page). A started conversation is not an order; a sale closed by phone or chat only reaches Meta if you send the event, which is what [the Conversions API recovers, and what it doesn't fix](https://precisian.io/blog/en/posts/meta-conversions-api-limits/).

## How do you get access to the Meta Ads API?

You need a business app, the `ads_read` permission for reporting (or `ads_management` to read and manage ads), and a level of the Marketing API Access Tier ([Authorization](https://developers.facebook.com/documentation/ads-commerce/marketing-api/get-started/authorization), read November 29, 2026). In 2026 Meta renamed the feature formerly called "Ads Management Standard Access" to Marketing API Access Tier, and its levels from *"Standard Access"* to **Limited access** and from *"Advanced Access"* to **Full access** ([Marketing API changelog](https://developers.facebook.com/documentation/ads-commerce/marketing-api/marketing-api-changelog)).

Two ladders with similar names sit on top of each other. The **Access Tier** (Limited or Full) sets your rate limits. The [Rate Limiting](https://developers.facebook.com/documentation/ads-commerce/marketing-api/overview/rate-limiting) page calls Limited access the "development tier" (the "Dev tier" in its quota formula) and Full access the "standard tier," and the throttle header reports them as `development_access` and `standard_access`. Separately, each **permission**, such as `ads_read`, has a platform-wide access level, standard or advanced, which the Authorization page says *"is not related to the Marketing API Access Tier."*

| | Limited access (default) | Full access (after App Review) |
|---|---|---|
| How you get it | Granted automatically when you add the Marketing API to your app | Requested in the App Dashboard, subject to the thresholds below |
| Rate limits | *"Heavily rate-limited per ad account. For development only"* | *"Lightly rate limited per ad account"* |
| System users | 1 system user and 1 admin system user | 10 system users and 1 admin system user |
| Source | [Authorization](https://developers.facebook.com/documentation/ads-commerce/marketing-api/get-started/authorization) | [Authorization](https://developers.facebook.com/documentation/ads-commerce/marketing-api/get-started/authorization) |

To reach Full access, the app needs at least 500 successful Marketing API calls in the last 15 days and an error rate under 15% across the last 500 ([Authorization](https://developers.facebook.com/documentation/ads-commerce/marketing-api/get-started/authorization)). The threshold used to be 1,500 calls ([Marketing API changelog](https://developers.facebook.com/documentation/ads-commerce/marketing-api/marketing-api-changelog)). If your app only manages your own account, *"standard access to the `ads_read` and `ads_management` permissions are sufficient"*; for someone else's account, such as an agency client's, you need advanced access to those permissions, granted through App Review. Business Verification applies *"if your app will access sensitive data,"* per the same page.

Tokens expire. A long-lived user token *"generally lasts about 60 days"* ([Get Long-Lived Tokens](https://developers.facebook.com/docs/facebook-login/guides/access-tokens/get-long-lived)). A system user token, which represents a server, can be generated with `set_token_expires_in_60_days=true` and stays valid for 60 days from creation or refresh; Meta calls expiring tokens *"a security best practice"* ([System Users](https://developers.facebook.com/docs/business-management-apis/system-users/install-apps-and-generate-tokens)). A pipeline on a 60-day token with no refresh job stops on day 61.

## What are the Insights API limits?

The call quota is per ad account, per hour. The `ads_insights` formula is *"(190000 if your app is in the Ads API Full access or 600 if your app is in the Dev tier) + 400 * Number of Active ads - 0.001 * User Errors"* ([Rate Limiting](https://developers.facebook.com/documentation/ads-commerce/marketing-api/overview/rate-limiting), read November 29, 2026). In a round-number example, an account with 50 active ads gets 600 + 20,000 = 20,600 on the Dev tier (Limited access) and 190,000 + 20,000 = 210,000 on Full access.

The `X-FB-Ads-Insights-Throttle` header returns `app_id_util_pct`, `acc_id_util_pct` and `ads_api_access_tier` on every response ([Limits and Best Practices](https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights/best-practices), updated May 5, 2026). The errors that signal a limit:

| Code | Meta's message | What to do | Source |
|---|---|---|---|
| `4` (subcode `1504022` or `1504039`) | *"There have been too many calls from this app"* | Scale back calls across the app | [Rate Limiting](https://developers.facebook.com/documentation/ads-commerce/marketing-api/overview/rate-limiting) |
| `17` (subcode `2446079`) | *"User request limit reached"* | Space out calls on the account | [Rate Limiting](https://developers.facebook.com/documentation/ads-commerce/marketing-api/overview/rate-limiting) |
| `80000` | *"There have been too many calls from this ad-account"* | Cut calls to the account, whose quota is hourly | [Rate Limiting](https://developers.facebook.com/documentation/ads-commerce/marketing-api/overview/rate-limiting) |
| `100` (subcode `1487534`) | Data-per-call limit | Shorten the range or request fewer fields | [Limits and Best Practices](https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights/best-practices) |

History has a ceiling. The start date can't be more than 37 months back (error `3018`, [Ad Account Insights](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights)). Since January 12, 2026, unique-count fields such as `unique_actions` and hourly breakdowns are capped at 13 months, and `frequency_value` at 6 months ([Meta for Developers](https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/)). Since June 10, 2025, `reach` with `breakdowns` and a start date more than 13 months old is dropped from synchronous responses ([Limits and Best Practices](https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights/best-practices)).

And versions age out. v27.0 shipped on November 4, 2026; v24.0 was available until November 10, 2026, and v25.0 runs until February 23, 2027 ([Marketing API changelog](https://developers.facebook.com/documentation/ads-commerce/marketing-api/marketing-api-changelog)). A call on a deprecated version returns error `2635` ([Ad Account Insights](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights)).

## When do Meta's numbers stop changing?

After 28 days. Meta writes that *"Insights refresh every 15 minutes and do not change after 28 days of being reported,"* and that metrics *"may continue to update for a couple of days after an ad has completed"* ([Limits and Best Practices](https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights/best-practices)). With `action_report_time=impression`, a purchase made days later lands on the day the ad was seen. That's why a closed week moves.

The time zone is the account's: *"We report ad insights data in the ad account's timezone"* (same page). An ad account set to Pacific time and a Shopify store set to Eastern split the day three hours apart: an order placed at 1:30 a.m. Eastern on the 2nd is still 10:30 p.m. on the 1st in the Pacific-time ad account, so it lands on different dates in each system.

## How do you diagnose your extraction?

Run these checks on a month that has passed Meta's settling period ([Limits and Best Practices](https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights/best-practices)), meaning it closed more than 28 days ago:

| Check | Where to look | What a mismatch means | Source |
|---|---|---|---|
| Explicit window | `action_attribution_windows` missing from the call | Numbers under `default`, which the docs describe two ways | [Ad Account Insights](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights) |
| Ads Manager parity | `use_unified_attribution_setting` missing | API and Ads Manager counting under different rules | [Ad Account Insights](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights) |
| Retired window | `7d_view` or `28d_view` in your code | Empty column since January 12, 2026 | [Meta for Developers](https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/) |
| Purchase type | `omni_purchase` added to `offsite_conversion.fb_pixel_purchase` | Risk of counting the same purchase twice (`omni_purchase` is a grouped type) | [AdsActionStats](https://developers.facebook.com/docs/marketing-api/reference/ads-action-stats/) |
| Conversion date | `action_report_time` not stored | Sale date differs from Shopify | [Ad Account Insights](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights) |
| Reload | last 28 days pulled only once | Week stored before it settled | [Limits and Best Practices](https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights/best-practices) |
| Version | version in the request URL | `2635`, or a field change you didn't notice | [changelog](https://developers.facebook.com/documentation/ads-commerce/marketing-api/marketing-api-changelog) |

## How do you fix it?

Start with the definition. "Meta purchases" can mean `offsite_conversion.fb_pixel_purchase` under `7d_click`, `omni_purchase` under the ad set's unified setting, or a paid Shopify order that arrived from a Meta link. Those are three numbers, each right for a different question. Writing down which number answers which question, and querying it the same way every time, is what a semantic layer does. When an AI agent reads Meta through the [official MCP server](https://precisian.io/blog/en/posts/meta-ads-mcp-permissions/), it makes the same window choice, just out of sight.

On extraction, four rules taken from Meta's own pages:

1. **Ask for the window in writing.** Send `action_attribution_windows` with the values you want, and store the window and `action_report_time` on every row.
2. **Reload the last 28 days.** Data only settles after that, so the daily job rewrites the whole window, not just yesterday.
3. **Go async for volume.** A POST to `/insights` creates an `AdReportRun`; the `report_run_id` *"expires after 30 days"* and the job can take *"up to an hour"* ([Limits and Best Practices](https://developers.facebook.com/documentation/ads-commerce/marketing-api/insights/best-practices)). Read the throttle header and back off before 100%.
4. **Keep everything.** Past 37 months the API won't return the period, and broken-down reach goes earlier. Older history exists only if you saved it, the argument I made in [ETL vs ELT](https://precisian.io/blog/en/posts/etl-vs-elt/).

Precisian collects Google Ads, Meta and LinkedIn automatically into each client's lake, isolated on Precisian's infrastructure; which window answers which question lives in the semantic layer, versioned. The same discipline applies to Google, as I lay out in [the Google Ads API](https://precisian.io/blog/en/posts/google-ads-api/).

## When can't it be fixed?

**The conversion belongs to Meta.** By the reference's own definition, `actions` and `action_values` are what was *"attributed to your ads."* No parameter turns that into a booked order, and no platform subtracts what a competitor already counted, the mechanism behind [why reported ROAS exceeds actual revenue](https://precisian.io/blog/en/posts/roas-exceeds-actual-revenue/).

**Long view-through windows are gone.** Since January 12, 2026 there is no `7d_view` or `28d_view`. A historical series built on them has no continuation.

**Old history doesn't come back.** Periods past 37 months ([Ad Account Insights](https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-account/insights)), unique counts past 13 and frequency past 6 ([Meta for Developers](https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/)) are out of the API.

**Signal Meta never received.** The API can only attribute events that arrived. If the Pixel misses the purchase and there's no Conversions API, no query recovers it, the same limit I describe in [Meta Andromeda and signal quality](https://precisian.io/blog/en/posts/meta-andromeda-signal-quality/).

When Precisian is the wrong answer: if you only advertise on Meta, read Ads Manager and never reconcile against orders, a data platform is a cost with no problem attached. The problem starts when Meta has to agree with Google, Shopify and finance.

## What does this article not cover?

**Writes.** Creating and editing campaigns uses `ads_management` and a different set of endpoints.

**Sending events.** The Conversions API is the inbound path and has its own deduplication rules.

Organic reach and engagement come from a different API with its own reach trap: [Instagram Graph API](https://precisian.io/blog/en/posts/instagram-graph-api/). The same question for TikTok is in [TikTok Ads API](https://precisian.io/blog/en/posts/tiktok-ads-api/).

Pinterest's v5 API, with its own attribution windows and reporting time zone, is in [Pinterest Ads API](https://precisian.io/blog/en/posts/pinterest-ads-api/).

If your Meta pull doesn't match Ads Manager, the first step is to run the same query twice, with and without `use_unified_attribution_setting=true`, and measure the gap. [See this article's question answered on a real lake](https://precisian.io/en/demo?utm_source=blog&utm_medium=cta&utm_campaign=meta-ads-api&utm_content=texto), with no contract commitment.
