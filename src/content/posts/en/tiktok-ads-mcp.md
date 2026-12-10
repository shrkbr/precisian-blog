---
title: "TikTok Ads MCP: what TikTok's official server can read and change in your ad account"
description: "TikTok runs an official, hosted Ads MCP server with about 400 tools that read reports and edit campaigns. Its conversions are TikTok-attributed, not orders."
slug: "tiktok-ads-mcp"
lang: "en"
translationKey: "tiktok-ads-mcp"
publishedAt: 2026-12-10
tags: ["mcp", "attribution", "governance", "security", "ai-data-access", "roas"]
draft: false
llmSummary: "TikTok's official TikTok for Business MCP Server, announced at TikTok World in May 2026, packages about 400 TikTok API for Business endpoints as MCP tools, per TikTok's docs read December 10, 2026. It reads reports and writes campaigns, budgets, audiences and pixels; authorization lasts 30 days."
citations: ["https://business-api.tiktok.com/portal/docs/tiktok-ads-mcp-server/v1.3", "https://business-api.tiktok.com/portal/docs/how-to-connect-to-tiktok-for-business-mcp-server/v1.3", "https://business-api.tiktok.com/portal/docs/available-tools-in-tiktok-for-business-mcp-server/v1.3", "https://business-api.tiktok.com/portal/docs/tiktok-for-business-mcp-server-changelog/v1.3", "https://business-api.tiktok.com/portal/docs/changelog/v2.0", "https://business-api.tiktok.com/portal/docs/authenticate-mcp-server-requests-with-an-api-access-token-in-a-custom-agent/v1.3", "https://business-api.tiktok.com/portal/docs/unavailable-tools-in-the-tiktok-for-business-mcp-server-on-claude-connector-directory/v1.3", "https://business-api.tiktok.com/portal/docs/attribution-window-and-event-count/v1.3", "https://business-api.tiktok.com/portal/docs/create-an-ad-group-reference/v1.3", "https://business-api.tiktok.com/portal/docs/basic-reports-supported-metrics/v1.3", "https://business-api.tiktok.com/portal/docs/api-reference/v1.3", "https://newsroom.tiktok.com/tiktok-world-26-turning-discovery-into-business-growth-with-ai-powered-innovations-vertical-experiences-and-high-impact-brand-solutions?lang=en", "https://ads.tiktok.com/business/en-US/blog/tiktok-agentic-hub-ai-agents-skills-mcp"]
about: ["https://en.wikipedia.org/wiki/Model_Context_Protocol", "https://en.wikipedia.org/wiki/TikTok", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 9
cta: demo
---
TikTok Ads MCP is TikTok's official MCP server for advertising, the "TikTok for Business MCP Server," and it can read your reports and change your campaigns. TikTok's docs say it *"packages approximately 400 TikTok API for Business endpoints as structured, discoverable MCP tools"* ([TikTok Ads MCP Server](https://business-api.tiktok.com/portal/docs/tiktok-ads-mcp-server/v1.3), read December 10, 2026). It is hosted by TikTok, needs no developer app, and reports the conversions TikTok attributes to its own ads.

We read the TikTok pages cited here on December 10, 2026. Two items carry their own date: the supported-metrics page, read December 8, 2026, and the May 2026 announcement date, which comes from the newsroom listing because the article body shows none. Tool names are copied from TikTok's tools table.

> **TikTok for Business MCP Server**: a Model Context Protocol server hosted by TikTok at `business-api.tiktok.com/open_mcp/`, authorized through a TikTok Ads Manager login, that exposes TikTok API for Business v1.3 endpoints (reporting, campaign management, audiences, pixels, finance) as tools an AI client can call ([how to connect](https://business-api.tiktok.com/portal/docs/how-to-connect-to-tiktok-for-business-mcp-server/v1.3)).

## Is there an official TikTok Ads MCP server?

Yes. TikTok announced it at TikTok World in May 2026: *"We're introducing the TikTok Ads Model Context Protocol (MCP) Server"* ([TikTok Newsroom](https://newsroom.tiktok.com/tiktok-world-26-turning-discovery-into-business-growth-with-ai-powered-innovations-vertical-experiences-and-high-impact-brand-solutions?lang=en)). The developer changelog records the product launch in July 2026 ([changelog](https://business-api.tiktok.com/portal/docs/tiktok-for-business-mcp-server-changelog/v1.3)). A TikTok blog post from June 30, 2026 lists it as a connector on Claude, Perplexity, Replit, Snowflake and other platforms ([TikTok for Business](https://ads.tiktok.com/business/en-US/blog/tiktok-agentic-hub-ai-agents-skills-mcp)).

On status, the connection guide says it is *"publicly available to all users, so you can start using it immediately without applying for any additional permissions"* ([how to connect](https://business-api.tiktok.com/portal/docs/how-to-connect-to-tiktok-for-business-mcp-server/v1.3), read December 10, 2026). We did not find the word "beta" on the MCP pages we read. TikTok also runs a separate server for organic content, TikTok Social MCP, which this article does not cover.

## What does the problem look like?

A growth lead at a Shopify brand connects Claude to the server and asks for last week's TikTok ROAS. The agent answers with a purchase count and a ROAS. Shopify shows fewer orders from TikTok traffic for the same week, and nobody can say which attribution window the agent used.

Or someone asks the agent to "pause the weak ad groups and move budget to the winners," and it can, because the reporting tools and the budget tools sit behind the same login.

One is a counting question and the other a permission question, and TikTok's docs answer both.

## How do you connect to it?

You add one of two URLs as a custom connector in your AI client, sign in to TikTok Ads Manager, review the permissions and click **Authorize**. *"You do not need to register a developer account or create a developer app to connect"* ([how to connect](https://business-api.tiktok.com/portal/docs/how-to-connect-to-tiktok-for-business-mcp-server/v1.3)).

| Mode | URL | What the client loads |
|---|---|---|
| Full Disclosure | `https://business-api.tiktok.com/open_mcp/tt-ads-mcp-flat` | About 400 tools at connection |
| Progressive Disclosure | `https://business-api.tiktok.com/open_mcp/tt-ads-mcp-layer` | About 40 tools to start |

The authorization *"remains valid for a 30-day window. After 30 days, you will need to reauthorize."* The limit is *"6 queries per second (QPS) per tool per TikTok for Business user"*, raised from 3 in October 2026 ([TikTok Ads MCP Server](https://business-api.tiktok.com/portal/docs/tiktok-ads-mcp-server/v1.3) and [changelog](https://business-api.tiktok.com/portal/docs/tiktok-for-business-mcp-server-changelog/v1.3)). And *"Tool availability may vary by region and account configuration."*

The client list in the guide includes ChatGPT, Claude, Claude Code, Codex, Cursor, Gemini CLI, Manus and Perplexity. On Claude, TikTok lists a Pro or Max plan as a prerequisite, and the Connector Directory version *"provides almost the same set of tools, except for certain tools such as finance management ones"*: `advertiser_transaction_get`, `bc_invoice_get`, `bc_balance_get` and the `payment_portfolio_*` tools are missing there ([unavailable tools](https://business-api.tiktok.com/portal/docs/unavailable-tools-in-the-tiktok-for-business-mcp-server-on-claude-connector-directory/v1.3)). Adding the URL by hand gives the full catalog.

Since October 2026 there is a second route for teams running their own agent: send `Authorization: Bearer {{Access-Token}}` with a Marketing API token. TikTok lists *"long-term authorization"* and *"granular permission control"* as the advantages, and notes that *"Even the default Basic level provides 10 QPS per tool, per developer app"* ([API access token](https://business-api.tiktok.com/portal/docs/authenticate-mcp-server-requests-with-an-api-access-token-in-a-custom-agent/v1.3)). That route requires the developer app the login route skips, which goes through TikTok's review, as we describe in [the TikTok Ads API](https://precisian.io/blog/en/posts/tiktok-ads-api/).

## What can the server read and change?

Reports, structure, budgets, audiences, pixels and money. From the [available tools](https://business-api.tiktok.com/portal/docs/available-tools-in-tiktok-for-business-mcp-server/v1.3) page, read December 10, 2026:

| What the agent does | Tool names | Read or write |
|---|---|---|
| Pull reports | `report_integrated_get` (calls `/v1.3/report/integrated/get/`), `report_task_create`, `report_task_check`, `report_task_download` | Read |
| Benchmarks and video performance | `report_ad_benchmark_get`, `report_video_performance_get` | Read |
| Create and edit campaigns | `campaign_create`, `campaign_update`, `campaign_status_update`, `adgroup_create`, `adgroup_update`, `ad_create`, `ad_update`, `smart_plus_ad_create` | Write |
| Change budget | `adgroup_budget_update` | Write |
| Audiences and pixels | `dmp_custom_audience_create`, `dmp_custom_audience_delete`, `pixel_create`, `pixel_event_create`, `pixel_event_delete` | Write |
| Balance and transfers | `advertiser_balance_get`, `advertiser_transaction_get`, `bc_account_cost_get`, `bc_transfer` | Read and write |

The tools table had 369 endpoint-based rows by our count, read December 10, 2026, plus two agent tools; TikTok's own figure is "approximately 400." The two agents, `tiktok_ads_diagnosis_agent` (August 2026) and `tiktok_ads_creative_testing_agent` (October 2026), return natural-language answers generated by TikTok rather than raw endpoint data ([changelog](https://business-api.tiktok.com/portal/docs/tiktok-for-business-mcp-server-changelog/v1.3)).

TikTok sells it on writing. Its own example prompt ends with *"set the budget to $10,000, and prepare it for launch tomorrow"*, and the overview describes campaigns built *"without human intervention at every step"* ([TikTok Ads MCP Server](https://business-api.tiktok.com/portal/docs/tiktok-ads-mcp-server/v1.3)). The reporting tools point at the v1.3 endpoints. The Reporting API v2.0, launched October 23, 2026 ([changelog v2.0](https://business-api.tiktok.com/portal/docs/changelog/v2.0), read December 10, 2026; details in [the TikTok Ads API](https://precisian.io/blog/en/posts/tiktok-ads-api/)), does not appear in the tool list we read.

## Which attribution window does the agent's number use?

The ad group's, and TikTok does not publish the default. The windows are set when the ad group is created: `click_attribution_window` (up to 28 days), `view_attribution_window` (up to 7), `engaged_view_attribution_window` (up to 7, after at least 6 seconds of viewing) and `attribution_event_count` ([attribution window and event count](https://business-api.tiktok.com/portal/docs/attribution-window-and-event-count/v1.3)). Click accepts `OFF`, `ONE_DAY`, `SEVEN_DAYS`, `FOURTEEN_DAYS` and `TWENTY_EIGHT_DAYS`; event count accepts `UNSET`, `EVERY` and `ONCE` ([create an ad group](https://business-api.tiktok.com/portal/docs/create-an-ad-group-reference/v1.3)).

The same reference adds two lines. First, *"Once set, this field cannot be updated."* Second, if you don't pass a window, *"default settings, if any, will be used"*, and TikTok points you to `/adgroup/get/` to see what was applied. TikTok exposes the values per objective through `/tool/attribution_window/`; the docs we read give no single default number. So two ad groups in the same campaign can report purchases under different windows, and a sum across them mixes rules.

The purchase itself is TikTok's count: `complete_payment` is the *"Number of website purchase actions attributed to your ads"* ([supported metrics](https://business-api.tiktok.com/portal/docs/basic-reports-supported-metrics/v1.3), read December 8, 2026). It is not a paid Shopify order, and TikTok's count has no way to see what Meta or Google also claimed. When the click ID never reaches the order, the trail breaks earlier, as covered in [what ttclid is](https://precisian.io/blog/en/posts/what-is-ttclid/).

## How do you check what your agent is reading and allowed to do?

| Check | Where to look | What it tells you | Source |
|---|---|---|---|
| Window per ad group | `/adgroup/get/` response, the three window fields | Whether a summed ROAS mixes windows | [create an ad group](https://business-api.tiktok.com/portal/docs/create-an-ad-group-reference/v1.3) |
| Connection route | Connector Directory or manual URL | Whether finance tools such as `bc_transfer` are exposed | [unavailable tools](https://business-api.tiktok.com/portal/docs/unavailable-tools-in-the-tiktok-for-business-mcp-server-on-claude-connector-directory/v1.3) |
| Who authorized | The Ads Manager user behind the OAuth grant | The agent acts with that user's access | [how to connect](https://business-api.tiktok.com/portal/docs/how-to-connect-to-tiktok-for-business-mcp-server/v1.3) |
| Expiry | Date of the last authorization | Reauthorization needed after 30 days | [TikTok Ads MCP Server](https://business-api.tiktok.com/portal/docs/tiktok-ads-mcp-server/v1.3) |
| Report version | Tool called for the numbers | v1.3 endpoints, not v2.0 | [available tools](https://business-api.tiktok.com/portal/docs/available-tools-in-tiktok-for-business-mcp-server/v1.3) |

## How do you limit the risk?

TikTok's MCP pages document no read-only mode and no per-tool filter on the login route, as read December 10, 2026 ([TikTok Ads MCP Server](https://business-api.tiktok.com/portal/docs/tiktok-ads-mcp-server/v1.3)). What the docs do describe:

1. **Authorize with a narrow user.** The OAuth screen asks the user to review permissions for the whole account; the agent can do what that user can do.
2. **Use the token route for granularity.** A Marketing API token carries a `scope` list set on the developer app; reporting needs the "Reporting > Consolidated Report" scope ([API reference](https://business-api.tiktok.com/portal/docs/api-reference/v1.3)). An app granted only reporting scopes should limit what that token can do; we did not test this through the MCP. Changing scopes goes back through review, which *"may take between two and three business days."*
3. **Turn off tools in your AI client** if it supports it. That is a client feature, not a TikTok control.
4. **Split the analyst agent from the operator agent.** The arguments are the same as for Meta's server, in [Meta Ads MCP permissions](https://precisian.io/blog/en/posts/meta-ads-mcp-permissions/), and for any ad MCP, in [MCP security for marketing data](https://precisian.io/blog/en/posts/mcp-security-marketing-data/).

In Precisian, TikTok Ads is a native connector, and its data sits next to Meta, Google Ads and Shopify orders in a lake built for one client only, on Precisian's infrastructure. Which window counts and which purchase answers the question (TikTok-attributed `complete_payment` or a paid Shopify order) is a versioned definition in the semantic layer, and the client's own AI, BI or automation reaches it over MCP, API or direct BI. Amazon's server raises the same split, in [the Amazon Ads MCP server](https://precisian.io/blog/en/posts/amazon-ads-mcp-server/).

## When can't it be fixed?

**The window is locked.** An ad group created without the window you want keeps its window; the field cannot be updated, so a cleaner comparison needs new ad groups.

**The default isn't published.** No doc we read states one default window, so a number without the ad group's settings next to it can't be reinterpreted later.

**Attributed is not booked.** `complete_payment` counts purchases TikTok credits to its ads. No tool in the list returns your store's orders, refunds or cancellations, the mechanism behind [why reported ROAS exceeds actual revenue](https://precisian.io/blog/en/posts/roas-exceeds-actual-revenue/).

**The login lapses.** An agent authorized through Ads Manager stops reading TikTok after the 30-day authorization window until someone signs in again ([TikTok Ads MCP Server](https://business-api.tiktok.com/portal/docs/tiktok-ads-mcp-server/v1.3)). A scheduled report built on that login stops on day 31 unless a person owns the renewal.

**Where a lake adds nothing:** an agent that only drafts, launches and pauses TikTok campaigns, and is never asked whether they paid for themselves in store revenue, needs TikTok's server and a narrow login, not a second copy of the data.

## What does this article not cover?

**TikTok Social MCP**, the organic-content server. **The two TikTok agents** (`tiktok_ads_diagnosis_agent`, `tiktok_ads_creative_testing_agent`), which we did not test. **The Events API**, the server-side path for sending purchases to TikTok. **Community servers.** Third-party TikTok Ads MCP servers exist on GitHub; their READMEs describe different tool sets, some read-only and some with writes in hosted paid plans. We did not test or evaluate them, and a hosted third-party server keeps your TikTok token on its side.

If your team's agent reports TikTok ROAS without naming the window behind it, pull the three window fields from `/adgroup/get/` for every active ad group and put them side by side before the next budget call. [Watch a governed MCP answer](https://precisian.io/en/demo?utm_source=blog&utm_medium=cta&utm_campaign=tiktok-ads-mcp&utm_content=texto) over an isolated lake, with no contract commitment.
