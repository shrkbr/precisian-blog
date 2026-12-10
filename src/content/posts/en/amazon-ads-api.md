---
title: "Amazon Ads API: what it returns on spend and attributed sales, and how to get access"
description: "The Amazon Ads API returns spend and sales attributed to an ad click, not booked orders. Its v3 reports stop delivering data on June 30, 2027."
slug: "amazon-ads-api"
lang: "en"
translationKey: "amazon-ads-api"
publishedAt: 2026-12-08
tags: ["integration", "marketplace", "attribution", "data-discrepancy", "pipeline", "ecommerce"]
draft: false
llmSummary: "Per Amazon Ads documentation read December 8, 2026, v3 reporting in the Amazon Ads API stops delivering data on June 30, 2027, replaced by Reporting API v1 (generally available since September 30, 2026). Attributed sales such as sales7d are booked on the ad interaction date, not as SP-API orders."
citations: ["https://advertising.amazon.com/API/docs/en-us/guides/onboarding/overview", "https://developer-docs.amazon.com/sp-api/docs/what-is-the-selling-partner-api", "https://advertising.amazon.com/API/docs/en-us/reference/api-overview", "https://advertising.amazon.com/API/docs/en-us/guides/reporting/v3/get-started", "https://advertising.amazon.com/API/docs/en-us/guides/reporting/v3/report-types/campaign", "https://advertising.amazon.com/API/docs/en-us/guides/reporting/v3/columns", "https://advertising.amazon.com/API/docs/en-us/guides/reporting/v3/faq", "https://advertising.amazon.com/API/docs/en-us/release-notes/deprecations", "https://advertising.amazon.com/API/docs/en-us/release-notes/ads-api-v1", "https://advertising.amazon.com/API/docs/en-us/guides/reporting/ads-v1/overview", "https://advertising.amazon.com/API/docs/en-us/guides/reporting/ads-v1/dates", "https://advertising.amazon.com/API/docs/en-us/guides/reporting/overview", "https://advertising.amazon.com/help/GX7KDKHMWQYMJ385", "https://advertising.amazon.com/API/docs/en-us/guides/account-management/authorization/profiles", "https://advertising.amazon.com/API/docs/en-us/guides/onboarding/apply-for-access", "https://advertising.amazon.com/API/docs/en-us/guides/get-started/retrieve-access-token", "https://advertising.amazon.com/API/docs/en-us/reference/concepts/rate-limiting", "https://advertising.amazon.com/API/docs/en-us/mcp/mcp-overview", "https://advertising.amazon.com/library/news/amazon-ads-mcp-server-open-beta", "https://developer-docs.amazon.com/sp-api/docs/sp-api-registration-overview"]
about: ["https://en.wikipedia.org/wiki/Amazon_Advertising", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: regua
---
The Amazon Ads API tells you what your ads claim, not what your store booked: spend (`cost`) and sales attributed to an ad click (`sales7d`, `purchases7d`), recorded on the date of the click. Orders, payments and payouts live in a different API, the SP-API. And the v3 reporting flow that most tutorials still teach stops delivering data on June 30, 2027 ([Amazon Ads deprecations](https://advertising.amazon.com/API/docs/en-us/release-notes/deprecations), read December 8, 2026); its replacement, Reporting API v1, has been generally available since September 30, 2026 ([v1 release notes](https://advertising.amazon.com/API/docs/en-us/release-notes/ads-api-v1)).

We read every Amazon page cited here on December 8, 2026. Field, endpoint and header names appear exactly as Amazon writes them, in code format, with a link to the page.

> **Amazon Ads API**: in Amazon's words, the API that *"enables you to manage the advertising resources associated with an Amazon advertiser using a REST API"* ([onboarding overview](https://advertising.amazon.com/API/docs/en-us/guides/onboarding/overview)). It covers Sponsored Products, Sponsored Brands, Sponsored Display, Sponsored TV, Amazon DSP and Amazon Marketing Cloud.

## What does the problem look like?

Your Sponsored Products report says the campaigns drove one number in sales. Seller Central says another for the same month. Add the Amazon ad revenue to what Google and Meta claim for your Shopify store, and the total is larger than what landed in the bank.

Then last month changes. The month you closed in the board deck has more attributed sales today than when you pulled it.

Your integration isn't broken. Amazon's own docs explain each of these.

## How is the Amazon Ads API different from the SP-API?

They are two APIs, with two sign-ups and two definitions of a sale. The Ads API covers advertising. The SP-API, per Amazon, *"helps sellers and vendors access their data on orders, shipments, payments, inventory, and other business information"* ([What is the Selling Partner API](https://developer-docs.amazon.com/sp-api/docs/what-is-the-selling-partner-api), read December 8, 2026).

| | Amazon Ads API | Selling Partner API (SP-API) |
|---|---|---|
| Question it answers | What the ad cost and what sales it claims | What the store sold, collected and shipped |
| Unit of sale | Sale attributed to a click or view | Order |
| Date of the sale | Date of the ad interaction | Order date |
| Cart discounts and tax | Excluded from attributed sales | Present in the order and the payout |
| Access | Login with Amazon app plus an Ads API application | SP-API developer registration ([registration](https://developer-docs.amazon.com/sp-api/docs/sp-api-registration-overview)) |
| Source | [Amazon Ads](https://advertising.amazon.com/help/GX7KDKHMWQYMJ385) | [SP-API](https://developer-docs.amazon.com/sp-api/docs/what-is-the-selling-partner-api) |

The SP-API side, with order statuses, fees and payouts, is covered in [Amazon SP-API for sales data](https://precisian.io/blog/en/posts/amazon-sp-api-sales-data/).

## What does a report return on spend and attributed sales?

In v3, spend is `cost`, *"Total cost of ad clicks"* ([v3 columns](https://advertising.amazon.com/API/docs/en-us/guides/reporting/v3/columns)). Attributed sales carry the window in the column name, and the names differ by ad type:

| Ad type | Sales column | Official definition (short) |
|---|---|---|
| Sponsored Products | `sales1d`, `sales7d`, `sales14d`, `sales30d` | `sales7d`: *"Total value of sales occurring within 7 days of an ad click"* |
| Sponsored Products | `purchases1d` through `purchases30d` | Attributed conversion events within the window |
| Sponsored Products | `attributedSalesSameSku7d` and siblings | Sales where the SKU bought is the SKU advertised |
| Sponsored Brands and Display | `sales`, `salesClicks`, `purchases` | `sales`: sales within 14 days of *"an ad click or view"* |

Source for every row: [v3 columns](https://advertising.amazon.com/API/docs/en-us/guides/reporting/v3/columns), read December 8, 2026. There is no `sales7d` for Sponsored Brands or Sponsored Display.

The gap between `sales7d` and `attributedSalesSameSku7d` is halo: the first includes products from the same brand that were never advertised. In Reporting API v1 the window suffix disappears (*"Conversion metrics no longer include a look-back interval in their names"*), so you get `metric.sales`, `metric.purchases`, `metric.roas` and `metric.totalCost`, plus the qualifiers `metric.purchasesPromoted` and `metric.purchasesHalo` ([Reporting v1 overview](https://advertising.amazon.com/API/docs/en-us/guides/reporting/ads-v1/overview)).

Values come in the campaign's local currency, reported in `campaignBudgetCurrencyCode` ([v3 columns](https://advertising.amazon.com/API/docs/en-us/guides/reporting/v3/columns)). A brand selling in the US and the UK gets dollars from one profile and pounds from the other, and has to convert before adding them.

## Which attribution window does the API use?

It depends on who is advertising. In the console, Sponsored Products for sellers counts 7 days, click only, last click; Sponsored Products for vendors and authors counts 14 days ([Amazon Ads Help Center](https://advertising.amazon.com/help/GX7KDKHMWQYMJ385), read December 8, 2026). For other ad types, *"The standard look-back is 14 days"*, with DSP as the exception ([Reporting v1](https://advertising.amazon.com/API/docs/en-us/guides/reporting/ads-v1/overview)).

v3 hands you all four Sponsored Products windows for any account, and you pick. v1 picks for you: *"`metric.roas` now corresponds to `roas7d` (sellers) or `roas14d` (vendors)"* (same page). A history built on `sales14d` for a seller account does not continue cleanly into `metric.sales`.

Three attribution rules explain most of the gap to booked orders ([Help Center](https://advertising.amazon.com/help/GX7KDKHMWQYMJ385)):

1. **Interaction date.** *"sales are reported on the ad interaction date, which may differ from the actual sale date"*. A click on November 30 with a purchase on December 3 lands in November.
2. **No cart discounts, no tax.** Attributed sales can also include an item sold by another seller, a used item, and an unadvertised product from the same brand.
3. **One interaction per sale.** *"Amazon will attribute a conversion to no more than 1 ad interaction across all campaigns and all advertisers."* Amazon doesn't double count inside Amazon. Across platforms, nobody deduplicates, and each one claims the sale by its own rule, as we show in [why platform ROAS exceeds actual revenue](https://precisian.io/blog/en/posts/roas-exceeds-actual-revenue/).

Failed payments and purchases canceled within 72 hours are removed from attribution, and the adjustment takes up to 7 days (same page).

## Is v3 reporting still worth building on?

Only until June 30, 2027. Amazon announced in September 2026 that *"v3 reporting […] will stop delivering data on June 30, 2027"* and that *"The reporting API v1 replaces both v3 reporting and Sponsored Ads v2 reporting"* ([deprecations](https://advertising.amazon.com/API/docs/en-us/release-notes/deprecations)). Reporting API v1 and Amazon Marketing Stream v2 reached general availability on September 30, 2026 ([v1 release notes](https://advertising.amazon.com/API/docs/en-us/release-notes/ads-api-v1)).

The v3 flow is three calls: `POST /reporting/reports` with content type `application/vnd.createasyncreportrequest.v3+json`, then `GET /reporting/reports/{reportId}` until the status moves from `PENDING` and `PROCESSING` to `COMPLETED`, then a download of the `url` in `GZIP_JSON`. Amazon warns that *"report generation can take up to three hours"* ([v3 get started](https://advertising.amazon.com/API/docs/en-us/guides/reporting/v3/get-started)). A campaign request needs a `reportTypeId` (`spCampaigns`, `sbCampaigns`, `sdCampaigns`, `stCampaigns`, `dspCampaign`), a required `groupBy`, and a `timeUnit` of `DAILY` or `SUMMARY` ([campaign reports](https://advertising.amazon.com/API/docs/en-us/guides/reporting/v3/report-types/campaign)).

In v1 the endpoints are `POST /adsApi/v1/create/reports` and `POST /adsApi/v1/retrieve/reports`, and *"Report types are no longer available or required"* ([Reporting v1](https://advertising.amazon.com/API/docs/en-us/guides/reporting/ads-v1/overview)). How far back you can go changes a lot:

| Campaign report | History available | Max per request | Source |
|---|---|---|---|
| v3, Sponsored Products | 95 days | 31 days | [v3 campaign](https://advertising.amazon.com/API/docs/en-us/guides/reporting/v3/report-types/campaign) |
| v3, Sponsored Brands | 60 days | 31 days | same |
| v3, Sponsored Display | 65 days | 31 days | same |
| v3, Sponsored TV and DSP | 95 days | 31 days | same |
| v1, daily (`date.value`) | 24 months | 120 days | [v1 dates](https://advertising.amazon.com/API/docs/en-us/guides/reporting/ads-v1/dates) |
| v1, monthly (`month.value`) | 6 years | 25 months | same |

v1 aggregates in each campaign's time zone (`timeZone.value`); normalizing to UTC is listed for *"future releases"* ([v1 dates](https://advertising.amazon.com/API/docs/en-us/guides/reporting/ads-v1/dates)). Campaigns in different time zones get different day boundaries.

## How do you get access to the Amazon Ads API?

You apply. *"you must apply for access and be approved"*, and direct advertisers, partners and integrators are all eligible ([onboarding](https://advertising.amazon.com/API/docs/en-us/guides/onboarding/overview)). The steps: create a Login with Amazon app, apply for API access, then assign that access to the app. Approval *"may take up to 1 business day."* The link between the app and the API permission *"cannot be changed once it is set"* ([apply for access](https://advertising.amazon.com/API/docs/en-us/guides/onboarding/apply-for-access)), so register under the company account, not a contractor's.

The advertiser grants the `advertising::campaign_management` scope. The authorization code lasts 5 minutes, the access token 60 minutes (`expires_in: 3600`), and refresh tokens issued from July 30, 2026 last 365 days from consent ([retrieve access token](https://advertising.amazon.com/API/docs/en-us/guides/get-started/retrieve-access-token)). Without a re-consent routine, the pipeline stops on day 366.

Then come profiles: one advertiser account per marketplace. `GET /v2/profiles` lists them, and every call except the profiles listing itself carries `Amazon-Advertising-API-Scope` with the `profileId`, even if you only have one ([profiles](https://advertising.amazon.com/API/docs/en-us/guides/account-management/authorization/profiles)). Hosts are regional. `https://advertising-api.amazon.com` serves North America (US, Canada, Mexico and Brazil); Europe and the Far East use `advertising-api-eu.amazon.com` and `advertising-api-fe.amazon.com` ([API overview](https://advertising.amazon.com/API/docs/en-us/reference/api-overview)). The profiles call returns *"only those profiles whose marketplace falls within the region covered by the API host"*, so a US brand that also sells on Amazon.co.uk needs two hosts to see both accounts.

The docs use two names for the client ID header: `Amazon-Advertising-API-ClientId` (profiles, Reporting v1) and `Amazon-Ads-ClientId` (v3 guide, MCP). Check the page for the endpoint you call.

## What are the API's rate limits?

There is no fixed number for the general API. Amazon says *"Rate limiting will occur dynamically based on the overall system load"* and returns `429` with a `Retry-After` header ([rate limiting](https://advertising.amazon.com/API/docs/en-us/reference/concepts/rate-limiting), read December 8, 2026). For v3 reports, limits depend on the size of the regional report queue, and Amazon recommends *"1-2 report requests, per advertiser, per day, for each report type"* ([v3 FAQ](https://advertising.amazon.com/API/docs/en-us/guides/reporting/v3/faq)).

Reporting v1 publishes a ceiling: *"one concurrent report per client ID, not per advertiser account"*, which Amazon says *"allows approximately 100 reports per day"* ([reporting overview](https://advertising.amazon.com/API/docs/en-us/guides/reporting/overview)). The limit is per app. An agency tool serving dozens of brands shares those reports across all of them. For volume, Amazon points to Marketing Stream v2: Parquet files in S3, backfill of up to 70 days, no throttling (same page).

## When do Amazon Ads numbers stop changing?

The current overview says *"Conversion data […] is subject to change for up to 60 days back from the current date"* and recommends re-pulling reports monthly ([reporting overview](https://advertising.amazon.com/API/docs/en-us/guides/reporting/overview)). The v3 FAQ, still published, describes an older rule: initial conversions within 24 hours, restated at 1, 7 and 28 days, up to 42 days for a 14-day window ([v3 FAQ](https://advertising.amazon.com/API/docs/en-us/guides/reporting/v3/faq)). With both live, plan for the longer one. Invalid clicks are monitored for up to 30 days, and Amazon suggests waiting at least 5 days before judging traffic ([reporting overview](https://advertising.amazon.com/API/docs/en-us/guides/reporting/overview)).

## Is there an official Amazon Ads MCP server?

Yes, in beta. Amazon announced on February 2, 2026 that its MCP server is *"available globally in open beta to Amazon Ads partners with active API credentials"* ([Amazon Ads](https://advertising.amazon.com/library/news/amazon-ads-mcp-server-open-beta)), and the docs state that *"Amazon Ads builds, maintains, and updates the MCP Server"* ([MCP overview](https://advertising.amazon.com/API/docs/en-us/mcp/mcp-overview)). It needs the same credentials as the API, and it writes: the official example is *"Increase my campaign budget to $500"*, and it ships campaign and ad deletion tools that can be disabled. An agent reading attributed sales through it inherits the same definition.

## How do you audit your pipeline?

Run these on a month that closed more than 60 days ago, the restatement period on the [reporting overview](https://advertising.amazon.com/API/docs/en-us/guides/reporting/overview):

| Check | Where to look | What signals a mismatch |
|---|---|---|
| Version | Calls to `/reporting/reports` | Pipeline on v3, which stops June 30, 2027 |
| Window | Stored column (`sales7d`, `sales14d`, `sales`) | Seller and vendor, or SP and SB, summed across windows |
| Halo | `sales7d` vs `attributedSalesSameSku7d` | Unadvertised products inside the number |
| Date | Row reference date | Click-date sales compared to order-date revenue |
| Region | Host used for the profiles call | Marketplaces missing from another region |
| Restatement | Last pull date for the month | Month loaded once, before 60 days |

Then compare the month's total against SP-API orders for the advertised ASINs. The gap won't close to zero, and the rules above tell you why.

## How do you fix it?

Start with the definition. "Amazon sales" can mean Sponsored Products `sales7d`, v1 `metric.sales` on a vendor account, SP-API orders, or the payout after fees. Those are four numbers, each right for a different question. Writing down which one answers which question, and querying it the same way every time, is what we call a semantic layer.

In the pipeline:

1. **Move to v1 before June 30, 2027** ([deprecations](https://advertising.amazon.com/API/docs/en-us/release-notes/deprecations)) and store the account type, because v1's default window differs for sellers and vendors.
2. **Re-pull the last 60 days** every month, not just yesterday.
3. **Keep your own history.** v3 Sponsored Brands only goes back 60 days; v1 reaches 24 months daily and 6 years monthly. Anything older than that and unsaved is gone.
4. **Never add attributed sales to orders.** Comparing Amazon to your Shopify store by channel is its own problem, covered in [LTV by channel, marketplace vs own store](https://precisian.io/blog/en/posts/ltv-by-channel-marketplace-own-store/).

At Precisian, Amazon Ads is a source that enters the lake as an additional connection, alongside the native ones (Google Ads, Meta, Shopify), in a lake isolated per client on Precisian's infrastructure. Which window and which sale answers each question lives in the semantic layer, versioned, and the client's own AI, BI or automation queries it over MCP, API or direct BI. The same discipline applies to Google, as we describe in [the Google Ads API](https://precisian.io/blog/en/posts/google-ads-api/).

## When can't it be fixed?

**Attributed sales never become orders.** Click date, no discounts, no tax, halo included: that is how the [Help Center](https://advertising.amazon.com/help/GX7KDKHMWQYMJ385) defines them. No parameter changes it.

**Anything past 24 months doesn't come back.** v1 returns 24 months daily and 6 years monthly ([v1 dates](https://advertising.amazon.com/API/docs/en-us/guides/reporting/ads-v1/dates)); older daily data that nobody saved has nowhere to come from.

**The marketplace hides the customer.** Amazon doesn't hand you a buyer you can match to your CRM, the limit we describe in [the marketplace attribution black hole](https://precisian.io/blog/en/posts/marketplace-attribution-blackhole/).

When Precisian is the wrong answer: if you sell only on Amazon, read the console and never compare it to another channel, the console already answers your question, and a lake adds nothing.

## What doesn't this article cover?

**Write operations.** Creating campaigns and changing bids use other endpoints of the same API.

**DSP and Amazon Marketing Cloud.** Both have their own windows and reporting.

Amazon's MCP server, in open beta, puts these same calls behind an AI agent: [Amazon Ads MCP server](https://precisian.io/blog/en/posts/amazon-ads-mcp-server/).

If your Amazon ROAS doesn't match what the business collected, start by splitting one month into attributed sales, by window and click date, and SP-API orders. [See this article's question answered on a real lake](https://precisian.io/en/demo?utm_source=blog&utm_medium=cta&utm_campaign=amazon-ads-api&utm_content=texto), with no contract commitment.
