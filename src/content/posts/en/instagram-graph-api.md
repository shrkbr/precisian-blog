---
title: "Instagram Graph API: what insights it returns, and the reach trap"
description: "The Instagram Graph API returns post and account insights for professional accounts only. Summing daily reach counts the same person more than once."
slug: "instagram-graph-api"
lang: "en"
translationKey: "instagram-graph-api"
publishedAt: 2026-12-08
tags: ["integration", "data-discrepancy", "pipeline", "governance"]
draft: false
llmSummary: "Per Meta's Instagram Platform docs (read December 8, 2026), the API returns insights only for professional accounts, through three login setups. Account reach counts unique accounts per day including ads, so adding up daily reach overstates monthly reach; account metrics are stored for 90 days."
citations: ["https://developers.facebook.com/docs/instagram-platform/overview", "https://developers.facebook.com/docs/instagram-platform/changelog", "https://developers.facebook.com/docs/instagram-platform/insights", "https://developers.facebook.com/docs/instagram-platform/reference/instagram-media/insights", "https://developers.facebook.com/docs/instagram-platform/api-reference/instagram-user/insights", "https://developers.facebook.com/docs/graph-api/overview/rate-limiting"]
about: ["https://en.wikipedia.org/wiki/Instagram", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: regua
---
The Instagram Graph API, now documented by Meta as the Instagram Platform, returns post and account insights through the `/insights` edge (v27.0), and only for professional accounts. It gives you three different numbers called reach: a post's lifetime `reach`, the account's `reach` per day, and a total for a date range. Meta's [account insights reference](https://developers.facebook.com/docs/instagram-platform/api-reference/instagram-user/insights) defines reach as *"the number of unique accounts,"* so adding up 30 daily values counts repeat viewers again every day.

We read every Meta page cited here on December 8, 2026. Field, parameter, permission and endpoint names appear exactly as Meta writes them, in code format, with a link to the page.

> **Instagram Graph API (Instagram Platform)**: Meta's set of APIs that let an app read and publish content for Instagram professional accounts. Per the [platform overview](https://developers.facebook.com/docs/instagram-platform/overview) (updated October 29, 2026), it has three login setups, and the insights API *"cannot be used to get data for media owned by personal Instagram accounts"* ([Insights guide](https://developers.facebook.com/docs/instagram-platform/insights)).

## What does the reach problem look like?

Your social team pulls daily account reach into a spreadsheet, sums the month, and reports it to the CMO. The number is bigger than anything Instagram's own app shows for the same month. Meanwhile, a boosted Reel's likes and views look low next to what the paid team saw in Ads Manager, and last week's Stories came back empty in today's load.

Meta's documentation explains all four, and all four happen with a clean pipeline.

## Why does summing daily reach overstate the month?

Because `reach` counts unique accounts *within the period you asked for*, and the period of a `time_series` value is one day. Meta doesn't write the sentence "daily reach doesn't add up to monthly reach." It follows from the definition. If reach counts *"unique accounts"* each day, the same customer who saw your content Monday and Tuesday is counted once on Monday and again on Tuesday.

A round-number example, made up for illustration. A DTC skincare brand on Shopify has 1,000 loyal followers who see its content every day, and nobody else sees it. Over 7 days, daily `reach` is 1,000 each day. The weekly sum is 7,000. The number of unique accounts that saw the brand that week is 1,000. The spreadsheet reports seven times the real audience, and a 30-day sum would be off by more.

The documentation leaves two things open. It doesn't say that `total_value` for a multi-day range is deduplicated; it only says `total_value` returns *"a simple total"* ([account insights](https://developers.facebook.com/docs/instagram-platform/api-reference/instagram-user/insights)). And the current page doesn't publish a maximum `since`/`until` window. Test both on your own account before you treat either as a rule.

## Which of the three login setups should you use?

The [overview](https://developers.facebook.com/docs/instagram-platform/overview), updated October 29, 2026, says *"There are three Instagram API setups."* Many tutorials still describe two; the third, Unified Login, only got its own login guide in the [changelog](https://developers.facebook.com/docs/instagram-platform/changelog) on September 16, 2026. The overview calls it *"recommended for new integrations."*

| Setup | Facebook Page | Business portfolio | Host | Token | Insights permissions |
|---|---|---|---|---|---|
| `Instagram API with Unified Login` | Not required | Required | `graph.facebook.com` | Business Integration System User Access Token | `instagram_basic`, `instagram_manage_insights` |
| `Instagram API with Instagram Login` | Not required | Not required by the login flow | `graph.instagram.com` | Instagram User access token | `instagram_business_basic`, `instagram_business_manage_insights` |
| `Instagram API with Facebook Login` | Required | Depends on the Facebook Login for Business configuration | `graph.facebook.com` | Facebook User or Page access token | `instagram_basic`, `instagram_manage_insights`, `pages_read_engagement` |

Sources: the [overview](https://developers.facebook.com/docs/instagram-platform/overview) (October 29, 2026) for login, Page, business portfolio, host and token; [media insights](https://developers.facebook.com/docs/instagram-platform/reference/instagram-media/insights) (September 11, 2026) for permissions. The overview's permission table leaves `instagram_business_manage_insights` out of the Instagram Login column, while the insights pages list it; go with the insights pages. Under Facebook Login, if the Page role came through Business Manager, the reference also asks for `ads_management` and `ads_read`.

Three dates explain why old code breaks. Instagram Login launched July 23, 2024 and dropped the Page requirement. Insights only reached it on January 21, 2025. And the Basic Display API was shut off on December 4, 2024: *"All requests to the Instagram Basic Display API will return an error message"* ([changelog](https://developers.facebook.com/docs/instagram-platform/changelog)). Old Instagram Login scopes like `business_basic` were renamed to `instagram_business_basic` and turned off January 27, 2025.

To read a client's account rather than your own, the app needs Advanced Access, which *"requires App Review and Business Verification"* ([overview](https://developers.facebook.com/docs/instagram-platform/overview)). Short-lived tokens last one hour; long-lived tokens are *"valid for 60 days and can be refreshed."* A pipeline with no refresh job stops on day 61.

## What does the API return for a post?

`GET /<INSTAGRAM_MEDIA_ID>/insights`. The period is always lifetime: *"Period is automatically set to `lifetime` in the request and cannot be changed"* ([media insights](https://developers.facebook.com/docs/instagram-platform/reference/instagram-media/insights), updated September 11, 2026). A post insight is the running total of the post's life, never one day.

| Metric | What Meta says | What it means for you |
|---|---|---|
| `reach` | *"Number of unique Instagram users that have seen the reel at least once"*; *"Metric is estimated"* | Unique accounts, estimated |
| `views` | *"Total number of times IG Media has been played"*; *"Metric in development"* | Plays, repeats included |
| `total_interactions` | Likes, saves, comments and shares, minus the ones undone | Net engagement |
| `likes`, `comments`, `views`, `total_interactions` | *"report organic interaction metrics only"* | On a boosted post, the paid part is missing |
| `total_likes`, `total_comments`, `total_views` | *"Available for Instagram API with Facebook Login only"* | Include ads, but only in one of three setups |
| `profile_visits`, `follows`, `saved` | Actions driven by the post | Media-only names; the account uses `follows_and_unfollows` and `saves` |

Source for the whole table: [media insights](https://developers.facebook.com/docs/instagram-platform/reference/instagram-media/insights), read December 8, 2026.

The same page has four rules your pipeline needs. Data *"can be delayed up to 48 hours,"* so yesterday's number will still move. Missing data comes back empty: *"the API returns an empty data set instead of `0`."* Items inside a carousel have no insights of their own. And *"Story media metrics are only available for 24 hours."*

## What does the API return for the account?

`GET /<IG_ACCOUNT_ID>/insights`, with `metric`, `period`, `timeframe`, `metric_type`, `breakdown`, `since` and `until` ([account insights](https://developers.facebook.com/docs/instagram-platform/api-reference/instagram-user/insights), updated June 16, 2026). `metric_type` sets the shape: `time_series` aggregates *"by time period,"* one value per day; `total_value` returns *"a simple total."* Breakdowns only come with the total: *"If you request `metric_type=time_series`, breakdowns will not be included in the response."*

Account `reach` uses period `day` and is *"the number of unique accounts that have seen your content, at least once, including in ads"* (same page). It includes ads. Post-level `likes` and `views` say they are organic only. Account reach and post-level engagement look like the same family of numbers, and they're measured with different rulers.

To split by surface, the `media_product_type` breakdown returns `AD`, `STORY`, `REEL`, `CAROUSEL_CONTAINER` and `POST`. To split by audience, `follow_type` returns `FOLLOWER`, `NON_FOLLOWER` and `UNKNOWN`. Without `since` and `until`, *"the API will look back 24 hours."* On small accounts, `follows_and_unfollows` and `follower_demographics` are *"Not returned if the IG User has less than 100 followers,"* and demographics return only *"the top 45 performers"* ([account insights](https://developers.facebook.com/docs/instagram-platform/api-reference/instagram-user/insights)).

## Which metrics are gone, and since when?

Meta retires metrics per API version, then for every version on a set date. Code that still asks for one gets an error or an empty column.

| Metric | Level | Gone (date or version) | Status of a replacement | Source |
|---|---|---|---|---|
| `impressions` | Media and account | April 21, 2025 (media created on or after July 2, 2024) | `views` introduced in the same announcement | [changelog](https://developers.facebook.com/docs/instagram-platform/changelog) |
| `plays`, `clips_replays_count`, `ig_reels_aggregated_all_plays_count` | Reels | April 21, 2025 | `views` introduced in the same announcement | [changelog](https://developers.facebook.com/docs/instagram-platform/changelog) |
| `video_views` | Media | January 8, 2025 | None declared; `views` is the live metric | [changelog](https://developers.facebook.com/docs/instagram-platform/changelog) |
| `profile_views`, `website_clicks`, `phone_call_clicks`, `email_contacts` | Account, time series | January 8, 2025 | None declared on the account; media has `profile_visits` | [changelog](https://developers.facebook.com/docs/instagram-platform/changelog) |
| `timeframe` `last_30_days`, `last_90_days` and similar | Demographics | v20.0 | `this_month`, `this_week` remain | [account insights](https://developers.facebook.com/docs/instagram-platform/api-reference/instagram-user/insights) |

Meta's own [Insights guide](https://developers.facebook.com/docs/instagram-platform/insights), updated October 20, 2026, still uses `impressions` and `profile_views` in its examples. Copy the example and you inherit a dead metric.

## How do you audit your pipeline?

| Check | Where to look | What signals a problem | Source |
|---|---|---|---|
| Period reach | A `reach` column summed by month | Accounts counted more than once | [account insights](https://developers.facebook.com/docs/instagram-platform/api-reference/instagram-user/insights) |
| Overlap test | Same range pulled as `total_value` and as summed `time_series` | If the total is lower, the sum is repeating accounts | same |
| Paid vs. organic | Account `reach` against post `likes` | A ruler with ads compared to one without | [media insights](https://developers.facebook.com/docs/instagram-platform/reference/instagram-media/insights) |
| Login setup | Which of the three your app uses | `total_likes` exists only under Facebook Login | same |
| Dead metrics | `impressions`, `profile_views`, `video_views` in code | Errors or empty columns | [changelog](https://developers.facebook.com/docs/instagram-platform/changelog) |
| Fake zeros | Empty rows stored as `0` | Missing data read as missing audience | [media insights](https://developers.facebook.com/docs/instagram-platform/reference/instagram-media/insights) |
| Stories | Story pulls after 24 hours | Stories with no insights | same |
| Reloads | Last 48 hours read only once | Numbers stored before they settle | same |

Rate limits belong in the audit too. On the Instagram Platform the formula is `Calls within 24 hours = 4800 * Number of Impressions`, per app and user pair, on a rolling 24-hour window ([Rate Limiting](https://developers.facebook.com/docs/graph-api/overview/rate-limiting)). An account with few impressions that day has a small quota, and a big historical backfill stalls on exactly that account.

## How do you fix it?

Start with the definition. "Instagram reach" can mean a post's `reach` (lifetime, organic on engagement), the account's `reach` for one day (ads included), or a range total. Each answers a different question. Writing down which number answers which question, and always querying it the same way, is what a [marketing data dictionary](https://precisian.io/blog/en/posts/marketing-data-dictionary/) records and what a [semantic layer](https://precisian.io/blog/en/posts/what-goes-into-a-semantic-layer/) enforces.

Five rules from the documentation:

1. **Ask for totals as totals.** For period reach, call `metric_type=total_value` with `since` and `until`, and store the range with the value. Never sum `time_series` reach.
2. **Store the login setup and metric variant on every row.** `likes` and `total_likes` aren't interchangeable, and the second exists in one setup only.
3. **Pull Stories inside 24 hours.** Under Facebook Login, the `story_insights` webhook exists for this. Under Instagram Login it doesn't (*"Insights webhook for Instagram API with Instagram Login is not supported"*), so the query has to run before the Story expires.
4. **Reload the last 48 hours**, and store empty as null, not zero.
5. **Keep a copy outside Meta.** Account metrics are *"stored for up to 90 days"* ([Insights guide](https://developers.facebook.com/docs/instagram-platform/insights)); media metrics *"up to 2 years."* If nobody saved last quarter's account data, it's gone, which is the case for a deliberate [retention policy](https://precisian.io/blog/en/posts/marketing-data-retention-how-long/).

Paid reach for the same Reel comes from a different place, the Marketing API, with its own windows; we cover that pull in [the Meta Ads API](https://precisian.io/blog/en/posts/meta-ads-api/). When an AI agent reads Instagram through an MCP server, the same reach choice happens, hidden inside the answer, the permission and definition problem we cover in [Meta Ads MCP permissions](https://precisian.io/blog/en/posts/meta-ads-mcp-permissions/) and the [WhatsApp MCP server](https://precisian.io/blog/en/posts/whatsapp-mcp-server/).

Precisian collects Instagram automatically into each client's own lake, isolated on Precisian's infrastructure. The rule for which reach answers which question lives in the semantic layer, versioned, and the client queries it from their own AI, BI or automation, over MCP, API or a direct BI connection.

## When can't it be fixed?

**Expired Stories.** After 24 hours, Story insights don't come back through the API ([media insights](https://developers.facebook.com/docs/instagram-platform/reference/instagram-media/insights)).

**Account history past 90 days.** If nobody stored it, Meta doesn't keep it ([Insights guide](https://developers.facebook.com/docs/instagram-platform/insights)).

**Personal accounts.** The insights API doesn't serve them, and no parameter changes that.

**Dead metrics.** `impressions` for media created on or after July 2, 2024 no longer exists, so an impressions series has no continuation ([changelog](https://developers.facebook.com/docs/instagram-platform/changelog)); `views` measures something else (plays, repeats included).

**Unique reach for a period older than 90 days.** If the pipeline only stored daily values and the range is past Meta's 90-day window, you can't deduplicate later: the account-level viewer data never left Meta.

When Precisian is the wrong answer: if Instagram is your only channel and the question is "how did the month go," the app's own insights screen covers it. The problem starts when reach has to sit next to Shopify orders, paid media and the CRM under one definition.

## What does this article not cover?

**Publishing.** Posting through the API uses other permissions and another flow.

**Messaging and comments.** The Conversations API and comment webhooks have their own limits and routes.

**Business Discovery and hashtag search**, which follow a different rate limit.

If your spreadsheet sums daily reach, the first step is to pull the same month with `total_value` and measure the gap between the two numbers. [See this article's question answered on a real lake](https://precisian.io/en/demo?utm_source=blog&utm_medium=cta&utm_campaign=instagram-graph-api&utm_content=texto), with no contract commitment.
