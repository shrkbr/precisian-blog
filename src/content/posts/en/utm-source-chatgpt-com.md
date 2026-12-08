---
title: "What is utm_source=chatgpt.com? What it tracks from ChatGPT, and what it misses"
description: "utm_source=chatgpt.com is the UTM ChatGPT adds to links from its search results. It tags the click only, and it reaches GA4 with no utm_medium."
slug: "utm-source-chatgpt-com"
lang: "en"
translationKey: "utm-source-chatgpt-com"
publishedAt: 2026-12-08
tags: ["tracking", "ga4", "attribution", "ai-data-access"]
draft: false
llmSummary: "utm_source=chatgpt.com is the parameter ChatGPT appends to links from its search results, per OpenAI's publisher FAQ (archived October 4, 2026). It carries no utm_medium, and in GA4 manual UTMs take precedence over the referrer, which the AI Assistant channel uses to recognize ChatGPT."
citations: ["https://web.archive.org/web/20261004224023/https://help.openai.com/en/articles/12627856-publishers-and-developers-faq", "https://help.openai.com/en/articles/20001371-chatgpt-atlas-retirement", "https://developers.openai.com/api/docs/bots", "https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt", "https://support.google.com/analytics/answer/9756891?hl=en", "https://support.google.com/analytics/answer/9164320?hl=en", "https://support.google.com/analytics/answer/11242841?hl=en", "https://support.google.com/analytics/answer/10917952?hl=en", "https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview"]
about: ["https://en.wikipedia.org/wiki/UTM_parameters", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 7
cta: newsletter
---
`utm_source=chatgpt.com` is the parameter ChatGPT appends to links that leave its search results, so the destination site can tell where the visit came from. OpenAI wrote that "ChatGPT automatically includes the UTM parameter utm_source=chatgpt.com in referral URLs, enabling clear tracking and analysis of inbound traffic from ChatGPT search results" ([Publishers and Developers FAQ, archived October 4, 2026](https://web.archive.org/web/20261004224023/https://help.openai.com/en/articles/12627856-publishers-and-developers-faq), read December 8, 2026). It tags a click, so an answer nobody clicks never shows up.

> **utm_source=chatgpt.com**: a campaign parameter that, per OpenAI, ChatGPT adds to referral URLs from ChatGPT search results. It sets the source only, with no `utm_medium` or `utm_campaign`, and it identifies a visit that arrives through a click.

The official page that documented the parameter, the only one we found, is gone. The "Publishers and Developers" FAQ lived in the help collection for ChatGPT Atlas, OpenAI's browser. As of December 8, 2026, that URL redirects to a notice that "ChatGPT Atlas has been retired and no longer receives updates" ([OpenAI Help](https://help.openai.com/en/articles/20001371-chatgpt-atlas-retirement)). The quote above comes from the Wayback Machine copy. We read OpenAI's current pages on crawlers and on search and found no other mention of the parameter.

## What did OpenAI document about utm_source=chatgpt.com?

Two sentences, both in the archived FAQ. The first defines the parameter (quoted above). The second sets a condition: "Publishers who allow OAI-SearchBot to access their content can track referral traffic from ChatGPT using analytics platforms such as Google Analytics."

That condition is about the crawler. OpenAI's bot documentation says `OAI-SearchBot` "is used to surface websites in search results in ChatGPT's search features," and that sites opted out of it "will not be shown in ChatGPT search answers, though can still appear as navigational links" ([OpenAI, bots](https://developers.openai.com/api/docs/bots), read December 8, 2026). A robots.txt change takes about 24 hours to apply, per the same page. Block the bot and your store drops out of ChatGPT search answers (it can still show up as a navigational link), so the click that would carry the parameter gets rarer.

What OpenAI doesn't document, so we don't claim it: when ChatGPT started adding the parameter, whether it appears on every link (including outside search), whether the mobile app keeps it, and whether ChatGPT sends a `Referer` header.

## How does a utm_source=chatgpt.com visit show up in GA4?

GA4 has had a default channel for AI assistants since May 13, 2026. The release note calls it "New AI Assistant traffic measurement" ([GA4 release notes](https://support.google.com/analytics/answer/9164320?hl=en)). Google's channel group definitions describe AI Assistant as "the channel by which users arrive at your site from sources like ChatGPT, Gemini, Deepseek, Copilot, or Grok," and say it "excludes Google's AI Overviews and AI Mode," which count as Organic Search ([Google Analytics Help](https://support.google.com/analytics/answer/9756891?hl=en), read December 8, 2026).

The channel rule has two ways in. A session lands in AI Assistant when "the medium exactly matches 'ai-assistant'," or when the referrer matches GA4's list of AI assistants, in which case GA4 itself sets the medium to `ai-assistant` and the campaign to `(ai-assistant)`. Neither path is triggered by `utm_source=chatgpt.com` on its own.

UTM precedence decides the outcome. Google says the referrer "may set dimensions when no other campaign or traffic source fields have been set," and that with UTMs present, "the values of the custom-campaign parameters map directly to the dimensions in reports" ([Google Analytics Help](https://support.google.com/analytics/answer/11242841?hl=en)). And "missing UTM parameters will result in (not set) values" ([Google Analytics Help](https://support.google.com/analytics/answer/10917952?hl=en)).

Put the three pages together and a visit carrying `utm_source=chatgpt.com` with no `utm_medium` tends to show up as `chatgpt.com / (not set)` in source/medium. If the medium isn't `ai-assistant`, the AI Assistant rule can't match on it, and the session may land in Unassigned, the value GA4 uses "when there are no other channel rules that match the event data." That is our reading of Google's docs, not Google's words. Check your own property: in the Traffic acquisition report, switch the dimension to "Session source / medium," filter for `chatgpt.com`, and look at which default channel group those sessions sit in.

## How is utm_source=chatgpt.com different from GA4's AI Assistant channel?

| | `utm_source=chatgpt.com` | GA4 AI Assistant channel |
|---|---|---|
| Created by | ChatGPT, in the link URL | GA4, when it classifies the session |
| Based on | A parameter in the URL | Medium `ai-assistant`, or a referrer on GA4's assistant list |
| Covers | Clicks from ChatGPT search results | ChatGPT, Gemini, Deepseek, Copilot, Grok and others on the list |
| Current documentation | Only OpenAI's archived FAQ | Google's live channel group page |
| Where you see it | Session source: `chatgpt.com` | Default channel group: AI Assistant |
| Includes AI Overviews and AI Mode | No | No (they count as Organic Search) |

Sources: [OpenAI's archived FAQ](https://web.archive.org/web/20261004224023/https://help.openai.com/en/articles/12627856-publishers-and-developers-faq) and [GA4 channel groups](https://support.google.com/analytics/answer/9756891?hl=en), read December 8, 2026.

The two signals overlap, and one can hide the other. Filter only on the AI Assistant channel and you can miss the sessions that arrived tagged by the UTM. Filter only on source `chatgpt.com` and you miss Gemini and Copilot. Read both, and dedupe before you add them up.

## What does utm_source=chatgpt.com miss?

The parameter measures a click. Anything that happens without a click, or without the parameter, is invisible to it:

- **Answers with no click.** ChatGPT can use your product page to answer a shopper who never visits your Shopify store. No visit, no parameter, nothing in GA4.
- **The agent reading your page.** `ChatGPT-User` fetches pages when a user asks, and OpenAI says it "is not used for crawling the web in an automatic fashion. Because these actions are initiated by a user, robots.txt rules may not apply" ([OpenAI, bots](https://developers.openai.com/api/docs/bots)). Those fetches land in your server logs. Since it's a server request that doesn't run JavaScript, it shouldn't create a GA4 session; that's a technical inference, not something the docs state.
- **Other assistants.** We found no documentation from Perplexity, Gemini, Copilot or Claude saying they add UTMs to outbound links. GA4 recognizes them by referrer only. Microsoft measures citations instead. The AI Performance report in Bing Webmaster Tools "shows the total number of citations that are displayed as sources in AI-generated answers," not clicks ([Bing Webmaster Blog](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview), February 10, 2026).
- **Copied links and the mobile app.** OpenAI doesn't document what happens to the parameter when someone copies the link or opens the answer in the app.

## What is utm_source=chatgpt.com not?

It isn't a click ID like [`gclid`](https://precisian.io/blog/en/posts/what-is-gclid/). A `gclid` identifies one ad click and goes back to Google Ads in an offline conversion import. `utm_source=chatgpt.com` is fixed text, the same for every visit, and it doesn't tie the visit to a prompt, a conversation or a person.

It isn't a setting OpenAI controls inside your GA4. It arrives like any other UTM, and GA4 handles it under its campaign rules, the same way it treats the tags covered in our [UTM naming convention](https://precisian.io/blog/en/posts/utm-parameters-naming-convention/) guide.

It isn't a cousin of [`srsltid`](https://precisian.io/blog/en/posts/what-is-srsltid/), which Merchant Center adds to product clicks from Google Search. ChatGPT's parameter is fixed text with no identifier.

It isn't an AI visibility metric. It counts people who clicked and arrived with the parameter intact, not how many answers your store appeared in.

## When does this start to matter for a store?

When someone asks "how much revenue did ChatGPT drive?" and the answer comes from a single filter. Whatever a `chatgpt.com` filter returns is the floor: only the clicks that carried the parameter all the way to the landing page. Neither the AI Assistant channel nor the UTM counts the question answered without a click.

It matters even more when the agent does the buying. In [agentic commerce](https://precisian.io/blog/en/posts/agentic-commerce-data/), an order can be placed without any page on your site loading, so there's no UTM, session or channel to read. What's left is the order record in Shopify.

So "is AI selling for us?" needs three sources lined up: GA4 sessions by source and by channel, orders with the source captured at checkout, and a written rule for how each visit counts. At Precisian, those sources land in a per-client isolated lake on our infrastructure, and the rule that defines AI traffic becomes a versioned definition in the semantic layer. The question gets asked by the client's own AI, BI or automation, over MCP or API.

## What does this article not cover?

It doesn't say when ChatGPT started adding the parameter. OpenAI never published a date.

It doesn't say whether ChatGPT sends a referrer. OpenAI doesn't document it, and behavior may differ across browser, app and version.

It doesn't guarantee which channel the session lands in for your property. The GA4 section is a deduction from Google's docs; your own Traffic acquisition report is the proof.

If your GA4 shows `chatgpt.com / (not set)` and nobody knows which channel those sessions roll up into, the first step is to open session source / medium and check the channel group before drawing any conclusion about AI. What changed, what broke and what Precisian's research measured lands every two weeks, on Thursdays, in [Precisian's newsletter](https://precisian.io/en/newsletter?utm_source=blog&utm_medium=cta&utm_campaign=utm-source-chatgpt-com&utm_content=texto).
