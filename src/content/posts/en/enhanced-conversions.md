---
title: "Enhanced conversions in Google Ads: how they work, and what your data must get right"
description: "Enhanced conversions send Google the buyer's email and phone, hashed with SHA-256. Skip normalization first and the hash matches no one."
slug: "enhanced-conversions"
lang: "en"
translationKey: "enhanced-conversions"
publishedAt: 2026-11-29
tags: ["tracking", "consent", "privacy", "data-discrepancy", "ecommerce"]
draft: false
llmSummary: "Google Ads enhanced conversions send a buyer's email, phone or address hashed with SHA-256 to match signed-in Google accounts. Since April 2026, web and leads are combined into a single setting. Google requires normalization before hashing and E.164 phone numbers (+1 in the US)."
citations: ["https://support.google.com/google-ads/answer/9888656?hl=en", "https://support.google.com/google-ads/answer/9888145?hl=en", "https://support.google.com/google-ads/answer/15713840?hl=en", "https://support.google.com/google-ads/answer/11956168?hl=en", "https://support.google.com/google-ads/answer/10868881?hl=en", "https://developers.google.com/data-manager/api/devguides/concepts/formatting", "https://developers.google.com/google-ads/api/docs/conversions/upload-online", "https://developers.google.com/data-manager/api/reference/rest/v1/events/ingest", "https://developers.google.com/tag-platform/security/concepts/consent-mode", "https://support.google.com/adspolicy/answer/7475709?hl=en", "https://business.google.com/us/privacy/products/enhanced-conversions/"]
about: ["https://support.google.com/google-ads/answer/9888656?hl=en", "https://en.wikipedia.org/wiki/SHA-2", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: regua
---
Google Ads enhanced conversions send Google the buyer's email, phone number, or address, hashed with SHA-256, alongside the conversion, so Google can match it to signed-in Google accounts and count conversions the cookie lost ([Google Ads Help](https://support.google.com/google-ads/answer/9888656?hl=en), read November 29, 2026). The same Help Center says "As of April 2026, enhanced conversions for web and leads have been combined into a single setting" ([Google tag setup](https://support.google.com/google-ads/answer/9888145?hl=en)). The feature only works as well as the data: an email that wasn't lowercased or a phone number without +1 hashes into something that matches no one.

> **Enhanced conversions** are an add-on to the Google Ads conversion tag. At conversion time, or later through an API, the advertiser sends first-party customer data, normalized and hashed with SHA-256. Google compares that hash with signed-in Google account data inside a confidential computing environment and attributes the conversion to an ad click or view.

## How do enhanced conversions work in Google Ads?

They add a person identifier on top of the click identifier. The `gclid` tells Google which click brought the visit, and it [gets lost when the cookie does](https://precisian.io/blog/en/posts/what-is-gclid/). A hashed email tells Google who bought, and Google looks for that person among the signed-in accounts that engaged with the ad.

Google documents two flavors and writes, on the leads page: "As of April 2026, enhanced conversions for web and leads have been combined into a single setting. Google Ads now accepts user-provided data from website tags, Data Manager, and API connections simultaneously" ([Google Ads Help, enhanced conversions for leads](https://support.google.com/google-ads/answer/15713840?hl=en), read November 29, 2026).

| Flavor | Where the conversion happens | What Google receives | Through |
|---|---|---|---|
| Web | on the site (purchase, sign-up) | hashed email, phone, or address when the tag fires | Google tag (`gtag.js`), Tag Manager, or Google Ads API |
| Web, via API | on the site, with data added afterwards | `order_id` plus hashes, within 24 hours of the conversion | `ConversionAdjustmentUploadService`, type `ENHANCEMENT` |
| Leads | off the site (deal closed in a CRM, by phone, by a sales rep) | hash captured on the form, sent again when the lead becomes a sale, with the `gclid` when you have it | Data Manager (UI or API) |

Sources: [Google tag setup](https://support.google.com/google-ads/answer/9888145?hl=en), [Google Ads API](https://developers.google.com/google-ads/api/docs/conversions/upload-online) (last updated November 13, 2026), and [leads](https://support.google.com/google-ads/answer/15713840?hl=en), read November 29, 2026.

Two 2026 changes matter for any new setup. First: "Starting June 15, 2026, offline conversions import and enhanced conversions for leads uploads will be migrated to the Data Manager API and blocked in the Google Ads API" ([Google Ads Help](https://support.google.com/google-ads/answer/15713840?hl=en)). The new endpoint is `POST https://datamanager.googleapis.com/v1/events:ingest`, which takes up to 2,000 events per request ([Data Manager API reference](https://developers.google.com/data-manager/api/reference/rest/v1/events/ingest), last updated November 3, 2026). Second: with [Google tag gateway](https://precisian.io/blog/en/posts/google-tag-gateway-for-advertisers/) or server-side Tag Manager, the Google Ads tag encrypts the data before it leaves ([Google Ads Help](https://support.google.com/google-ads/answer/9888656?hl=en)).

On the site, data goes in through `gtag('set', 'user_data', {...})` with the keys `email`, `phone_number`, and `address` (`first_name`, `last_name`, `street`, `city`, `region`, `postal_code`, `country`), or the pre-hashed `sha256_email_address` and `sha256_phone_number` ([Google tag setup](https://support.google.com/google-ads/answer/9888145?hl=en), read November 29, 2026).

## What does a broken enhanced conversions setup look like?

You turned it on, waited, and nothing moved. The conversion action says "Recording (enhanced conversions)," yet the impact card never shows up, or shows a lift nobody believes.

Google says the feature needs "up to 30 days to train" before impact shows, and the impact card stays visible for only 30 days after you become eligible to view the impact on reported conversions ([enhanced conversions impact results](https://support.google.com/google-ads/answer/10868881?hl=en), read November 29, 2026). After that you're left with the diagnostics report and three numbers: **coverage** (the share of conversions that carried user data), **match rate** (how much of that data matched Google accounts), and **conversion uplift** ([diagnostics report](https://support.google.com/google-ads/answer/11956168?hl=en), read November 29, 2026).

Google's diagnostics report labels match rate `LOW` between 0% and 15% and `HIGH` above 15%, per the Google Ads Help Center as of November 2026 ([diagnostics](https://support.google.com/google-ads/answer/11956168?hl=en)).

High coverage with a low match rate points first to data formatting, then to buyers whose email isn't the one on their Google account. Low coverage points to a tag that fires before the data exists, denied consent, or a checkout that never asks for an email.

## Why doesn't the hash match?

Because SHA-256 is deterministic and unforgiving. The same text always yields the same hash, and one different character yields a hash with no resemblance to the first. To Google, `Jane.Doe@Example.com` and `jane.doe@example.com` are two people, and only the second can match her account.

That's why Google requires normalization before hashing. From the Google Ads API docs: "Remove leading and trailing whitespaces. Convert the text to lowercase. Format phone numbers according to the E.164 standard" ([Google Ads API](https://developers.google.com/google-ads/api/docs/conversions/upload-online)). The Data Manager API guide goes further on Gmail: for `gmail.com` and `googlemail.com` addresses, remove every dot before the `@` and also the `+` and everything after it, so `cloudy.sanfrancisco+shopping@gmail.com` becomes `cloudysanfrancisco@gmail.com` ([Data Manager API, format user data](https://developers.google.com/data-manager/api/devguides/concepts/formatting), last updated November 17, 2026). The tag setup page mentions only the dots. If you normalize on your own server, follow the fuller rule.

The formatting errors the docs describe, as they show up in a US customer record:

| Error | What reaches the tag | What should reach it | Effect |
|---|---|---|---|
| Phone without country code | `(800) 555-0100` | `+18005550100` | hash of a number no account holds |
| Email with capitals or spaces | `Jane.Doe@Example.com ` | `jane.doe@example.com` | hash differs from the Google account's |
| Empty field sent | `"phone_number": ""` | key removed | Google says to "remove the field entirely rather than leaving it blank" |
| Data missing when the tag fires | thank-you page tag, email not loaded | data available at fire time | `em` parameter goes out empty |
| Hashed twice | hash of a hash | hash of the normalized text | never matches |

Phone numbers follow E.164, which Google spells out as "11 to 15 digits including a plus sign (+) prefix and country code with no dashes, parentheses, or spaces"; the empty-field rule comes from the same page ([Google tag setup](https://support.google.com/google-ads/answer/9888145?hl=en), read November 29, 2026). The phone example is Google's own; the email is made up.

Two more causes sit outside formatting. One is consent: with `ad_user_data` denied in consent mode, "personal data collection for online advertising is disabled," and the list includes "Enhanced conversions: Hashed first party data" ([Google, consent mode](https://developers.google.com/tag-platform/security/concepts/consent-mode), last updated July 30, 2026). The other is the terms: "Data that's sent prior to accepting the customer data terms won't be processed" ([diagnostics report](https://support.google.com/google-ads/answer/11956168?hl=en)).

## How do you diagnose enhanced conversions in your account?

Six checks, fastest first.

| Check | Where to look | What signals a problem |
|---|---|---|
| `em` parameter on the conversion request | DevTools, Network tab, request to `googleadservices.com/pagead/conversion/` | only `tv.1~em` with no long hash after it means empty data |
| Customer data terms accepted | GAQL below | `accepted_customer_data_terms` = `false` |
| Match rate | Goals, Summary, the conversion action's Diagnostics tab (about 72 hours after you turn it on) | `LOW` (0% to 15%), `NO_MATCHES`, or `INSUFFICIENT_VOLUME` (fewer than 20 valid pings) |
| Coverage | same report | conversions without any user data field |
| Your system's hash against the tag's hash | terminal, with a test record | different values mean different normalization |
| Orders with a valid email and phone | Shopify or your order system | the ceiling on what the feature can match |

The `em` parameter and the 72-hour delay come from the [tag setup page](https://support.google.com/google-ads/answer/9888145?hl=en); the match rate bands from the [diagnostics report](https://support.google.com/google-ads/answer/11956168?hl=en), both read November 29, 2026.

The terms query is the one the [Google Ads API docs](https://developers.google.com/google-ads/api/docs/conversions/upload-online) give:

```sql
SELECT customer.id,
       customer.conversion_tracking_setting.accepted_customer_data_terms
FROM customer
```

And a reference hash takes one terminal command, with an already-normalized test email:

```bash
printf '%s' 'jane.doe@example.com' | shasum -a 256
```

If that value doesn't match what your server sends as `sha256_email_address` for the same record, the gap is in your normalization, not at Google.

## How do you fix enhanced conversions?

In order of what the error costs.

1. **Normalize in one place, on the server.** Lowercase, trimmed whitespace, the Gmail rule from the [Data Manager API](https://developers.google.com/data-manager/api/devguides/concepts/formatting), phone with `+1` and area code. Normalizing once in the tag and again in the CRM produces two hashes for one customer.
2. **Send the order number as the transaction ID.** For API enhancements, Google Ads uses the tag's transaction ID to match each `order_id` to its conversion ([Google Ads API](https://developers.google.com/google-ads/api/docs/conversions/upload-online)); in the Data Manager API, `transactionId` is "Required for events sent as an additional data source for tag conversions" ([reference](https://developers.google.com/data-manager/api/reference/rest/v1/events/ingest)).
3. **Wire the banner to `ad_user_data`.** If the banner records the choice but never updates consent mode, the tag acts on the default. It's the same mechanism that splits [modeled from observed data in GA4](https://precisian.io/blog/en/posts/consent-mode-modeled-data/).
4. **Make the data available when the tag fires.** With PayPal, Klarna, or Afterpay redirects, buyers may never come back to the confirmation page, and a tag that depends on it [never fires](https://precisian.io/blog/en/posts/redirect-payments-break-ga4-purchase/). For those orders, a server-side upload inside the API window covers what the browser missed.
5. **Send more than one identifier.** The diagnostics report itself recommends sending address and phone on top of email to raise coverage and match rate ([diagnostics](https://support.google.com/google-ads/answer/11956168?hl=en)).
6. **For leads, store the form's email and `gclid` in the CRM.** When the deal closes, the import uses the same hash. Without the stored `gclid`, you're left with person matching only.

The design mirrors the [Meta Conversions API](https://precisian.io/blog/en/posts/meta-conversions-api-limits/): server and browser send the same conversion, and a shared identifier keeps it from counting twice.

## What do Google's policies require of this data?

Google writes the requirements into its customer data policies, which cover enhanced conversions for web and for leads. Advertisers must "disclose to customers that you share their information with third-parties to perform ad measurement services on your behalf," "obtain customer consent for such third-party sharing and use where legally required," and comply with applicable data protection and privacy laws ([Customer data policies](https://support.google.com/adspolicy/answer/7475709?hl=en), read November 29, 2026). The same policy bars conversions in sensitive categories, including health and prescription drugs, negative financial status, and religion, and adds Google's EU User Consent Policy "to the extent applicable."

In enhanced conversions, the hash exists to be matched to a person, a Google account, and that fact belongs in any legal review of the setup. Which privacy law applies to your store, and what it requires for that sharing, is a question for your counsel, and this article doesn't answer it. If you sell into Brazil, the LGPD adds its own rules, covered in [LGPD and AI](https://precisian.io/blog/en/posts/lgpd-ai-customer-data/).

## When can't enhanced conversions be fixed?

In five situations, and no tag change helps with any of them.

- **The buyer isn't signed into Google with the same email.** Matching depends on signed-in accounts. A customer who checks out with a work email while browsing signed into a personal account won't match, however clean the hash.
- **Consent was denied.** With `ad_user_data` denied, the hashed data doesn't go out and person matching doesn't happen; what's left is consent mode modeling, which is Google's estimate.
- **The category is sensitive.** Prescription drugs, medical services, or negative financial status are out by policy, not by configuration.
- **The click came in with `gbraid` or `wbraid` instead of `gclid`.** For API enhancements, "Google Ads doesn't support enhanced conversions for web when a click populates the gbraid or wbraid parameter instead of the gclid parameter" ([Google Ads API](https://developers.google.com/google-ads/api/docs/conversions/upload-online)). The difference between the parameters is in [what is gbraid](https://precisian.io/blog/en/posts/what-is-gbraid/).
- **The question is how much you actually sold.** A recovered conversion is still a conversion Google Ads counts. Cancellations, chargebacks, and returns don't leave it on their own, and platform totals still [add up to more than your revenue](https://precisian.io/blog/en/posts/roas-exceeds-actual-revenue/). What the [Google Ads API](https://precisian.io/blog/en/posts/google-ads-api/) returns as `conversions` is Google's count.

That last point is where Precisian works. Precisian doesn't run media: it collects Google Ads, Meta, and LinkedIn data automatically into the client's lake, isolated per client on Precisian's infrastructure, next to Shopify or SAP orders. The semantic layer writes down what counts as a conversion and what counts as a sale, and that's what your AI and BI read, through MCP, API, or a direct BI connection. None of that normalizes your tag's hash. If your only problem is a low match rate, Google's diagnostics report and the formatting rules above will handle it, and Precisian isn't the right answer.

The [first-party data](https://precisian.io/blog/en/posts/first-party-data-ecommerce/) in this story is the email. The conversion recovered by matching is Google's estimate built on it.

## What doesn't this article cover?

It gives no average lift. On the Help Center pages I read, Google publishes no average: it shows your own account's uplift on the impact card, visible for 30 days once the impact becomes available. The only effect figure I found on a Google page is a case study of Tennis Express, a US sports retailer, with Search conversions up 114% year over year in a project that also rebuilt sitewide tagging ([Google Business, enhanced conversions](https://business.google.com/us/privacy/products/enhanced-conversions/), read November 29, 2026). It isn't a forecast for your account.

It doesn't walk through each method's screens, Customer Match, or GA4's user-provided data collection, which have their own Help Center pages.

If your account shows high coverage and low match rate, the first step is hashing one test record in your own system and comparing it with what the tag sends. [See this article's question answered on a real lake](https://precisian.io/en/demo?utm_source=blog&utm_medium=cta&utm_campaign=enhanced-conversions&utm_content=texto), with no contract commitment.
