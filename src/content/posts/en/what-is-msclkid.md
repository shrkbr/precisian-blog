---
title: "What is msclkid? The Microsoft Advertising click ID, explained"
description: "msclkid is the 32-character click ID Microsoft Advertising adds to ad URLs. UET stores it for 90 days; GA4 sees Microsoft through UTMs, not msclkid."
slug: "what-is-msclkid"
lang: "en"
translationKey: "what-is-msclkid"
publishedAt: 2026-12-08
tags: ["tracking", "attribution", "consent", "integration"]
draft: false
llmSummary: "msclkid is the Microsoft Click ID: a 32-character GUID that Microsoft Advertising auto-tagging appends to landing page URLs, one per ad click. UET stores it in the _uetmsclkid first-party cookie for 90 days, and offline conversions must be uploaded within 90 days of the click, per Microsoft's docs."
citations: ["https://help.ads.microsoft.com/apex/index/3/en/60000", "https://learn.microsoft.com/en-us/advertising/campaign-management-service/accountproperty?view=bingads-13", "https://help.ads.microsoft.com/apex/index/3/en/53056", "https://help.ads.microsoft.com/apex/index/3/en/56852", "https://learn.microsoft.com/en-us/advertising/campaign-management-service/offlineconversion?view=bingads-13", "https://learn.microsoft.com/en-us/advertising/guides/uet-conversion-api-integration", "https://help.ads.microsoft.com/apex/index/3/en/60119", "https://help.ads.microsoft.com/apex/index/3/en/56762", "https://help.ads.microsoft.com/apex/index/3/en/56841", "https://support.google.com/analytics/answer/10071305?hl=en", "https://support.google.com/google-ads/answer/9744275?hl=en", "https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/fbp-and-fbc/", "https://ads.tiktok.com/help/article/tiktok-click-id?lang=en"]
about: ["https://en.wikipedia.org/wiki/Microsoft_Advertising", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 7
cta: newsletter
---
`msclkid` is the Microsoft Click ID, the parameter Microsoft Advertising auto-tagging appends to your landing page URL on every ad click, as in `www.contoso.com/?msclkid={msclkid}`. Microsoft describes it as "a 32-character GUID that is unique for each ad click" ([Microsoft Advertising API docs](https://learn.microsoft.com/en-us/advertising/campaign-management-service/accountproperty?view=bingads-13), read December 8, 2026). It ties a conversion back to the click that produced it, and it only lives on the landing page unless you store it.

> **msclkid** (Microsoft Click ID): a unique ID that Microsoft Advertising auto-tagging adds to the landing page URL of each ad click. Per Microsoft, the ID "will be included in all subsequent UET events fired whenever the same customer visits your page" ([Microsoft Advertising Help](https://help.ads.microsoft.com/apex/index/3/en/60000)).

Every Microsoft page cited here was read on December 8, 2026. Microsoft's help center renders through JavaScript, so we read the text through the public API the page itself calls; the links point to the public URLs.

## Where does msclkid come from?

From the account-level auto-tagging setting. "Auto-tagging of MSCLKID is enabled by default," and in the API the account property `MSCLKIDAutoTaggingEnabled` is `true` "by default when a new account is created" ([Microsoft Advertising Help](https://help.ads.microsoft.com/apex/index/3/en/60000); [API reference](https://learn.microsoft.com/en-us/advertising/campaign-management-service/accountproperty?view=bingads-13)). In the UI it sits under Campaigns > Settings > Account level options > "Add Microsoft Click ID (MSCLKID) to URLs to allow conversion tracking."

Turning it off doesn't stick if you keep building goals. The API reference says that creating or editing a `DurationGoal`, `EventGoal`, `OfflineConversionGoal`, `PagesViewedPerVisitGoal` or `UrlGoal` sets `MSCLKIDAutoTaggingEnabled` back to `true` automatically ([API reference](https://learn.microsoft.com/en-us/advertising/campaign-management-service/accountproperty?view=bingads-13)).

Two more lines from Microsoft's docs shape how you handle it:

- **One ID per click.** "Multiple clicks on the same ad from the same user will result in multiple click IDs."
- **It exists because cookies fail.** Microsoft says its cookie sometimes "can't be returned due to browser settings (for example, third-party cookie blocking)," and that without auto-tagging "these conversions aren't tracked" ([Microsoft Advertising Help](https://help.ads.microsoft.com/apex/index/3/en/60000)).

## How long does msclkid last?

Ninety days in the cookie, if the cookie gets written. Universal Event Tracking (UET), Microsoft's site tag, stores the ID in a first-party cookie named `_uetmsclkid` on your domain, with a 90-day expiration ([UET FAQ](https://help.ads.microsoft.com/apex/index/3/en/53056)). The same FAQ lists the other UET cookies: `_uetvid` for the anonymous visitor, an optional `_uetuid` for signed-in users, and Microsoft's own `MUID`, which lasts 13 months. UET keeps data for 390 days.

Three things keep that cookie from being written:

- **Consent.** UET Consent Mode has a single parameter, `ad_storage`. With `denied`, "first-party cookies are not read nor written for UET," so `_uetmsclkid` never gets set. If no default is set, UET treats consent as granted ([Microsoft Advertising Help](https://help.ads.microsoft.com/apex/index/3/en/60119)).
- **Your own setting.** `storeConvTrackCookies:false` turns off UET's first-party cookies ([UET FAQ](https://help.ads.microsoft.com/apex/index/3/en/53056)).
- **Blocked cookies.** "The Microsoft Click ID will have '1N' added to the end if cookies are blocked by the browser," per the same FAQ. An ID ending in `1N` in your data means the browser blocked cookies on that visit.

The ID also doesn't travel. "The MSCLKID is only available on the landing page URL and doesn't get carried out when the customer navigates to another page or comes back to the page later" ([Microsoft Advertising Help](https://help.ads.microsoft.com/apex/index/3/en/56852)). If the purchase or the lead form happens three pages later, something has to carry it there.

## How does msclkid get the sale back to Microsoft Advertising?

Through offline conversion import, or through the UET Conversions API. For offline import, Microsoft keeps the requirement short: "All you need are the time, date, Microsoft Click ID, and conversion goal name to get started" ([Microsoft Advertising Help](https://help.ads.microsoft.com/apex/index/3/en/56852)).

The rules that trip people up, from the same page and the `OfflineConversion` API reference:

| Rule | What the docs say |
|---|---|
| Upload deadline | "If a conversion is uploaded more than 90 days after the last click, it will not be imported." |
| Goal window | The conversion also has to fall inside the goal's `ConversionWindowInMinutes` (the docs' example: 30 days = 43200) |
| Waits | Wait 2 hours after creating the goal; allow up to 6 hours to see results; wait an hour after a click before uploading |
| File size | Up to 100,000 rows per upload; times in GMT/UTC through the API |
| Duplicates | "The first instance will be used and the others will be ignored." |
| No click ID | "The MSCLKID is optional when you provide a hashed email address or phone number for enhanced conversions." |

Sources: [Microsoft Advertising Help](https://help.ads.microsoft.com/apex/index/3/en/56852) and [OfflineConversion reference](https://learn.microsoft.com/en-us/advertising/campaign-management-service/offlineconversion?view=bingads-13), read December 8, 2026.

The 90-day upload limit and the goal's conversion window are two separate clocks. A Shopify order that closes on day 40 after the click can be inside the upload limit and outside a 30-day goal window.

For the Conversions API, Microsoft tells you to keep the latest `msclkid` "in a first-party cookie, local storage, or server-side store," with a suggested retention of 90 days, and to send events with `eventTime` within the last 90 days. Each event can carry `adStorageConsent` as `G` or `D`; events marked `D` aren't used "for any advertising purposes, including conversion attribution and retargeting," and events without the field are processed as granted ([UET Conversions API guide](https://learn.microsoft.com/en-us/advertising/guides/uet-conversion-api-integration)).

## How is msclkid different from gclid, fbclid and ttclid?

| | `msclkid` | `gclid` | `fbclid` | `ttclid` |
|---|---|---|---|---|
| Platform | Microsoft Advertising | Google Ads | Meta | TikTok |
| What the docs say | 32-character GUID, unique per ad click | "A URL parameter passed with ad clicks," required for Google Ads website conversion tracking | The Pixel stores the click ID in the `_fbc` cookie; the Conversions API `fbc` value ends with the `fbclid` | Appended to the landing page URL on a TikTok ad click; follows the CTA window set in Attribution Manager |
| Where it's stored | `_uetmsclkid`, first-party, 90 days | Covered in the gclid entry | `_fbc` | Not stated in the doc cited |
| Full entry | This page | [What is gclid](https://precisian.io/blog/en/posts/what-is-gclid/) | [What is fbclid](https://precisian.io/blog/en/posts/what-is-fbclid/) | [What is ttclid](https://precisian.io/blog/en/posts/what-is-ttclid/) |

Sources: [Microsoft](https://learn.microsoft.com/en-us/advertising/campaign-management-service/accountproperty?view=bingads-13), [Google Ads Help](https://support.google.com/google-ads/answer/9744275?hl=en), [Meta for Developers](https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/fbp-and-fbc/) and [TikTok Ads Help](https://ads.tiktok.com/help/article/tiktok-click-id?lang=en), read December 8, 2026. Google Ads also adds a separate source parameter that confuses people by name; [what is gad_source](https://precisian.io/blog/en/posts/what-is-gad-source/) covers it.

## Does GA4 read msclkid?

We found nothing in Google's documentation saying GA4 reads, classifies or imports `msclkid`. GA4 sees Microsoft Advertising through UTMs. Microsoft has a separate setting, "Auto-tagging of UTM," that adds `utm_source=bing` and `utm_medium=cpc` to Search ads, and `msads` / `cpm` to Audience Ads ([Microsoft Advertising Help](https://help.ads.microsoft.com/apex/index/3/en/56762)). With that setting on, or with manual UTMs on the final URL, that's what lands in your GA4 source/medium report as `bing / cpc`.

When you want Microsoft cost inside GA4, the route is cost data import, which matches on `utm_id`, `utm_source`, `utm_medium` and `utm_campaign`, and the values have to match exactly ([Google Analytics Help](https://support.google.com/analytics/answer/10071305?hl=en)).

That's also why the two conversion numbers don't agree. Microsoft says it "doesn't expose conversion data to any third-party platform," and it counts conversions on the date of the click ([Microsoft Advertising Help](https://help.ads.microsoft.com/apex/index/3/en/56841)). GA4 applies its own attribution and reporting rules to its own events, so the two columns answer different questions.

## What is msclkid not?

It isn't a UTM. It carries no readable campaign name; Microsoft resolves the click on its side.

It isn't a person identifier. It identifies one click, and the same shopper clicking twice gets two IDs.

It isn't what GA4 uses for Microsoft traffic. GA4 reads the UTMs.

It isn't a guarantee of attribution. With consent denied, cookies blocked or the ID lost after the landing page, the click still happened and the conversion still may not match.

## When does this start to matter for a store?

When Microsoft Advertising spend is large enough that someone asks whether it pays, and the sale doesn't close on the page where UET fires: phone orders, quotes, or B2B accounts on net terms. In those cases the `msclkid` has to be saved with the lead or the order, as its own field, and sent back within the 90-day upload limit ([Microsoft Advertising Help](https://help.ads.microsoft.com/apex/index/3/en/56852)).

The number that decides the account is the paid order matched to its click. Microsoft's conversion column and GA4's both stop short of it. At Precisian, Microsoft Advertising enters the lake as an additional connection, next to the store and GA4 data, in a per-client isolated lake on our infrastructure. The rule for which click gets the order becomes a versioned definition in the semantic layer, and the client's own AI, BI or automation queries it over MCP, API or a direct BI connection.

## What does this article not cover?

It doesn't cover Microsoft's market share, CPCs or how Microsoft Ads performs against Google Ads. We found no primary source for those in Microsoft's documentation.

It doesn't say whether Google's Consent Mode settings carry over to UET. They're separate systems, and we found no Microsoft page that states an equivalence.

It doesn't cover importing campaigns from Google Ads into Microsoft, which moves campaign settings, not GA4 data.

If your Microsoft Advertising leads close by phone or by quote, the first step is to check whether the `msclkid` reaches the order record or dies on the landing page. What changed, what broke and what Precisian's research measured lands every two weeks, on Thursdays, in [Precisian's newsletter](https://precisian.io/en/newsletter?utm_source=blog&utm_medium=cta&utm_campaign=what-is-msclkid&utm_content=texto).
