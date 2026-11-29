---
title: "What is gbraid? The Google Ads iOS parameter, and how it differs from wbraid"
description: "gbraid is Google Ads' aggregate click ID for iOS. It measures a campaign, not a person: without a gclid, imports ignore email and phone sent with it."
slug: "what-is-gbraid"
lang: "en"
translationKey: "what-is-gbraid"
publishedAt: 2026-11-29
tags: ["tracking", "attribution", "integration", "privacy"]
draft: false
llmSummary: "gbraid is a Google Ads URL parameter introduced in May 2021 to measure iOS 14.5+ clicks without a gclid. It measures conversions in a non-unique way, like a campaign ID, with no link to a user. wbraid covers the app-to-web path (Google Ads Help, accessed Nov 29, 2026)."
citations: ["https://support.google.com/google-ads/answer/16297842", "https://support.google.com/google-ads/answer/3095550", "https://support.google.com/google-ads/answer/10417364", "https://support.google.com/analytics/answer/11367152", "https://support.google.com/analytics/answer/16479993", "https://developers.google.com/google-ads/api/docs/conversions/upload-clicks", "https://developers.google.com/google-ads/api/reference/rpc/v26/ConversionUploadErrorEnum.ConversionUploadError", "https://developers.google.com/data-manager/api/reference/rest/v1/events/ingest", "https://developers.google.com/app-conversion-tracking/api/privacy-compliant-guide", "https://developers.google.com/tag-platform/security/guides/consent", "https://support.google.com/tagmanager/answer/7549390", "https://developer.apple.com/app-store/user-privacy-and-data-use/"]
about: ["https://en.wikipedia.org/wiki/Google_Ads", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: newsletter
---
`gbraid` is a URL parameter Google Ads adds to iOS 14.5+ clicks, formatted as `&gbraid=xyz`, so advertisers can measure ad results without a `gclid` ([Google Ads Help](https://support.google.com/google-ads/answer/10417364), accessed November 29, 2026). It measures the campaign, not the person: Google says the value isn't linked to individual users or events. Its sibling, `wbraid`, covers the reverse trip, a click inside an iOS app that lands on a website.

> **gbraid**: "a privacy-preserving identifier used to measure ad performance." Google adds that GBRAID "measures conversions in a non-unique fashion (like Campaign ID) without linking them to individual users or events," and that it "is case sensitive and shouldn't be converted to upper or lower case" ([Google Ads Help: GBRAID URL parameter](https://support.google.com/google-ads/answer/16297842), accessed November 29, 2026).

I wrote this entry with Google's documentation open next to it, all read on November 29, 2026. What trips people up when `gbraid` shows up in their store's URLs is that Google's own pages describe the parameter in two different ways.

## Why does gbraid exist?

Because of App Tracking Transparency (ATT), [Apple's privacy policy](https://developer.apple.com/app-store/user-privacy-and-data-use/) that requires a user's permission before tracking them across apps. According to Google, since ATT took effect on April 26, 2021, Google no longer sends the `gclid` for iOS 14 traffic coming from ads on "a handful of Google apps." For that traffic, "the `&gclid={GCLID}` will not be appended to ad clicks" ([Google Ads Help](https://support.google.com/google-ads/answer/10417364)).

Google answered in two steps, both described on the same page:

- **March 2021: `wbraid`.** `&wbraid={WBRAID}` "will help you attribute conversions back to your ad campaigns and work with conversion modeling" on iOS. To support it, the Google tag, Google Tag Manager and a linked Google Analytics "will set a new first-party cookie on your domains by default" ([Google Ads Help](https://support.google.com/google-ads/answer/10417364)).
- **May 2021: `gbraid`.** It's the parameter "that can help you measure app conversions driven by ad campaigns on iOS," and it "is added to landing page URLs when auto-tagging is enabled for all iOS14.5+ clicks."

The page says it was last updated on March 29, 2023 ([Google Ads Help](https://support.google.com/google-ads/answer/10417364)). It also says `gbraid` "is currently applicable to Search, Shopping, Display, and Performance Max campaigns only." After more than three and a half years without a revision, treat that list as possibly out of date.

## What's the difference between gbraid and wbraid?

The direction of the click. The Google Ads API docs define `gbraid` as "a URL parameter that is present when a user clicks on an ad on the web and is directed to your iOS app," and `wbraid` as the one "present when a user clicks on an ad in an iOS app and is directed to your webpage" ([Google Ads API](https://developers.google.com/google-ads/api/docs/conversions/upload-clicks), last updated November 13, 2026). Analytics Help says the same thing: GBRAID "for web to app measurement," WBRAID "for app to web measurement" ([Analytics Help](https://support.google.com/analytics/answer/11367152)).

| | `gclid` | `gbraid` | `wbraid` |
|---|---|---|---|
| Click path | Any (on iOS 14+, only with consent) | Web to iOS app | iOS app to web |
| Data Manager API definition | "The Google click ID (gclid) associated with this event" | Clicks "associated with app events," iOS 14 onward | Clicks "associated with web events," iOS 14 onward |
| Tied to an individual click | Yes (sometimes to an impression) | No: "non-unique fashion (like Campaign ID)" | Google doesn't say |
| Accepts `user_identifiers` (email, phone) on import | Yes | Only alongside a `gclid` | Only alongside a `gclid` |
| Accepts `cart_data` and custom variables | Yes | Only alongside a `gclid` | Only alongside a `gclid` |
| Carried by `url_passthrough` | Yes | Not on the list | Yes |
| Precedence when several arrive | 1st | 3rd | 2nd |

Sources: [Google Ads Help on GBRAID](https://support.google.com/google-ads/answer/16297842), [Google Ads Help on auto-tagging](https://support.google.com/google-ads/answer/3095550) (the `gclid` is "sometimes" created at impression), the [Google Ads API](https://developers.google.com/google-ads/api/docs/conversions/upload-clicks) (precedence, `user_identifiers`, `cart_data`, custom variables), the [Data Manager API](https://developers.google.com/data-manager/api/reference/rest/v1/events/ingest) (each field's definition) and [Google Tag Platform](https://developers.google.com/tag-platform/security/guides/consent) (the `url_passthrough` list, last updated October 13, 2026). The iOS consent caveat on `gclid` comes from [Analytics Help](https://support.google.com/analytics/answer/11367152). All accessed November 29, 2026. The entry on [what gclid is](https://precisian.io/blog/en/posts/what-is-gclid/) covers the click identifier in depth.

## Why is gbraid in my website's URLs?

Because Google also treats it as a landing page parameter, and here the official pages don't agree. The API definition says "web to app." The iOS 14 page says `gbraid` goes on "landing page URLs" for all iOS 14.5+ clicks, and asks some sites to allow arbitrary URL parameters, "in this case `gbraid=`" ([Google Ads Help](https://support.google.com/google-ads/answer/10417364)).

The Analytics page on aggregate identifiers points the same way. It groups GBRAID with `gad_source` and `gad_campaignid` as parameters that help when Analytics "can't automatically retrieve campaign information from Google advertising platforms using the standard GCLID or DCLID," and asks: "don't remove or block aggregate identifiers from your landing page URL" ([Analytics Help](https://support.google.com/analytics/answer/16479993)). The entry on [what gad_source is](https://precisian.io/blog/en/posts/what-is-gad-source/) covers those two.

And `gbraid` isn't iPhone-only. Google's app attribution guide says that on Android, for users who opted out of ads personalization, "Google may use the gbraid, an aggregate click url parameter, in other scenarios where user-level consent has not been granted" ([Google for Developers](https://developers.google.com/app-conversion-tracking/api/privacy-compliant-guide)).

*None of the pages I read explains why `gbraid` lands on web pages when Google defines it as a web-to-app parameter. What can be stated is what each page says, and all of them say to keep the parameter intact.*

## Why can't gbraid be matched to a user?

Because Google designed it that way. It describes GBRAID as measuring "in a non-unique fashion (like Campaign ID)" ([Google Ads Help](https://support.google.com/google-ads/answer/16297842)). Google doesn't describe the calculation behind it. On the same iOS traffic, Analytics Help says GA4 reporting "will use modeled conversions" ([Analytics Help](https://support.google.com/analytics/answer/11367152)). The piece on [consent mode and modeled data](https://precisian.io/blog/en/posts/consent-mode-modeled-data/) shows how Google fills that gap.

The consequence shows up in conversion imports. Per the [Google Ads API](https://developers.google.com/google-ads/api/docs/conversions/upload-clicks), when `gbraid` or `wbraid` is sent without a `gclid`:

- Google Ads ignores the `user_identifiers` field. Hashed email and phone don't help in that case.
- Google Ads doesn't support `cart_data` (the basket items) or custom conversion variables.

The API's error list (v26, last updated November 16, 2026) adds one more rule, `ONE_PER_CLICK_CONVERSION_ACTION_NOT_PERMITTED_WITH_BRAID`: "Conversion actions that use one-per-click counting can't be used with gbraid or wbraid parameters" ([Google Ads API](https://developers.google.com/google-ads/api/reference/rpc/v26/ConversionUploadErrorEnum.ConversionUploadError)).

## How does gbraid get back to Google Ads in an offline import?

The same way `gclid` does. Since June 15, 2026, new offline conversion implementations use the Data Manager API instead of the Google Ads API ([Google Ads API](https://developers.google.com/google-ads/api/docs/conversions/upload-clicks)). There, all three identifiers live on the `AdIdentifiers` object, in the `gclid`, `gbraid` and `wbraid` fields. The reference defines `gbraid` as "the click identifier for clicks associated with app events and originating from iOS devices starting with iOS14," and `wbraid` as the same for web events ([Data Manager API](https://developers.google.com/data-manager/api/reference/rest/v1/events/ingest)).

Three rules for whoever builds the import. They come from the Google Ads API documentation for the `ClickConversion` object; if you use the Data Manager API, check whether they hold there too:

1. **Send everything you captured.** "Set every identifier that you captured." When several are present, Google Ads uses `gclid`, then `wbraid`, then `gbraid` ([Google Ads API](https://developers.google.com/google-ads/api/docs/conversions/upload-clicks)).
2. **Don't touch the casing.** The `UNPARSEABLE_GBRAID` error says to "check if your gbraid parameter was not modified" ([Google Ads API, v26](https://developers.google.com/google-ads/api/reference/rpc/v26/ConversionUploadErrorEnum.ConversionUploadError)). A CRM that lowercases text breaks the value.
3. **If you get `GBRAID_WBRAID_BOTH_SET`, send one.** The import guide says "the API accepts any combination of these fields on the same `ClickConversion` object." The v26 error list still carries `GBRAID_WBRAID_BOTH_SET`: "Can't use both gbraid and wbraid parameters. Use only 1 and try again." The two pages contradict each other, and the error is what decides whether the import goes through.

For app conversions, the attribution guide asks you to store the deep link's `gclid` and `gbraid` "for 180 days, or until replaced by another more recent value" ([Google for Developers](https://developers.google.com/app-conversion-tracking/api/privacy-compliant-guide)).

## Where does gbraid get lost before the sale?

In four places, all predictable from the documentation:

- **In a redirect, or on a site that rejects unknown parameters.** That's why Google asks some sites to allow `gbraid=` ([Google Ads Help](https://support.google.com/google-ads/answer/10417364)).
- **When consent is denied.** The `url_passthrough` list, which carries identifiers from page to page in the URL, includes `gclid`, `dclid`, `gclsrc`, `_gl` and `wbraid`. `gbraid` isn't on it ([Google Tag Platform](https://developers.google.com/tag-platform/security/guides/consent)).
- **In the cookie.** The conversion linker page names the `_gcl_aw` and `_gcl_gs` cookies and the `_gcl_ls` local storage key, with no cookie named for `gbraid` ([Tag Manager Help](https://support.google.com/tagmanager/answer/7549390)). Reading the value back from the browser later relies on a cookie Google doesn't name. Store what arrived in the URL.
- **When the sale closes off the page.** A shopper taps your ad on an iPhone, lands on your Shopify store, then calls to place a bulk order or gets invoiced net-30. If the form or the quote request didn't carry `gbraid`, the order lands in your CRM without it. It's the same gap as with [fbclid](https://precisian.io/blog/en/posts/what-is-fbclid/) and [ttclid](https://precisian.io/blog/en/posts/what-is-ttclid/).

## What is gbraid not?

It isn't an iPhone `gclid`. A `gclid` ties a conversion to a click; `gbraid` ties it to a group.

It isn't a person identifier. Google says it isn't linked to users or events, which is why customer data sent with it gets ignored.

It isn't `wbraid`. The two run in opposite directions and follow different `url_passthrough` rules.

It isn't attribution. It's an input to Google's model, which may count the same order Meta and TikTok count, as the piece on [reported ROAS exceeding actual revenue](https://precisian.io/blog/en/posts/roas-exceeds-actual-revenue/) shows.

## When does this start to matter for a store?

When a meaningful share of clicks comes from iPhones and the sale closes away from the confirmation page. In that setup, `gbraid` or `wbraid` may be the only Google Ads trace on the order. If nobody stored it, the conversion arrives with no campaign at all.

The fix is a data-modeling one. `gclid`, `gbraid` and `wbraid` become columns on the order record, in their original casing, and the precedence rule is written down before the first import. At Precisian, that data sits in a per-client isolated lake on our infrastructure, and the precedence rule becomes a versioned definition in the semantic layer instead of logic buried in a spreadsheet.

## What does this article not cover?

It doesn't say why Google puts `gbraid` on website URLs when its own definition says "web to app." The pages don't explain it.

It doesn't say whether `wbraid` is unique per click. I found no statement from Google either way.

It doesn't confirm whether the list of campaign types that support `gbraid` still holds: the page dates from March 2023.

If you buy Google Ads and a large share of your traffic comes from iPhones, the first step is to open a recent order and check whether the `gbraid` or `wbraid` from the landing URL was saved with it. What changed, what broke and what Precisian's research measured lands every two weeks, on Thursdays, in [Precisian's newsletter](https://precisian.io/en/newsletter?utm_source=blog&utm_medium=cta&utm_campaign=what-is-gbraid&utm_content=texto).
