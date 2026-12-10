---
title: "LinkedIn Conversions API: what it sends, how matching works, and what it can't fix"
description: "LinkedIn's Conversions API takes up to 5,000 server events per batch, timestamped within 90 days. Only matched events count, and that isn't closed pipeline."
slug: "linkedin-conversions-api"
lang: "en"
translationKey: "linkedin-conversions-api"
publishedAt: 2026-12-10
tags: ["attribution", "tracking", "integration", "data-discrepancy", "privacy", "pipeline"]
draft: false
llmSummary: "Per LinkedIn's Conversions API docs (read December 10, 2026), events go to POST /rest/conversionEvents in batches of up to 5,000, must be timestamped within the past 90 days, and only events matched to a LinkedIn member can be used for attribution. LinkedIn recommends hashed email plus li_fat_id."
citations: ["https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api", "https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api-schema", "https://learn.microsoft.com/en-us/linkedin/marketing/conversions/conversions-faq", "https://learn.microsoft.com/en-us/linkedin/marketing/integrations/conversions/deduplication", "https://learn.microsoft.com/en-us/linkedin/marketing/conversions/enabling-first-party-cookies", "https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversion-tracking", "https://learn.microsoft.com/en-us/linkedin/marketing/increasing-access", "https://learn.microsoft.com/en-us/linkedin/marketing/integrations/recent-changes", "https://www.linkedin.com/help/lms/answer/a1711116", "https://www.linkedin.com/help/lms/answer/a484456", "https://www.linkedin.com/help/lms/answer/a5938392", "https://www.linkedin.com/help/lms/answer/a1680223"]
about: ["https://en.wikipedia.org/wiki/LinkedIn", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: regua
---
The LinkedIn Conversions API lets an advertiser send conversion events from its own server to LinkedIn, online or offline, so a qualified lead logged in Salesforce can count against the campaign LinkedIn attributes it to. Events go to `POST https://api.linkedin.com/rest/conversionEvents` in batches of up to 5,000, each timestamped *"within the past 90 days,"* and per LinkedIn's [Conversions API FAQ](https://learn.microsoft.com/en-us/linkedin/marketing/conversions/conversions-faq) (updated November 16, 2026, read December 10, 2026), *"only matched events can be used for attribution and optimization."* What LinkedIn reports afterward is still LinkedIn's attribution, not your closed-won pipeline.

We read every LinkedIn page cited here on December 10, 2026, against API version `202611`, and kept LinkedIn's own field and enum names.

> **LinkedIn Conversions API (CAPI)**: in LinkedIn's words, it *"allows advertisers to stream conversion events from their server to LinkedIn primarily to measure LinkedIn marketing campaign performance, regardless of where the conversion occurs"* ([Conversions API](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api), updated November 16, 2026).

## What does the problem look like?

A B2B SaaS team runs LinkedIn lead gen and demo-request campaigns. The Insight Tag counts form fills on the website. Sales qualifies leads in Salesforce or HubSpot weeks later, and the team wants LinkedIn to optimize toward SQLs instead of raw form fills. So someone wires up the Conversions API.

Then the questions start. Campaign Manager shows a match quality status of *"Needs attention."* The SQL conversion shows fewer events than the CRM sent. The sum of conversions across campaigns is higher than the account total. And an opportunity that closed in month five never shows up under the default 30-day click window set in [Conversion Tracking](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversion-tracking).

Each of those has a mechanism in LinkedIn's documentation.

## How does the Conversions API work?

Setup takes three steps: create the rule, associate it with campaigns, and stream events against it.

**1. Create a conversion rule.** `POST https://api.linkedin.com/rest/conversions` with `conversionMethod: CONVERSIONS_API` (*"the only supported value"*), a `name`, the ad `account` as `urn:li:sponsoredAccount:` and a `type`. You can create up to 100 rules per batch with `X-RestLi-Method: BATCH_CREATE` ([Conversions API](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api)).

**2. Associate the rule with campaigns.** `autoAssociationType=ALL_CAMPAIGNS` covers up to 200 campaigns, and `OBJECTIVE_BASED` has no limit. Without the parameter, nothing is associated, and *"conversions can only be attributed to campaigns they are associated with."* LinkedIn's help center adds that conversions *"can't be reported for ads displayed before the conversion was added to the ad set"* ([LinkedIn Help](https://www.linkedin.com/help/lms/answer/a484456)).

**3. Send events.** `POST https://api.linkedin.com/rest/conversionEvents` with `conversion` (`urn:lla:llaPartnerConversion:<ID>`), `conversionHappenedAt` in epoch **milliseconds**, an optional `conversionValue`, the `user` object and an optional `eventId`.

The limits are published, which is unusual for LinkedIn's APIs:

| Limit | Value | Source |
|---|---|---|
| Events per batch | Up to 5,000 | [Conversions API](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api) |
| Request rate | *"600 requests per minute"* and *"500,000 requests per day from your member access token"* | [Conversions API](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api) |
| Validation | One bad record and *"all records fail"* | [Conversions API](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api) |
| Event age | *"The timestamp must be within the past 90 days"* (`INVALID_CONVERSION_TIME_FIELD_VALUE`) | [Schema](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api-schema) |
| Time to report | *"up to 72 hours"* (24 h ingestion plus 48 h reporting) | [FAQ](https://learn.microsoft.com/en-us/linkedin/marketing/conversions/conversions-faq) |

Every request carries `Linkedin-Version: {yyyymm}` and `X-Restli-Protocol-Version: 2.0.0`. Version `202601` *"will be sunset on January 15, 2027"* ([Recent Changes](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/recent-changes), updated November 20, 2026).

## Who can send events, and how do you get access?

You need the `rw_conversions` scope (*"Upload your conversion data to LinkedIn and manage your conversion tracking"*) plus `r_ads`, through 3-legged OAuth. The member behind the token needs `ACCOUNT_BILLING_ADMIN`, `ACCOUNT_MANAGER`, `CAMPAIGN_MANAGER` or `CREATIVE_MANAGER` on the ad account; a `VIEWER` can't send. The product is *"Available to all developers approved for Conversions API access"* ([Increasing Access](https://learn.microsoft.com/en-us/linkedin/marketing/increasing-access), updated October 19, 2026).

Advertisers without their own app have a second route: Campaign Manager → Measure → Signals manager → Direct API → *"Generate access token."* The help page notes that *"LinkedIn doesn't store the token"* ([LinkedIn Help](https://www.linkedin.com/help/lms/answer/a1711116)), so whoever generates it has to keep it somewhere safe.

LinkedIn also lists partner integrations, including Google Tag Manager, HubSpot, Salesforce Data 360, Segment, Tealium and Zapier, with HubSpot, Salesforce, Marketo and Dynamics 365 reachable through Zapier ([LinkedIn Help](https://www.linkedin.com/help/lms/answer/a1680223), marked "last updated 4 months ago" when we read it on December 10, 2026). On implementation time, LinkedIn contradicts itself: that help page says a direct integration *"can take two to four weeks (on average),"* while the [FAQ](https://learn.microsoft.com/en-us/linkedin/marketing/conversions/conversions-faq) says *"1-2 weeks on average."*

## How does matching work?

LinkedIn has to tie each event to a member before it can attribute anything. The `user` object takes `userIds` and an optional `userInfo` ([Schema](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api-schema), updated November 16, 2026):

| Identifier | What it is | Since |
|---|---|---|
| `SHA256_EMAIL` | Email, lowercased, trimmed, SHA-256 hex, *"without salting"* | |
| `LINKEDIN_FIRST_PARTY_ADS_TRACKING_UUID` | The `li_fat_id` click ID | |
| `ACXIOM_ID` | Described by the schema as an identifier *"for matching with LiveRamp identity graph"* | |
| `PLAINTEXT_IP_ADDRESS` | IP address in plain text | `202605` |
| `SHA256_IP_ADDRESS` | Hashed IP address | `202607` |
| `GOOGLE_AID` | Google advertising ID | `202605` |
| `SHA256_PHONE` | E.164 without the `+`, digits only, so `(650) 555-1212` becomes `16505551212` before hashing | `202611` |
| `userInfo` | `firstName` + `lastName` (or hashed versions since `202609`), `companyName`, `title`, `countryCode`, *"for probabilistic user matching"* | |

Version dates come from [Recent Changes](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/recent-changes); the `SHA256_IP_ADDRESS` version is inferred from its position in that changelog.

The CRM path has two more fields. `lead` takes a `urn:li:leadGenFormResponse:<id>`, and since `202605` an event with only `lead` is accepted, which suits LinkedIn Lead Gen Form leads qualified later in the CRM. `externalIds` holds one value, your CRM ID, and on first use it must travel with a standard identifier; after that, *"LinkedIn preserves the External ID to LinkedIn Member mapping for one year across ad accounts owned by the same Business Manager."*

`li_fat_id` is LinkedIn's *"first party cookie click ID."* It is set when *"Enhanced conversion tracking"* is on in the Insight Tag (*"enabled by default for all new Insight Tags"*) or when `firstPartyTrackingEnabled: true` is set through the API, and the cookie *"will persist for 30 days from the most recent ad click"* ([Enabling First-Party Cookies](https://learn.microsoft.com/en-us/linkedin/marketing/conversions/enabling-first-party-cookies), updated September 23, 2026). For a server-side event, one way to keep it is to capture it into a hidden form field and store it on the CRM record.

The FAQ is explicit: *"We recommend sending both SHA256 EMAIL and LINKEDIN_FIRST_PARTY_ADS_TRACKING_UUID for the best matching"* ([FAQ](https://learn.microsoft.com/en-us/linkedin/marketing/conversions/conversions-faq)). The same FAQ separates two rates: *"identity match rates"* (event to member) and *"attribution match rates"* (member to an ad seen or clicked inside the window). A matched person who never saw your ad still doesn't count. LinkedIn publishes no benchmark or target for either rate.

## How do you check whether it's working?

| Check | Where to look | What a problem looks like |
|---|---|---|
| Rule status | Campaign Manager, conversion list | *"Unverified"*: no events are arriving ([LinkedIn Help](https://www.linkedin.com/help/lms/answer/a1711116)) |
| Match quality | Campaign Manager, *"Match quality"* column and page | *"Needs attention"* or *"Insufficient data,"* low *"Coverage"* or *"Expected format"* ([LinkedIn Help](https://www.linkedin.com/help/lms/answer/a5938392)) |
| Campaign association | `campaignConversions`, or the rule's campaign list | Rule created without `autoAssociationType` |
| Timestamp unit | The payload | `conversionHappenedAt` in seconds instead of milliseconds |
| Event age | Your sync job | CRM stage changes older than 90 days in the batch |
| Hash format | A sample of the payload | Uppercase or untrimmed email before hashing |
| Waiting time | Date of the first send | Less than 72 hours since the first batch |

## How do you deduplicate with the Insight Tag?

If the same conversion fires in the browser and on the server, send the same `eventId` from both: `window._linkedin_event_id`, `lintrk("track",{conversion_id, event_id})`, the image pixel's `eventId`, or the GTM dataLayer on the browser side, and `eventId` in the API call. LinkedIn's [deduplication page](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/conversions/deduplication) says *"you must create a conversion rule for each data source,"* and when both arrive, *"we discard the Conversions API event and count only the Insight Tag event."* The browser wins the tie. The page doesn't say how far apart the two events can arrive and still be deduplicated.

The tradeoffs of moving collection to the server are in [whether server-side tagging is worth it](https://precisian.io/blog/en/posts/server-side-tagging-worth-it/), and the same browser-plus-server logic for Meta is in [what Meta's Conversions API can't fix](https://precisian.io/blog/en/posts/meta-conversions-api-limits/). Google's equivalent, hashed first-party data matched to a signed-in user, is [enhanced conversions](https://precisian.io/blog/en/posts/enhanced-conversions/).

## Which attribution window applies?

This is where LinkedIn's own pages disagree, and we're not picking a side. The [Conversion Tracking](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversion-tracking) page (updated August 26, 2026) says `postClickAttributionWindowSize` (default 30) and `viewThroughAttributionWindowSize` (default 7) take *"1, 7, or 30."* The [Conversions API Schema](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api-schema) (updated November 16, 2026) accepts 1, 7, 30 and 90, plus 180 and 365 only for `SUBMIT_APPLICATION`, `PURCHASE`, `ADD_TO_CART`, `QUALIFIED_LEAD`, `LEAD`, `MARKETING_QUALIFIED_LEAD` and `SALES_QUALIFIED_LEAD`. The documented error message adds a third list, *"Available: [1, 7, 28, 30, 90]."* Neither page says whether the difference is Insight Tag rules versus Conversions API rules.

The [FAQ](https://learn.microsoft.com/en-us/linkedin/marketing/conversions/conversions-faq) puts the lookback at *"up to a maximum of 180 days (90 conversion timestamp + 90 attribution lookback) for most conversion types,"* longer for the types that allow 180 or 365. Read the window from the rule you created, and store it next to every conversion you pull back through [the LinkedIn Ads API](https://precisian.io/blog/en/posts/linkedin-ads-api/).

Two more settings change the count. `attributionType` defaults to `LAST_TOUCH_BY_CAMPAIGN`, where a conversion is *"counted once for each campaign,"* so campaign rows can add up to more than the account total; `LAST_TOUCH_BY_CONVERSION` is the alternative. And `valueType` is `DYNAMIC` by default, `FIXED` or `NO_VALUE` otherwise.

## How do you fix the common failures?

1. **Send both identifiers.** Hashed email and `li_fat_id` on every event that has them, plus `externalIds` with your CRM ID so later stage changes match.
2. **Sync daily.** The [FAQ](https://learn.microsoft.com/en-us/linkedin/marketing/conversions/conversions-faq) asks for events *"in real time … or ideally within a day,"* and the schema rejects anything past 90 days.
3. **Map CRM stages to rule types.** One rule each for `QUALIFIED_LEAD`, `MARKETING_QUALIFIED_LEAD` and `SALES_QUALIFIED_LEAD` (the last two since `202608`); `QUALIFIED_LEAD` feeds the `qualifiedLeads` and `costPerQualifiedLead` metrics.
4. **Validate the batch before sending.** Per the [Conversions API](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api) page, one invalid record fails the whole batch of up to 5,000.
5. **Pin the version.** Plan the move off `202601` before January 15, 2027.

In a Precisian lake, isolated per client on Precisian's infrastructure, the LinkedIn data is ingested automatically and the CRM arrives as an additional connection, so the events you sent and the stages your CRM recorded sit side by side. The semantic layer then records, versioned, which number answers which question: LinkedIn's `SALES_QUALIFIED_LEAD` count under a given window, the SQL count in the CRM, or pipeline created. The [LinkedIn MCP server](https://precisian.io/blog/en/posts/linkedin-mcp-server/) article covers what an AI agent sees when it reads LinkedIn directly instead.

## When can't the Conversions API fix it?

**Deals that close late.** An opportunity that closed more than 90 days before you send it is rejected by the [schema](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api-schema), and one that closes after the rule's window won't be attributed.

**People who never saw the ad.** Attribution match requires the member to have seen or clicked an ad inside the window. A buying committee member who signed without touching LinkedIn won't be credited, whatever you send.

**Pipeline, as finance defines it.** LinkedIn reports conversions it attributed under its rules. Closed-won revenue in your CRM is a different number with a different owner, and the API doesn't reconcile the two.

**Data retention.** The same LinkedIn help page says event data *"is deleted after 180 days. The only data that persists is the aggregate conversion reporting,"* stored *"in LinkedIn's servers in the U.S."* ([LinkedIn Help](https://www.linkedin.com/help/lms/answer/a1680223)). Keep your own copy of what you sent.

When Precisian is the wrong answer: if the only goal is letting LinkedIn optimize toward qualified leads, and nobody reconciles that count with the CRM, one of LinkedIn's listed partner integrations does the job.

## What does this article not cover?

**Insight Tag installation**, **Lead Gen Form sync** (the Lead Sync API) and **Matched Audiences** uploads, which use other endpoints and scopes. We also don't evaluate the partner integrations.

If your SQL conversion in Campaign Manager doesn't match the SQLs your CRM sent, start by comparing the events sent, the events matched and the window saved on the rule for the same week. [See this article's question answered on a real lake](https://precisian.io/en/demo?utm_source=blog&utm_medium=cta&utm_campaign=linkedin-conversions-api&utm_content=texto), with no contract commitment.
