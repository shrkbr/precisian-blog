---
title: "LinkedIn MCP server: is there an official one, and what can AI read from your ads?"
description: "LinkedIn documents no MCP server; an employee announced a beta on Sept 4, 2026. Any ads MCP inherits the Marketing API's scopes, tokens and blind spots."
slug: "linkedin-mcp-server"
lang: "en"
translationKey: "linkedin-mcp-server"
publishedAt: 2026-12-10
tags: ["mcp", "integration", "security", "attribution", "ai-data-access", "governance"]
draft: false
llmSummary: "As of December 10, 2026, LinkedIn documents no MCP server on Microsoft Learn and has no MCP repository on GitHub. A LinkedIn employee announced a LinkedIn MCP Server Beta in a public post on September 4, 2026, limited to developers with an approved app for APIs such as Advertising or Conversions."
citations: ["https://www.linkedin.com/posts/manuel-kekeisen_linkedins-mcp-server-beta-activity-7501590303192072192-I7fb", "https://learn.microsoft.com/en-us/linkedin/marketing/", "https://learn.microsoft.com/en-us/linkedin/marketing/increasing-access", "https://learn.microsoft.com/en-us/linkedin/shared/authentication/programmatic-refresh-tokens", "https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting", "https://learn.microsoft.com/en-us/linkedin/shared/api-guide/concepts/rate-limits", "https://learn.microsoft.com/en-us/linkedin/marketing/versioning", "https://learn.microsoft.com/en-us/linkedin/marketing/data-storage-requirements", "https://www.linkedin.com/legal/l/marketing-api-terms", "https://learn.microsoft.com/en-us/linkedin/marketing/restricted-use-cases", "https://www.linkedin.com/legal/user-agreement", "https://learn.microsoft.com/en-us/linkedin/marketing/lead-sync/leadsync", "https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversion-tracking", "https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api-schema", "https://github.com/danielpopamd/linkedin-ads-mcp", "https://github.com/meshpilot-hq/linkedin-ads-mcp", "https://github.com/stickerdaniel/linkedin-mcp-server"]
about: ["https://en.wikipedia.org/wiki/LinkedIn", "https://en.wikipedia.org/wiki/Model_Context_Protocol", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: demo
---
LinkedIn has no documented MCP server as of December 10, 2026: nothing on Microsoft Learn, where the Marketing API docs live, and nothing in the `linkedin` GitHub organization. A LinkedIn partnerships employee did write in a [public post](https://www.linkedin.com/posts/manuel-kekeisen_linkedins-mcp-server-beta-activity-7501590303192072192-I7fb) on September 4, 2026 that a *"LinkedIn MCP Server Beta"* had launched, gated to developers with an approved Advertising, Matched Audiences, Audience Insights, Conversions or Company Intelligence app. For a B2B SaaS team, the practical question is narrower: whatever server you connect, can it tell you which campaigns sourced pipeline in Salesforce? Not on its own, and the reasons are in LinkedIn's API docs.

We read the pages cited here on December 10, 2026, except LinkedIn's User Agreement and the Lead Sync API page, last checked November 29, 2026. Field, scope and endpoint names are LinkedIn's own, in code format.

> **LinkedIn MCP server**: a Model Context Protocol server that gives an AI client such as Claude or ChatGPT tools to query LinkedIn data and, if the token allows it, edit campaigns. The ads-focused ones sit on top of the LinkedIn Marketing API and act with the OAuth token, and the Campaign Manager role, of the person who connected them.

## Is there an official LinkedIn MCP server?

It has been announced, not documented. The employee's post reads *"We have just launched our LinkedIn MCP Server Beta!"* and *"LinkedIn's MCP Server is currently in early beta,"* and lists the entry requirement quoted above: *"you must have an approved LinkedIn developer application for one of the following APIs: Advertising, Matched Audiences, Audiences Insights, Conversions or Company Intelligence."*

The post promises four things: *"Creating and updating campaigns, creatives and targeting,"* *"Accessing campaign reporting and performance insights,"* *"Understanding audiences and account-level engagement,"* and a connection *"to official LinkedIn Marketing APIs"* through OAuth and user consent. What it doesn't give you, and what LinkedIn hadn't published anywhere by December 10, 2026, is a server URL, a tool list, the OAuth scopes it requests, a general availability date or a way to sign up.

We checked the obvious places. Searching for "MCP" and "Model Context" across the [Marketing API overview](https://learn.microsoft.com/en-us/linkedin/marketing/), the changelog through version `202611`, and the Increasing Access, Versioning, Reporting, Conversions API and Data Storage pages turned up nothing. `learn.microsoft.com/en-us/linkedin/marketing/mcp` returns a 404, and an `org:linkedin mcp` search on [GitHub](https://github.com/search?q=org%3Alinkedin+mcp&type=repositories) returns zero repositories. So treat the beta as announced but undocumented.

Two details matter if you're hoping to get in. The announcement covers writes, so an agent on that beta, if it works as described, can create and edit campaigns. And one of the five qualifying products is closed: the [Increasing Access page](https://learn.microsoft.com/en-us/linkedin/marketing/increasing-access) (updated October 19, 2026) marks Company Intelligence as *"Not currently accepting new applications"* and limits Audience Insights to developers who meet additional criteria.

Our [LinkedIn Ads API](https://precisian.io/blog/en/posts/linkedin-ads-api/) article, written November 29, 2026, says there is no official MCP. That still holds for the docs. The employee's announcement, which predates that article, is what today's reading adds.

## What goes wrong when AI reads LinkedIn Ads?

Your demand gen lead asks Claude which LinkedIn campaigns sourced pipeline this quarter. The agent answers with conversions LinkedIn counted inside its own attribution window, while the opportunities in Salesforce closed months after the first click. Or the agent's lead count is higher than what HubSpot shows. Or a connector that worked fine in Q3 starts failing on a version or token error. None of those is the agent miscounting. It's reporting exactly what LinkedIn's API returned, and that isn't your pipeline report.

## Why does that happen?

Because every server on the market today is a wrapper, and what it can see is decided by the API call underneath and the token it carries. We read three popular community servers on December 10, 2026, to see what they ask for. We're describing them, not recommending them.

- [`danielpopamd/linkedin-ads-mcp`](https://github.com/danielpopamd/linkedin-ads-mcp) calls the Advertising API with `r_ads`, `r_ads_reporting`, `rw_ads` and `r_organization_social`, and advertises *"full campaign management (create, update, delete)."*
- [`meshpilot-hq/linkedin-ads-mcp`](https://github.com/meshpilot-hq/linkedin-ads-mcp) uses `r_ads`, `rw_ads` and `r_ads_reporting`, with 7 read tools and 4 write tools, and *"All write tools default to `DRAFT`."*
- [`stickerdaniel/linkedin-mcp-server`](https://github.com/stickerdaniel/linkedin-mcp-server) skips the API and drives your logged-in browser session to read profiles, companies, jobs and messages. It isn't an ads tool, and LinkedIn's [User Agreement](https://www.linkedin.com/legal/user-agreement) §8.2 prohibits *"software, devices, scripts, robots … to scrape or copy the Services, including profiles."*

That same day, a GitHub search for `linkedin ads mcp` returned 126 repositories, and integration vendors host their own versions too.

Servers that use the official API carry these limits straight into the agent:

1. **The agent is a person.** `r_ads`, `r_ads_reporting` and `rw_ads` are *"Member Permission (3-legged)"* scopes ([Increasing Access](https://learn.microsoft.com/en-us/linkedin/marketing/increasing-access), updated October 19, 2026). Whoever authorizes the server lends the agent their identity.
2. **It gets that person's reach.** `rw_ads` only works on ad accounts where the member is `ACCOUNT_BILLING_ADMIN`, `ACCOUNT_MANAGER`, `CAMPAIGN_MANAGER` or `CREATIVE_MANAGER`. Development tier lets an app edit up to 5 accounts; Standard tier *"must be requested via a support ticket."*
3. **Its login expires.** Access tokens last 60 days and refresh tokens 365, and programmatic refresh is only for approved Marketing Developer Platform partners ([Refresh Tokens](https://learn.microsoft.com/en-us/linkedin/shared/authentication/programmatic-refresh-tokens), updated October 8, 2025). For approved MDP partners, someone re-authorizes once a year when the refresh token expires. Everyone else re-authorizes every 60 days, when the access token does.
4. **Its API version retires.** Each request sends `Linkedin-Version: YYYYMM`. The latest is `202611`, and `202601` *"will be sunset on January 15, 2027"* ([Versioning](https://learn.microsoft.com/en-us/linkedin/marketing/versioning), updated November 16, 2026). An unmaintained server pinned to an old version stops working.
5. **Its reporting is thin by default.** `adAnalytics` needs `r_ads_reporting`, and without a `fields` parameter *"only impressions and clicks are returned by default."* One call takes up to 20 metrics, and the response *"is limited to 15,000 elements"* ([Reporting](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting), updated November 11, 2026).
6. **Its quota is invisible.** *"Standard rate limits are not published in documentation,"* the quota resets *"at midnight UTC,"* and the email warning at 75% of quota can arrive *"approximately 1–2 hours"* late ([Rate Limits](https://learn.microsoft.com/en-us/linkedin/shared/api-guide/concepts/rate-limits), updated August 20, 2025). An agent stuck in a retry loop can hit a 429 before anyone hears about it.

## Does LinkedIn's attributed revenue match your Salesforce pipeline report?

Not by design. If you run Salesforce, Dynamics 365 or HubSpot, LinkedIn does offer revenue: the `attributedRevenueMetrics` finder in `adAnalytics`. The [Reporting page](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting) lists four ways to feed it, all through Business Manager: connect Salesforce, connect Dynamics 365, connect HubSpot, or request access to a CRM already connected to your Sales Navigator. The metrics are *"only available for accounts that have connected their CRM to LinkedIn,"* the first sync can take *"up to 72 hours,"* and the date range *"must be between 30 and 366 days."*

What comes back is revenue as LinkedIn attributes it to campaigns, which is not the same report as your CRM's sourced pipeline. Your RevOps team defines what "sourced" means in your CRM. LinkedIn's finder exists, in the docs' words, *"to demonstrate LinkedIn marketing's influence on revenue using your CRM data."* An agent that reads both and puts them in one sentence is comparing two definitions without saying so.

Two more gaps sit next to revenue:

- **Lead form responses aren't in `adAnalytics`.** `oneClickLeads` is a count. The responses come from `leadFormResponses` in the [Lead Sync API](https://learn.microsoft.com/en-us/linkedin/marketing/lead-sync/leadsync) (updated November 4, 2026), under `r_marketing_leadgen_automation`, and the docs say `r_ads` or `rw_ads` cannot retrieve leads. An MCP server with ads scopes alone can't read your form fills.
- **MQLs and SQLs only exist if you send them.** The `QUALIFIED_LEAD`, `MARKETING_QUALIFIED_LEAD` and `SALES_QUALIFIED_LEAD` types (the last two since version `202608`) show up in LinkedIn when you push them back through the [Conversions API](https://precisian.io/blog/en/posts/linkedin-conversions-api/) ([schema](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversions-api-schema), updated November 16, 2026).

Then there's the window, and LinkedIn's own pages disagree on it. [Conversion Tracking](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/conversion-tracking) (updated August 26, 2026) says `postClickAttributionWindowSize` and `viewThroughAttributionWindowSize` take *"1, 7, or 30."* The Conversions API schema accepts 1, 7, 30 and 90, plus 180 and 365 for types such as `LEAD` and `SALES_QUALIFIED_LEAD`. Neither page says whether that's an Insight Tag rule versus a Conversions API rule. If your sales cycle runs two quarters, open the conversion rule and read the window before you trust any answer about it.

## What should RevOps check before connecting a LinkedIn MCP server?

Ask these about any server, the announced beta included, before it touches your accounts:

- **Is the person authorizing it a Campaign Manager admin on every account your agency also manages?** The agent will reach all of them.
- **Does the OAuth consent screen ask for `rw_ads`** when all you wanted was a weekly report?
- **Which `Linkedin-Version` does it send?** Anything at `202601` or older has a sunset date in January 2027, per the [Versioning page](https://learn.microsoft.com/en-us/linkedin/marketing/versioning).
- **Where does it keep the token?** A plain local file holding a refresh token that lives a year is a one-year credential sitting on someone's laptop.
- **Does it need a browser, cookies, Patchright or Playwright?** Then it's scraping, not calling the API.
- **Which metrics does its reporting tool put in `fields`?** If only `impressions` and `clicks`, your agent has no cost data.
- **Does it use `r_marketing_leadgen_automation` or `attributedRevenueMetrics` at all?** If not, it can't answer lead or revenue questions, however confident it sounds.

The wider risk of handing an agent write access, including prompt injection that arrives inside the data, is covered in [MCP security for marketing data](https://precisian.io/blog/en/posts/mcp-security-marketing-data/).

## How do you set it up safely?

Run reporting and editing as two separate servers. `r_ads` plus `r_ads_reporting` covers reporting; `rw_ads` belongs on a second server where a human approves each action. It's the same split we recommend for [Meta Ads MCP permissions](https://precisian.io/blog/en/posts/meta-ads-mcp-permissions/) and for [what the Google Ads MCP sees](https://precisian.io/blog/en/posts/google-ads-mcp-what-it-sees/). Connect through a service user with the smallest role that works, because a `CAMPAIGN_MANAGER` on ten accounts hands the agent all ten. Put the version migration on the calendar: each version is supported for at least one year, so the date is known in advance.

If you want history the agent can query without hammering the API, LinkedIn's [data storage requirements](https://learn.microsoft.com/en-us/linkedin/marketing/data-storage-requirements) (updated February 2, 2026) allow *"Advertising Accounts' Admin and Reporting Data"* to be stored for one year, while other members' profile data is limited to 24 hours. The [Marketing API Terms](https://www.linkedin.com/legal/l/marketing-api-terms), §5.1, add that your app must let clients *"view Marketing Data separately from data relating to other non-LinkedIn platforms,"* so a blended LinkedIn, Google and Meta answer still needs a LinkedIn-only view. And the [restricted use cases](https://learn.microsoft.com/en-us/linkedin/marketing/restricted-use-cases) page (updated August 29, 2025) rules out using member data *"to enhance customer data in a CRM."*

None of LinkedIn's terms mention AI. We searched the Marketing API Terms (revised July 25, 2025) and the [API Terms of Use](https://www.linkedin.com/legal/l/api-terms-of-use) (December 13, 2022) for "artificial," "machine learning," "train" and "generative" and found nothing, so the general rules above are what applies to agents.

## Where does Precisian fit?

Each Precisian client gets its own lake, isolated on Precisian's infrastructure, with LinkedIn, Google Ads and Meta ingested automatically and the CRM entering as an additional connection. "Pipeline sourced by LinkedIn" is then one versioned definition in the semantic layer, with the attribution window recorded next to it. A RevOps agent asks for that definition over MCP or API, instead of calling the Marketing API live on whoever's token is at hand.

## When can't it be fixed?

**Deals that close outside the window.** If the contract signs after the longest window saved on the conversion rule, LinkedIn won't attribute it, whichever server reads the report.

**Revenue without a supported CRM.** If your CRM isn't one LinkedIn lists for [`attributedRevenueMetrics`](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads-reporting/ads-reporting) (Salesforce, Dynamics 365, HubSpot, or a CRM linked to Sales Navigator), that finder has no revenue to return. The documented way to get CRM revenue onto LinkedIn's side is to send the conversion, with `conversionValue`, through the Conversions API.

**The announced beta.** Until LinkedIn publishes a URL, tools and scopes, nobody outside the beta can audit what the server does before connecting it.

When Precisian is the wrong answer: if your team only asks LinkedIn questions that LinkedIn can answer (CPL on native lead forms, frequency, creative fatigue), Campaign Manager is the right tool. A lake earns its place when the question is which campaigns sourced closed-won deals in Salesforce.

## What does this article not cover?

**MCP servers for member profiles and organic posting**, which use other scopes (`w_member_social`, Community Management API). **The Conversions API in depth**, covered in [LinkedIn Conversions API](https://precisian.io/blog/en/posts/linkedin-conversions-api/). **A ranking of community servers**, which we don't do.

If you're about to hand LinkedIn Ads to an agent, first list the scopes it requests and who will authorize it. [Watch a governed MCP answer](https://precisian.io/en/demo?utm_source=blog&utm_medium=cta&utm_campaign=linkedin-mcp-server&utm_content=texto) over an isolated lake, with no contract commitment.
