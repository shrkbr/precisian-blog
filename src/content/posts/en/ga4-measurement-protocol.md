---
title: "GA4 Measurement Protocol: what it is, what it's for, and what it won't fix"
description: "The GA4 Measurement Protocol sends events from your server to /mp/collect. It supplements the tag, and without session_id the source reads (not set)."
slug: "ga4-measurement-protocol"
lang: "en"
translationKey: "ga4-measurement-protocol"
publishedAt: 2026-12-10
tags: ["ga4", "tracking", "integration", "data-discrepancy", "consent"]
draft: false
llmSummary: "The GA4 Measurement Protocol takes server events by POST at /mp/collect, keyed by measurement_id and api_secret. Per Google docs read December 10, 2026, it returns 2xx even for malformed payloads, and an event older than 72 hours is accepted in RELAXED mode with its timestamp reset to 72 hours ago."
citations: ["https://developers.google.com/analytics/devguides/collection/protocol/ga4/", "https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events", "https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference", "https://developers.google.com/analytics/devguides/collection/protocol/ga4/validating-events", "https://developers.google.com/analytics/devguides/collection/protocol/ga4/use-cases", "https://developers.google.com/analytics/devguides/collection/protocol/ga4/verify-implementation", "https://developers.google.com/analytics/devguides/collection/protocol/ga4/troubleshooting", "https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference/events", "https://support.google.com/analytics/answer/9900444", "https://support.google.com/analytics/answer/11198161"]
about: ["https://en.wikipedia.org/wiki/Google_Analytics", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 7
cta: newsletter
---
The GA4 Measurement Protocol is Google Analytics' HTTP interface for sending events from your own server: a `POST` to `https://www.google-analytics.com/mp/collect`, identified by `measurement_id` and authenticated by `api_secret` ([Measurement Protocol reference](https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference), read December 10, 2026). Teams use it for purchases confirmed after the browser is gone. It returns 2xx even when the payload is wrong, so a broken setup looks healthy.

> **GA4 Measurement Protocol**: an HTTP protocol for sending events to Google Analytics from servers and other environments outside the tag, tied to an identifier the tag or SDK already generated: `client_id` on web, `app_instance_id` in an app. Google says it is *"intended to supplement, not replace"* gtag.js, Google Tag Manager and the Firebase SDK ([overview](https://developers.google.com/analytics/devguides/collection/protocol/ga4/)).

We read every Google page cited here on December 10, 2026. Only the events reference shows a last-updated date (September 16, 2026). Names in code format are copied from those pages.

## How does a Measurement Protocol request work?

Two query parameters and a JSON body. The `measurement_id` is the web stream ID, which "usually starts with `G-`" and is not the Stream ID. The `api_secret` is created under Admin > Data streams > your stream > Measurement Protocol API secrets > Create, and Google asks you to rotate it regularly to keep spam out ([sending events](https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events)). The endpoint accepts `POST` only, over HTTPS. A separate host, `https://region1.google-analytics.com/mp/collect`, exists for data you want collected in the EU ([reference](https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference)).

The body carries `client_id` (required on web) and an `events[]` array, each event with a `name` and `params`. A minimal purchase from a US store:

```bash
curl -X POST "https://www.google-analytics.com/mp/collect?measurement_id=G-XXXXXXX&api_secret=YOUR_SECRET" \
  -d '{
    "client_id": "123456789.1765000000",
    "events": [{
      "name": "purchase",
      "params": {
        "session_id": "1765000000",
        "engagement_time_msec": 100,
        "transaction_id": "1042-SHOP",
        "value": 84.00,
        "currency": "USD",
        "items": [{ "item_id": "SKU-77", "price": 42.00, "quantity": 2 }]
      }
    }]
  }'
```

You don't generate the `client_id`. The reference tells you to read it from the tag: `gtag('get')`, GTM's built-in "Analytics Client ID" variable, or the full cookie value. That ID is the join key. Per the overview, geography, device, privacy settings and GBRAID/WBRAID are all pulled from the tag through it ([overview](https://developers.google.com/analytics/devguides/collection/protocol/ga4/)). With no tag and no `device` object, the device defaults to `desktop` on web.

The hard limits sit on the sending-events page: 25 events per request, 25 parameters per event, a body under 130 kB, event names of 40 characters or fewer, and parameter values of 100 characters on a standard property ([sending events](https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events)). The same page says that past 100 million non-conversion requests per hour on one property, the protocol "silently ignores all non-conversion requests for the property for the remainder of the hour."

Time goes in `timestamp_micros`, in microseconds, "not milliseconds." Google resolves it in order: the event's timestamp, then the request's, then the time Google received the hit.

## Why does a successful request still show nothing in reports?

Because the production endpoint doesn't return an error code, even for a malformed payload. The reference says the endpoint "returns a 2xx status code if the HTTP request is received" and "doesn't return an error code if the payload is malformed, or if the data is incorrect or not processed" ([reference](https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference)). A Shopify webhook handler that posts `purchse` instead of `purchase` gets the same 2xx as a correct call, and the response says nothing about the typo.

Validation lives at `/debug/mp/collect`. It returns `validationMessages[]` with `fieldPath`, `description` and a `validationCode` such as `VALUE_INVALID`, `NAME_RESERVED` or `EXCEEDED_MAX_ENTITIES`. Two caveats from that page: validated events never reach reports, and the validator "does not validate `api_secret`" ([validating events](https://developers.google.com/analytics/devguides/collection/protocol/ga4/validating-events)). So a deploy with a mistyped secret can clear every debug check you run in staging. The troubleshooting page adds that secrets are case-sensitive, scoped to one stream, and can be revoked by another user "by mistake" ([troubleshooting](https://developers.google.com/analytics/devguides/collection/protocol/ga4/troubleshooting)).

How long should you wait before calling it broken? In Realtime, "events typically show up within a few seconds" ([verify implementation](https://developers.google.com/analytics/devguides/collection/protocol/ga4/verify-implementation)). Google publishes no processing time specific to the Measurement Protocol. The property-wide figure is "Data processing can take 24-48 hours" ([Analytics Help, data freshness](https://support.google.com/analytics/answer/11198161)).

## Why do server-side events show up as (not set) / (not set)?

The event is missing `session_id`. Google's Analytics Help glossary says it outright: when session-based Measurement Protocol events are reported as "(not set) / (not set)," send the `session_id` parameter with a valid value from the client-side event ([Analytics Help, "Measurement Protocol"](https://support.google.com/analytics/answer/9900444), read December 10, 2026).

Like the client ID, the session ID comes from the tag: `gtag('get')`, GTM's built-in "Analytics Session ID" variable, or the session cookie. Google also asks for `engagement_time_msec` so the event counts in Realtime and engagement metrics ([use cases](https://developers.google.com/analytics/devguides/collection/protocol/ga4/use-cases)).

Two deadlines apply. To inherit the session's attribution, the event must arrive within 24 hours of the session start, with any timestamp falling between the session's start and end ([use cases](https://developers.google.com/analytics/devguides/collection/protocol/ga4/use-cases)). To be processed alongside gtag events at all, it should arrive within 48 hours of the original client-side event; after that it "may not be processed as expected, particularly for … conversion attribution" ([sending events](https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events)).

## What happens to an event older than 72 hours?

Google accepts it and moves its date. Events "can be backdated up to 72 hours." Under `RELAXED`, the default `validation_behavior`, an older event is accepted and its timestamp is overwritten to "72 hours ago." Under `ENFORCE_RECOMMENDATIONS`, it's rejected ([sending events](https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events)). The reference recommends the strict mode for testing and leaving `validation_behavior` unset in production "to minimize the data rejected."

So an ACH or invoice payment that clears on day five lands in GA4 on the wrong date, with no warning. The full mechanics of why redirect payments lose the purchase in the first place are in [redirect payments and your missing GA4 purchase event](https://precisian.io/blog/en/posts/redirect-payments-break-ga4-purchase/).

## How is it different from the site tag and server-side tagging?

All three get events into GA4. They differ in who fires the hit, where the IDs come from, and what happens when the data is bad.

| Criterion | Measurement Protocol | Site tag (gtag.js, GTM web) | Server-side tagging (sGTM container) |
|---|---|---|---|
| Who fires it | Your backend, via `POST` to `/mp/collect` | The visitor's browser | The browser tag, routed through your container |
| Where `client_id` comes from | Read from the tag and stored by you | Created by the tag, kept in a cookie | Passed along from the browser tag |
| Session and source | Only with a valid `session_id`, within 24 h | Recorded by the tag | Follows the container's mechanics |
| Bad payload | Still 2xx; errors only at `/debug/mp/collect` | Not applicable: the tag doesn't use `/mp/collect` | Not applicable to the tag's hits |
| Create/modify event rules | Not triggered | Triggered | Follows the container's mechanics |
| Late events | Up to 72 h; older ones re-dated under `RELAXED` | Not applicable: fires in real time | Not applicable |

Sources: [overview](https://developers.google.com/analytics/devguides/collection/protocol/ga4/), [reference](https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference), [sending events](https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events) and [troubleshooting](https://developers.google.com/analytics/devguides/collection/protocol/ga4/troubleshooting), read December 10, 2026. The troubleshooting page warns that events sent to an sGTM container through its Measurement Protocol client follow the container's mechanics, and that "If you want all the features" of the protocol you should send directly to it. Whether the container is worth running at all is a separate call, covered in [is server-side tagging worth it](https://precisian.io/blog/en/posts/server-side-tagging-worth-it/).

## What isn't the Measurement Protocol?

**A way to run GA4 without the tag.** A headless storefront can post every event from its backend, and the overview allows it, but warns that "only partial reporting may be available" ([overview](https://developers.google.com/analytics/devguides/collection/protocol/ga4/)).

**Subject to your Admin rules.** "Rules for generating or renaming events aren't triggered by events sent with the Measurement Protocol." If your property builds `purchase` out of another event with a create-event rule, the server has to send the final name.

**Your order record.** The `purchase` reference requires `transaction_id` to avoid duplicates and defines `value` as the sum of price times quantity: "Don't include shipping or tax" ([events reference](https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference/events#purchase), updated September 16, 2026). A Shopify order total that includes shipping and sales tax won't equal a GA4 `value` built the way the reference asks, one of the gaps walked through in [why Shopify and GA4 revenue don't match](https://precisian.io/blog/en/posts/shopify-ga4-revenue-mismatch/).

**A consent override.** `consent.ad_user_data` and `consent.ad_personalization` take `GRANTED` or `DENIED`; leave them out and GA4 applies the consent from the same `client_id`'s online interactions ([reference](https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference)).

**A way to read data back.** It only writes. Pulling reports out of GA4 is the Data API's job, covered in [the GA4 Data API](https://precisian.io/blog/en/posts/ga4-data-api/).

## When does this matter for a real business?

When revenue is confirmed somewhere other than the thank-you page. Three US patterns hit this:

- **Redirect and deferred payments.** The shopper leaves for a wallet or a pay-later approval and may never come back to the page that fires `purchase`.
- **Orders confirmed after the session.** A store order your backend marks as paid from a payment webhook, minutes or hours after checkout.
- **Offline closes.** A B2B quote that turns into a signed deal in the CRM days later.

The design the docs allow is the same for all three. At checkout or form submit, store the `client_id` and `session_id` from the tag next to the order or lead. When the backend confirms the sale, send `purchase` through the protocol with those two values and the same `transaction_id` as the order, and stop firing `purchase` from the browser so the sale isn't counted twice.

The windows decide what this recovers ([use cases](https://developers.google.com/analytics/devguides/collection/protocol/ga4/use-cases) and [sending events](https://developers.google.com/analytics/devguides/collection/protocol/ga4/sending-events)). Within 24 hours of session start, the event inherits the session's source. Within 48 hours, it's still processed with the client-side events. Past 72 hours it's stamped three days back. For the CRM deal that closes in week three, the best case is a purchase stamped 72 hours before it arrived, without the session's source; past 48 hours, Google says it may not be processed as expected. That's a reason to measure how many sales close outside each window before trusting GA4's source for them.

GA4 remains the analytics view even when the wiring is right; the order still lives in the store platform and the books. Precisian puts both sides in a data lake isolated per customer, on Precisian's infrastructure, with native connectors for Google Analytics and Shopify, among others. The definition of a "paid order" is written and versioned in the semantic layer, and `transaction_id` is the key that lines GA4's `purchase` up against the order. The customer's own AI, BI or automation queries it through MCP, API or a direct BI connection.

## What does this article not cover?

App sends (`firebase_app_id`, `app_instance_id`), exporting conversions to Google Ads and Campaign Manager 360, and audiences, all of which have their own windows on the [use cases](https://developers.google.com/analytics/devguides/collection/protocol/ga4/use-cases) page. It doesn't cover hashed `user_data` (email, phone, address). And it gives no Measurement Protocol processing time, because Google doesn't publish one.

If server-side purchases from your Shopify webhooks land in GA4 as (not set), check `client_id`, `session_id` and `transaction_id` on the event against the stored order before you touch anything else. What changed, what broke and what Precisian's research measured lands every two weeks, on Thursdays, in [Precisian's newsletter](https://precisian.io/en/newsletter?utm_source=blog&utm_medium=cta&utm_campaign=ga4-measurement-protocol&utm_content=texto).
