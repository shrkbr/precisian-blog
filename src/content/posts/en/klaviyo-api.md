---
title: "Klaviyo API: what the reporting endpoints return, and why it won't match Shopify"
description: "Klaviyo's Reporting API returns campaign and flow revenue for the conversion metric you pick, capped at 225 calls a day. It won't match Shopify net sales."
slug: "klaviyo-api"
lang: "en"
translationKey: "klaviyo-api"
publishedAt: 2026-12-22
tags: ["integration", "attribution", "data-discrepancy", "ecommerce", "pipeline"]
draft: false
llmSummary: "Klaviyo's Reporting API (revision 2026-10-15, read December 17, 2026) requires a conversion_metric_id for campaign and flow reports and allows 225 campaign reports a day. Klaviyo says Shopify subtracts canceled and refunded orders while Klaviyo does not."
citations: ["https://developers.klaviyo.com/en/reference/reporting", "https://developers.klaviyo.com/en/reference/query_campaign_values", "https://developers.klaviyo.com/en/reference/query_flow_values", "https://developers.klaviyo.com/en/reference/query_flow_series", "https://developers.klaviyo.com/en/reference/query_metric_aggregates", "https://developers.klaviyo.com/en/docs/rate_limits_and_error_handling", "https://developers.klaviyo.com/en/docs/authenticate_", "https://developers.klaviyo.com/en/docs/api_versioning_and_deprecation_policy", "https://help.klaviyo.com/hc/en-us/articles/1260804504250", "https://help.klaviyo.com/hc/en-us/articles/11118357030555", "https://help.klaviyo.com/hc/en-us/articles/115005080447"]
about: ["https://en.wikipedia.org/wiki/Klaviyo", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: regua
---
The Klaviyo API reports campaign and flow performance through the Reporting API, `POST /api/campaign-values-reports` and `POST /api/flow-values-reports`, and the revenue it returns is whatever conversion metric you pass in `conversion_metric_id`. Klaviyo defines `conversion_value` as the *"Sum of the value for the provided conversion metric"* ([Reporting API overview](https://developers.klaviyo.com/en/reference/reporting), revision 2026-10-15, read December 17, 2026) and caps campaign reports at 225 calls a day ([Query Campaign Values](https://developers.klaviyo.com/en/reference/query_campaign_values)). That number matches the Klaviyo UI by design. It doesn't match Shopify net sales.

> **Klaviyo Reporting API**: the set of endpoints Klaviyo built to *"fetch 1:1 matches of campaign, flow, form, or segment performance data shown in the Klaviyo UI"*. It sits beside the Metrics API (`/api/metric-aggregates`), which Klaviyo says does not match the UI.

## What does the mismatch look like?

The retention lead pulls November email revenue from the Klaviyo API into the weekly deck. Finance pulls November net sales from Shopify. Email alone looks too large next to the store total, and the two numbers don't share a definition anyone can point to.

A second version shows up inside the data team. One script hits the Reporting API, another hits the Metrics API for the same Black Friday campaign, and the two totals differ. Nobody changed anything in Klaviyo between runs.

The first gap comes from what Placed Order counts; the second, from which date each API groups by.

## What do the reporting endpoints return?

Totals per campaign, flow, form or segment for a period. The supported report types are `campaign-values-report`, `flow-values-report`, `flow-series-report`, `form-values-report`, `form-series-report`, `segment-values-report` and `segment-series-report` ([Reporting API overview](https://developers.klaviyo.com/en/reference/reporting)). Campaigns have no series report, so a day-by-day campaign trend isn't available from this API.

| Endpoint | Scope | Required inputs | Documented limits |
|---|---|---|---|
| `POST /api/campaign-values-reports` | `campaigns:read` | `statistics`, `timeframe` (max 1 year), `conversion_metric_id` | 1/s burst, 2/m steady, 225/day |
| `POST /api/flow-values-reports` | `flows:read` | same three | 1/s, 2/m, 225/day |
| `POST /api/flow-series-reports` | `flows:read` | same, plus `interval` (`hourly` up to 7 days, `daily` up to 60, `monthly` up to 52 weeks) | 1/s, 2/m, 225/day |
| `POST /api/form-values-reports` | `forms:read` | no `conversion_metric_id` | 1/s, 2/m, 225/day |
| `POST /api/segment-values-reports` | `segments:read` | data unavailable before June 1, 2023 | 1/s, 2/m, 225/day |

Sources: [Query Campaign Values](https://developers.klaviyo.com/en/reference/query_campaign_values), [Query Flow Values](https://developers.klaviyo.com/en/reference/query_flow_values), [Query Flow Series](https://developers.klaviyo.com/en/reference/query_flow_series), revision 2026-10-15.

The `statistics` list for campaigns and flows includes `conversion_value`, `conversions`, `conversion_rate`, `average_order_value`, `revenue_per_recipient`, `recipients`, `delivered`, `opens_unique`, `clicks_unique` and `unsubscribes`, among others. Rates come back as fractions between 0.0 and 1.0. Campaign results group by `campaign_id`, `campaign_message_id` and `send_channel` by default, and `send_channel` filters to `email`, `sms`, `push-notification` or `whatsapp`.

Two details trip up date ranges. A `timeframe` with an explicit `end` rounds up: *"The end time rounds up to include the current hour"*, so a full day needs `23:59:59`. And the [attribution article](https://help.klaviyo.com/hc/en-us/articles/1260804504250) says send-date reports group by the day of the send, in the account's time zone.

## Why is Klaviyo revenue a parameter?

Because the report has no revenue until you name the metric. `conversion_metric_id` is required for campaign and flow reports, and Klaviyo describes it as *"the metric ID for Placed Order"* in its example ([Reporting API overview](https://developers.klaviyo.com/en/reference/reporting)). The formulas follow from it:

| Statistic | Klaviyo's formula |
|---|---|
| `conversion_value` | *"Sum of the value for the provided conversion metric"* |
| `conversions` | *"Count of events for the provided conversion metric"* |
| `average_order_value` | *"Conversion value / Conversion"* |
| `revenue_per_recipient` | *"Conversion value / (Received emails + Received SMS + Received pushes)"* |

Point the same report at Placed Order, then at a fulfillment or custom metric, and `conversion_value` changes while the campaign stays the same. Two scripts that disagree on the metric ID will disagree on revenue, and neither throws an error.

Klaviyo's own example uses Placed Order, and for Shopify stores its [Shopify revenue article](https://help.klaviyo.com/hc/en-us/articles/115005080447) (updated October 26, 2026) defines that metric's `$value` as *"The order total reported by Shopify, including shipping, taxes, and tips, with discounts applied."* The same page adds: *"Shopify subtracts canceled and refunded orders from their revenue calculation, while Klaviyo does not."* And Refunded Order fires on full refunds only: *"Partial refunds do not trigger this event."*

A synthetic example with round numbers: Klaviyo attributes $50,000 of Placed Order value to November campaigns. Orders worth $4,000 of that are later canceled or refunded. The Reporting API keeps returning $50,000; in Shopify, the same orders total $46,000 before shipping and tax are even taken out of the comparison.

## Why do two Klaviyo APIs give two numbers?

They group events by different dates. The Reporting API groups by send date and promises to match the UI. The Metrics API's `POST /api/metric-aggregates` groups by when the event happened, and Klaviyo states that its data *"does not match the data reflected in the Klaviyo UI"*, recommending the Reporting API for that purpose ([Reporting API overview](https://developers.klaviyo.com/en/reference/reporting)).

[Query Metric Aggregates](https://developers.klaviyo.com/en/reference/query_metric_aggregates) takes a `metric_id`, `measurements` (`count`, `sum_value`, `unique`), a time filter and an `interval` of `day`, `hour`, `week` or `month`. It needs `metrics:read` and allows 3 requests per second and 60 per minute; we found no published daily limit for it.

Take a synthetic case: a Black Friday email sent November 27 that drives orders through December 2. The Reporting API puts all of that attributed revenue on November 27, the send date. Metric Aggregates puts each Placed Order event on the day the order happened. Both follow their documentation; the Reporting API dates revenue by the send, Metric Aggregates by the order.

Attribution decides which orders count at all. Klaviyo uses *"last touch attribution, assigning 100% of conversion credit to the last eligible interaction"* ([attribution article](https://help.klaviyo.com/hc/en-us/articles/1260804504250), updated October 28, 2026). Default windows for new accounts include 5 days after an email click and 5 days after an email open, so opens count as touches. Attribution can update for up to 5 days after an interaction, and a settings change recalculates history within up to 36 hours, with at most 3 saved changes in 30 days ([attribution settings](https://help.klaviyo.com/hc/en-us/articles/11118357030555)). An export from last week can differ from today's pull of the same week.

## How do you get access, and what do the limits cost you?

Klaviyo's `/api` endpoints take a private API key or OAuth ([authentication guide](https://developers.klaviyo.com/en/docs/authenticate_), updated November 10, 2026). A private key starts with `pk_` and goes in the header `Authorization: Klaviyo-API-Key your-private-api-key`. Keys come as Read-Only, Full Access or Custom, and *"you cannot add a scope to an existing private key"*: a new scope means deleting and recreating the key. For reporting, the scopes are `campaigns:read`, `flows:read`, `forms:read`, `segments:read` and `metrics:read`.

Every request also needs a `revision` header with a date. The current reference revision is `2026-10-15`. Per the [versioning policy](https://developers.klaviyo.com/en/docs/api_versioning_and_deprecation_policy), Klaviyo *"provides developers 2 years to update"* before a revision is retired, and beta revisions carry a `.pre` suffix that shouldn't run in production.

Limits are per account, in fixed burst (1 second) and steady (1 minute) windows, and an overrun returns `HTTP 429` with `Retry-After` ([rate limits](https://developers.klaviyo.com/en/docs/rate_limits_and_error_handling), updated October 13, 2026). OAuth apps get their own quota per install. Integrations on private keys share the account's quota, so a reporting script, a reverse-ETL job and an agency's tool on the same account draw from the same quota.

The 225-a-day ceiling on [campaign reports](https://developers.klaviyo.com/en/reference/query_campaign_values) shapes the extraction. Results come back per campaign and message by default, and list filters accept up to 100 items, so one call can ask for up to 100 campaigns over a `timeframe` of up to a year. A loop that makes one call per campaign hits the daily limit at the 226th campaign.

## How do you diagnose the gap?

| Check | Where | What it tells you |
|---|---|---|
| Conversion metric | `conversion_metric_id` in every script | Two scripts, two revenues |
| API used | Reporting vs. `metric-aggregates` | Send date vs. event date |
| `timeframe` end | the request body | An hour of the next day sneaking in |
| Cancellations and refunds | Shopify orders for the period, by status | Value Klaviyo still counts |
| Attribution settings | Klaviyo settings, change history | Restated history since the last export |
| Key sharing | who else uses the private key | 429s and partial pulls |

Sources: [Reporting API overview](https://developers.klaviyo.com/en/reference/reporting), [Shopify revenue](https://help.klaviyo.com/hc/en-us/articles/115005080447), [attribution settings](https://help.klaviyo.com/hc/en-us/articles/11118357030555).

## How do you fix it?

**Pin the metric ID in config.** One conversion metric per report, stored with the data, so "email revenue" always means the same Placed Order sum.

**Pick one API per question.** The Reporting API when the number has to match what the retention team sees in Klaviyo; Metric Aggregates when you need events by the day they happened.

**Reconcile on orders, not on Klaviyo totals.** Net revenue comes from Shopify after cancellations and refunds. Klaviyo's figure says which messages touched orders. Why platform-reported totals add up to more than the store made is covered in [why your reported ROAS exceeds actual revenue](https://precisian.io/blog/en/posts/roas-exceeds-actual-revenue/), and the Shopify side of the same mismatch is in [why Shopify and GA4 revenue never match](https://precisian.io/blog/en/posts/shopify-ga4-revenue-mismatch/).

**Give reporting its own credential.** An OAuth app or a dedicated key keeps the reporting job from fighting other tools for the account quota.

That reconciliation needs both sources under one set of definitions, which is where Precisian sits. Precisian's Shopify connector is being released, with no announced date. Sources land in a data lake isolated per customer on Precisian's infrastructure, and Klaviyo enters the same lake as a connection through its open API. The semantic layer holds "Klaviyo-attributed Placed Order value" and "Shopify net sales" as separate, versioned definitions, read by the customer's own AI, BI or automation through MCP, the API or a direct BI connection. The same pattern across ad platforms is in [three MCPs, three revenues](https://precisian.io/blog/en/posts/three-mcps-three-revenues/).

## When can't you fix it?

**When the partial refund never reached Klaviyo.** Refunded Order doesn't fire on partial refunds, so order-level reconciliation needs Shopify's refund records.

**When history was restated after you exported it.** A settings change recalculates attribution; the old export and the new report describe different rules.

**When you need a campaign trend.** There's no campaign series report, so a daily campaign curve needs event-level data, grouped by event date, which won't match the UI.

When Precisian is the wrong answer: if Klaviyo is the only channel you report on and nobody holds it against Shopify, the Klaviyo UI already answers the question you're asking.

## What does this article not cover?

It doesn't cover push, WhatsApp or RCS attribution windows: two Klaviyo help pages updated October 28, 2026 list different defaults for push opens (24 hours vs. 5 days) and WhatsApp opens (12 vs. 24 hours), so we don't state one. It doesn't cover the client-side `/client` APIs or writing data to Klaviyo. What Klaviyo's official MCP server exposes to an AI assistant is in [Klaviyo MCP server](https://precisian.io/blog/en/posts/klaviyo-mcp-server/).

Pull last month's campaign report twice, once with Placed Order and once with the metric your finance team would accept, and write down the gap before anyone reads either number. [See this article's question answered on a model retail operation with simulated data](https://precisian.io/en/demo?origem=blog.klaviyo-api.texto), with no contract commitment.
