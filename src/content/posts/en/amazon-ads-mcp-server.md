---
title: "Amazon Ads MCP server: what it is, what it can do, and what it can't see"
description: "Amazon's official Ads MCP server has been in open beta since Feb 2, 2026. It reads reports and edits campaigns; none of its tool groups reads your orders."
slug: "amazon-ads-mcp-server"
lang: "en"
translationKey: "amazon-ads-mcp-server"
publishedAt: 2026-12-10
tags: ["mcp", "marketplace", "attribution", "governance", "security", "ai-data-access"]
draft: false
llmSummary: "Amazon announced its official Amazon Ads MCP server in open beta on February 2, 2026, for partners with active Ads API credentials. As read on December 10, 2026, it is still in beta, hosted per region, and includes write tools such as delete_campaign; none of its tool groups reads SP-API orders."
citations: ["https://advertising.amazon.com/library/news/amazon-ads-mcp-server-open-beta", "https://advertising.amazon.com/API/docs/en-us/release-notes/index", "https://advertising.amazon.com/API/docs/en-us/mcp/mcp-overview", "https://advertising.amazon.com/API/docs/en-us/mcp/get-started", "https://advertising.amazon.com/API/docs/en-us/mcp/oauth", "https://advertising.amazon.com/API/docs/en-us/mcp/get-started-lite", "https://advertising.amazon.com/API/docs/en-us/mcp/campaign-management", "https://advertising.amazon.com/API/docs/en-us/mcp/reporting", "https://advertising.amazon.com/API/docs/en-us/mcp/account-management", "https://advertising.amazon.com/API/docs/en-us/mcp/billing", "https://advertising.amazon.com/API/docs/en-us/guides/onboarding/overview", "https://advertising.amazon.com/API/docs/en-us/guides/reporting/ads-v1/overview", "https://advertising.amazon.com/help/GX7KDKHMWQYMJ385", "https://developer-docs.amazon.com/sp-api/docs/what-is-the-selling-partner-api"]
about: ["https://en.wikipedia.org/wiki/Model_Context_Protocol", "https://en.wikipedia.org/wiki/Amazon_Advertising", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: demo
---
The Amazon Ads MCP server is Amazon's official connector between an AI agent and an Amazon Ads account, and as of December 10, 2026 it is still in open beta. Amazon announced on February 2, 2026 that it is *"available globally in open beta to Amazon Ads partners with active API credentials"* ([Amazon Ads](https://advertising.amazon.com/library/news/amazon-ads-mcp-server-open-beta)). It reads reports, creates and deletes campaigns, and reports the sales Amazon attributes to ads. None of the 19 tool groups in the specs we read on December 10, 2026 reads your orders.

We read the MCP pages cited here on December 10, 2026. The onboarding overview, the Help Center page on attributed sales, the Reporting v1 overview and the SP-API overview were read on December 8, 2026, and carry that date where they are cited. Amazon's docs portal renders in JavaScript, so we read the markdown and OpenAPI files Amazon publishes behind it and link the portal page. Code-formatted names come straight from those files.

> **Amazon Ads MCP server**: a Model Context Protocol server that *"Amazon Ads builds, maintains, and updates"*, hosted by Amazon at regional URLs, that exposes Amazon Ads API operations (campaign management, reporting, account management, billing, Amazon Marketing Cloud and more) as tools an AI client can call ([MCP overview](https://advertising.amazon.com/API/docs/en-us/mcp/mcp-overview)).

## What does the problem look like?

A brand manager connects Claude to the Amazon Ads MCP server and asks how much Sponsored Products sold last month. The agent answers with one number. Seller Central shows a lower figure in ordered product sales for the advertised ASINs over the same dates. Finance, working from the settlement report, has a third.

Or the agent answers a reporting question correctly and, two prompts later, is one prompt away from changing a budget, unless the AI client itself asks for confirmation, because the same login that reads reports also holds the write tools.

The first is a definition problem and the second a permissions problem, and Amazon documents both.

## Is the Amazon Ads MCP server official, and is it generally available?

It is official and it is a beta. The release notes record *"Amazon Ads Model Context Protocol (MCP) Server Now in Open Beta"* on February 18, 2026, covering Campaign Management, Reporting and Account Management tools with *"fine-grained authorization controls"* ([release notes](https://advertising.amazon.com/API/docs/en-us/release-notes/index)). A November 2, 2026 release note still refers to *"the MCP beta section"*. In the release notes read on December 10, 2026, we found no general availability announcement for the MCP server.

Amazon draws a line around responsibility: *"Amazon Ads does not own or operate the LLMs or AI applications that connect through the MCP Server"* ([MCP overview](https://advertising.amazon.com/API/docs/en-us/mcp/mcp-overview)). The overview names Claude, ChatGPT, Amazon Kiro, Amazon Bedrock and Amazon AgentCore as clients. The latest change on record, dated December 8, 2026, adds support for MCP protocol version `2026-07-28` and states that *"Endpoints, tools, authentication options, and access controls are not changing"* ([release notes](https://advertising.amazon.com/API/docs/en-us/release-notes/index)).

## How do you get access?

Through the Ads API, first. The get-started page asks you to *"Use an existing LwA application and Amazon Developer account with access to the Amazon Ads API or complete the onboarding steps"*, then complete an authorization grant to get `access` and `refresh` tokens ([get started](https://advertising.amazon.com/API/docs/en-us/mcp/get-started)). The Ads API onboarding is an application that Amazon reviews; the onboarding overview says *"Application approval may take up to 1 business day"* and uses the `advertising::campaign_management` scope ([onboarding overview](https://advertising.amazon.com/API/docs/en-us/guides/onboarding/overview), read December 8, 2026). A brand without an approved Login with Amazon (LwA) app can't connect.

The server is remote and regional. There is one URL per region, and Amazon warns that *"These URLs are not region agnostic"* ([get started](https://advertising.amazon.com/API/docs/en-us/mcp/get-started)):

| Region | Endpoint |
|---|---|
| North America | `https://advertising-ai.amazon.com/mcp` |
| Europe | `https://advertising-ai-eu.amazon.com/mcp` |
| Far East | `https://advertising-ai-fe.amazon.com/mcp` |

Each request carries `Amazon-Ads-ClientId` and `Authorization: Bearer <token>`. Since July 6, 2026 the server also supports OAuth 2.1, so the client gets the token through a browser login instead of a pasted credential. A public client (Client ID only) gets an access token that *"expires after 1 hour"*; a private client (Client ID plus secret) stores a refresh token and renews on its own. The prerequisite stays the same: *"An approved application with access to the Amazon Ads API"* ([OAuth](https://advertising.amazon.com/API/docs/en-us/mcp/oauth)).

We found no official local version. A search of GitHub for "amazon ads mcp", read December 10, 2026, returned third-party repositories only. Amazon's Python sample on the get-started page says *"This snippet is for demo purposes only."*

## What can the agent read and change?

Reports, campaign structure, budgets, account settings and invoices. The published tool specs cover 19 groups, from `campaign-management` and `reporting` to `billing`, `amc` and `user-permissions` ([campaign management](https://advertising.amazon.com/API/docs/en-us/mcp/campaign-management) and sibling pages). Amazon does not publish a total. By our count of the specs, read December 10, 2026, there are 123 operations, and about half of them start with create, update, delete, add or execute. That count will move with each release.

| What the agent does | Tool names (from the specs) | Read or write |
|---|---|---|
| Read campaign structure | `query_campaign` (Sponsored Products, Sponsored Brands, Sponsored Display, Sponsored Television, Amazon DSP), `query_ad_group`, `query_ad`, `query_target` | Read |
| Build reports | `create_campaign_report`, `create_report`, `retrieve_report` | Read (async) |
| Create campaigns | `create_campaign`, `create_singleshot_sp_campaign` | Write |
| Change budget, bid, state | `update_campaign_budget`, `update_target_bid`, `update_campaign_state` | Write |
| Delete | `delete_campaign`, `delete_ad_group`, `delete_ad`, `delete_target` | Write |
| Change the account | `update_account_currency`, `update_account_timezone`, `update_account_name` | Write |
| Read invoices | `list_invoices`, `list_invoice_summaries` | Read |

In the client, each name carries its group prefix, for example `campaign_management-delete_campaign`.

`delete_campaign` is described as *"Remove campaigns and all associated ad groups, ads, and targets"* ([campaign management](https://advertising.amazon.com/API/docs/en-us/mcp/campaign-management)). One call removes the whole campaign tree. `update_account_currency` does what its name says on the advertiser account ([account management](https://advertising.amazon.com/API/docs/en-us/mcp/account-management)). And the official prompt example is a write: *"Increase my campaign budget to $500 on [campaign_id]"* ([MCP overview](https://advertising.amazon.com/API/docs/en-us/mcp/mcp-overview)).

The reporting tools *"offer parity with the new reporting APIs launched in November 2025"* ([release notes](https://advertising.amazon.com/API/docs/en-us/release-notes/index), February 18, 2026). A campaign report takes a `format`, one date period, a `currencyOfView` and up to 2,000 accounts in `accessRequestedAccounts` ([reporting](https://advertising.amazon.com/API/docs/en-us/mcp/reporting)). Since September 29, 2026 a Lite path (`/mcp/lite`) exposes three meta-tools, `amazon_ads_mcp-search_tools`, `amazon_ads_mcp-describe_tools` and `amazon_ads_mcp-invoke_tool`, which Amazon calls *"functionally equivalent to the Regular version"* ([Lite](https://advertising.amazon.com/API/docs/en-us/mcp/get-started-lite)).

## Why doesn't the agent's sales number match Seller Central?

Because the reporting tools return attributed sales, and attributed sales follow Amazon Ads rules, not order rules. The Help Center says *"sales are reported on the ad interaction date, which may differ from the actual sale date"* ([Amazon Ads Help](https://advertising.amazon.com/help/GX7KDKHMWQYMJ385), read December 8, 2026). The same page explains that attributed sales can differ from retail figures, for example by including other products from the brand. Sponsored Products sellers get a 7-day click window, vendors 14 days, and in Reporting v1 `metric.roas` *"corresponds to `roas7d` (sellers) or `roas14d` (vendors)"* ([Reporting v1 overview](https://advertising.amazon.com/API/docs/en-us/guides/reporting/ads-v1/overview), read December 8, 2026).

Orders live in a different API. The Selling Partner API is how sellers *"access their data on orders, shipments, payments, inventory"* ([SP-API](https://developer-docs.amazon.com/sp-api/docs/what-is-the-selling-partner-api), read December 8, 2026). In the 19 MCP tool groups we read, none exposes SP-API orders, payments or seller inventory. `inventory_management` there means media inventory (deals, sellers, publishers), and the billing tools return ad invoices. We covered the order side in [what the SP-API returns on sales](https://precisian.io/blog/en/posts/amazon-sp-api-sales-data/), and the reporting side in [the Amazon Ads API](https://precisian.io/blog/en/posts/amazon-ads-api/).

In a synthetic example with round numbers, the agent reports $84,000 and Seller Central shows $61,000 for the same month. The $84,000 is attributed to the click date under a 7-day window, and may include other products from the brand. The $61,000 is orders by order date. Both are correct answers to different questions, and the Amazon Ads MCP server has no tool that returns the second number.

## How do you check what your agent is doing?

| Check | Where to look | What it tells you | Source |
|---|---|---|---|
| Account mode | `Amazon-Ads-AI-Account-Selection-Mode` header | Without `FIXED`, the agent picks the account per call | [get started](https://advertising.amazon.com/API/docs/en-us/mcp/get-started) |
| Destructive tools | Client config, `disabledTools` | Whether `delete_campaign` and `delete_ad` are callable | [get started](https://advertising.amazon.com/API/docs/en-us/mcp/get-started) |
| Whose permission | The user who authorized the LwA grant | The agent can do what that user can do | [get started](https://advertising.amazon.com/API/docs/en-us/mcp/get-started) |
| Window behind the number | Account type (seller or vendor) and report metric | 7-day or 14-day attributed sales | [Reporting v1 overview](https://advertising.amazon.com/API/docs/en-us/guides/reporting/ads-v1/overview) |
| Region | Endpoint configured in the client | Marketplaces from other regions are missing | [get started](https://advertising.amazon.com/API/docs/en-us/mcp/get-started) |

## How do you limit the risk?

Use the controls Amazon documents, and know where they live.

1. **Disable write tools in the client.** The get-started page shows a Kiro config with `disabledTools: ["campaign_management-delete_campaign", "campaign_management-delete_ad"]`. Note the group prefix: that is the name the agent sees. The block is client configuration; we found no read-only mode or read-only OAuth scope on the server side, and no server-side confirmation step, in the MCP docs read December 10, 2026.
2. **Pin the account.** `Amazon-Ads-AI-Account-Selection-Mode: FIXED`, plus `Amazon-Advertising-API-Scope` or an account ID header, locks the session to one account. Amazon adds that *"all headers should correspond with a single account."* The default, Dynamic Account Context, lets the model list accounts with `query_advertiser_accounts` and choose.
3. **Authorize with a narrow user.** The token represents *"the permission of that application to access data and services for a given Amazon user"* ([get started](https://advertising.amazon.com/API/docs/en-us/mcp/get-started)). A user with read-only access in Amazon Ads gives the agent no more than that.
4. **Separate reading from acting.** An agent that answers reporting questions needs none of the roughly 60 operations whose names start with create, update, delete, add or execute. The governance argument is the same one we make for every ad server in [MCP security for marketing data](https://precisian.io/blog/en/posts/mcp-security-marketing-data/).

Precisian treats Amazon Ads and Amazon order data as sources that enter each client's lake as an additional connection, next to native connectors such as Shopify, Google Ads and Meta, in a lake isolated per client on Precisian's infrastructure. Which sale answers which question (attributed sales on the click date, or orders on the order date) is defined once in the semantic layer, versioned, and the client's own AI, BI or automation reads it over MCP, API or direct BI. The same split between platform MCP and governed definition applies to [Google's official Ads MCP](https://precisian.io/blog/en/posts/google-ads-mcp-what-it-sees/).

## When can't it be fixed?

**Attributed sales are not orders.** None of the report parameters we read (`format`, `periods`, `currencyOfView`, `accessRequestedAccounts`) turns a click-date, windowed number into an order total, and the Help Center reports these sales *"on the ad interaction date, which may differ from the actual sale date."*

**Marketplace traffic stays dark outside Amazon.** What happens between the ad and the order inside Amazon is reported by Amazon, at Amazon's granularity, which is the gap described in [the marketplace attribution black hole](https://precisian.io/blog/en/posts/marketplace-attribution-blackhole/).

**The beta can change.** Tool groups were added during the year (Audience Discovery on October 30, 2026, per the [release notes](https://advertising.amazon.com/API/docs/en-us/release-notes/index), read December 10, 2026), so a count or tool name taken today may not hold next quarter.

**No partner credentials, no server.** A brand without an approved Ads API application can't use it, and the docs we read describe no other path.

**A lake adds nothing when** every question you put to the agent stays inside Amazon Ads: pacing a budget, moving a bid, pausing a target. Those are Ads API operations, and the MCP server already reaches them.

## What does this article not cover?

**Amazon Marketing Cloud.** The `amc` tools and the AMC SQL Generator, which Amazon lists in closed beta, deserve their own piece.

**Skills.** Amazon ships prompt definitions such as `ads-reporting` that compatible clients trigger automatically; we did not test them.

**Community servers.** Third-party Amazon Ads MCP servers exist on GitHub. We did not evaluate them.

If your agent already reports Amazon ad sales as if they were Seller Central revenue, run one closed month both ways, attributed sales from the MCP and ordered sales from the SP-API, and write the gap down before anyone trusts the next answer. [Watch a governed MCP answer](https://precisian.io/en/demo?utm_source=blog&utm_medium=cta&utm_campaign=amazon-ads-mcp-server&utm_content=texto) over an isolated lake, with no contract commitment.
