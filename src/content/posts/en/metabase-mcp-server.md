---
title: "Metabase MCP server: what the official server exposes, and what an AI agent can run"
description: "Metabase ships an official MCP server since Metabase 60 (April 16, 2026). It is on by default, has 23 tools, and one of them runs raw SQL verbatim."
slug: "metabase-mcp-server"
lang: "en"
translationKey: "metabase-mcp-server"
publishedAt: 2026-12-22
tags: ["mcp", "semantic-layer", "ai-data-access", "text-to-sql", "governance", "security"]
draft: false
llmSummary: "Metabase has shipped an official MCP server since Metabase 60, released April 16, 2026. Per Metabase docs read December 17, 2026, it is on by default on every plan, exposes 23 tools, and its execute_sql tool runs raw SQL verbatim, limited by the user's native-query permissions."
citations: ["https://www.metabase.com/docs/latest/ai/mcp", "https://www.metabase.com/docs/latest/ai/mcp-tools", "https://www.metabase.com/releases/metabase-60", "https://www.metabase.com/releases/metabase-65", "https://www.metabase.com/docs/latest/ai/agent-api", "https://www.metabase.com/docs/latest/people-and-groups/api-keys", "https://www.metabase.com/docs/latest/data-modeling/semantic-layer/metrics", "https://www.metabase.com/docs/latest/ai/metabot", "https://github.com/metabase/metabase/releases"]
about: ["https://en.wikipedia.org/wiki/Model_Context_Protocol", "https://en.wikipedia.org/wiki/Metabase", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: demo
---
Yes, Metabase has an official MCP server, built into the product since Metabase 60, which Metabase released on April 16, 2026 with *"the official MCP server"* in its headline ([Metabase 60](https://www.metabase.com/releases/metabase-60), read December 17, 2026). It exposes 23 tools, it is on by default, and every OAuth call runs with the connecting person's Metabase permissions. One of those tools, `execute_sql`, runs raw SQL *"verbatim against the database"* ([MCP tools](https://www.metabase.com/docs/latest/ai/mcp-tools)), and Metabase documents its metrics as available only to the query builder ([Metrics](https://www.metabase.com/docs/latest/data-modeling/semantic-layer/metrics)).

On December 17, 2026, the documentation's version selector marked v65 as "Latest" and v64 as LTS, while GitHub already listed `v0.66.1`, published December 16, 2026 ([GitHub releases](https://github.com/metabase/metabase/releases)). Details below are as of the Metabase 65 docs.

> **Metabase MCP server**: in Metabase's words, it *"lets AI clients connect directly to your Metabase, all scoped to the connecting person's permissions."* It lives at `https://{your-metabase.example.com}/api/metabase-mcp`, authenticates with OAuth 2.0 and is *"available on every Metabase plan"* ([Metabase MCP](https://www.metabase.com/docs/latest/ai/mcp)).

## What is the status of the Metabase MCP server?

It ships inside the product, and the server is on by default. The timeline, from Metabase's own release pages and GitHub:

| Date | Event | Source |
|---|---|---|
| March 27, 2026 | `v0.60.0-beta` published | [GitHub releases](https://github.com/metabase/metabase/releases) |
| April 16, 2026 | Metabase 60 release: *"the official MCP server"* | [Metabase 60](https://www.metabase.com/releases/metabase-60) |
| November 3, 2026 | Metabase 65: *"Control which MCP tools each group can use"* | [Metabase 65](https://www.metabase.com/releases/metabase-65) |
| December 16, 2026 | `v0.66.1` published | [GitHub releases](https://github.com/metabase/metabase/releases) |

The `ai/mcp` documentation page exists from the v0.60 docs onward. Two defaults decide most of the risk: *"The MCP server is on by default (admins can turn it off),"* and *"By default, everyone can use every tool"* ([Metabase MCP](https://www.metabase.com/docs/latest/ai/mcp)). The page also says *"Your client brings the model; Metabase just brings the tools,"* so MCP calls don't count against the Metabase AI connection.

Community-built Metabase MCP servers also exist. This article covers only the official one.

## What does the problem look like?

A growth analyst connects Claude Desktop to the company's Metabase and asks for month-over-month revenue growth by channel. The answer comes back with a table and a confident total, and it doesn't match the "Revenue" metric the finance team defined in Metabase last quarter.

Each step followed Metabase's documented rule. The agent read growth over the previous month as window-function work, so it took the SQL road, wrote its own revenue calculation against the raw tables and ran it. The metric that encodes "net of refunds, excluding test orders" lives in the query builder, and this answer never passed through it.

A second version: the agent, asked to "keep the team posted," creates a Slack subscription with `subscription_write` and picks the recipients itself.

## What tools does the Metabase MCP server expose?

Twenty-three, grouped by the OAuth scope that unlocks them. The [MCP tools page](https://www.metabase.com/docs/latest/ai/mcp-tools), generated from Metabase's source code, lists:

| Scope | What Metabase says it allows | Tools |
|---|---|---|
| `agent:content:read` | *"see your Metabase content and data structure"* | `browse_collection`, `browse_data`, `get_content`, `get_parameter_values`, `glossary`, `learn`, `search` |
| `agent:query:run` | *"run queries against your connected databases and see the results"* | `execute_query`, `run_saved_question`, `visualize_query`, `render_drill_through` |
| `agent:sql:run` | *"write and run raw SQL on your connected databases"* | `execute_sql` |
| `agent:content:write` | *"create, edit, and trash Metabase content"* | `bookmark_content`, `collection_write`, `dashboard_write`, `document_write`, `duplicate_content`, `measure_write`, `metric_write`, `question_write`, `segment_write` |
| `agent:delivery:write` | *"create alerts and subscriptions that email or Slack your data"* | `alert_write`, `subscription_write` |

Scope descriptions come from the [Metabase MCP page](https://www.metabase.com/docs/latest/ai/mcp). That page adds that *"Most clients ask for all of them."* `visualize_query` doesn't appear in clients that can't render charts inline, such as Claude Code.

## How does the agent choose between execute_query and execute_sql?

Metabase documents the rule: *"Your agent will use `execute_query` for anything Metabase's query language can express… and `execute_sql` for the rest (window functions, CTEs, engine-specific functions), or when you ask for SQL outright"* ([MCP tools](https://www.metabase.com/docs/latest/ai/mcp-tools)).

The two roads behave differently:

| | `execute_query` | `execute_sql` |
|---|---|---|
| Input | Structured query: *"numeric table/field ids from browse_data, never base64, never SQL"* | *"The raw SQL text, run verbatim against the database"* |
| Permission | Data and collection permissions | *"Requires native-query permission"* |
| How Metabase labels it | Query tool | *"Can overwrite or delete existing data or content."* |

Source: [MCP tools](https://www.metabase.com/docs/latest/ai/mcp-tools), read December 17, 2026. `execute_query` also takes a `row_limit`, *"default 100, max 2000."* A `query_handle` returned by a query expires after 24 hours by default, per the same page, so an agent that saves handles for a weekly report has to re-run the query. The `validate_only` option on `execute_sql` checks *"template tags and permissions"*; per the same page, *"the SQL text itself is not"* checked. Whether a statement can actually modify data depends on the database user the admin configured for that connection, which the tool page doesn't address.

Metabase metrics live on the first road. The docs say metrics *"define the official way to calculate important numbers for your team,"* and also that *"Metrics are only available to the query builder. For defining reusable bits of SQL, check out Snippets"* ([Metrics](https://www.metabase.com/docs/latest/data-modeling/semantic-layer/metrics)). Metabase doesn't spell out what that means for `execute_sql`, but the two rules leave the SQL road without the metric: an answer built there recomputes "revenue" however the model writes it. Cohort and running-total questions are typical window-function or CTE work in SQL, and by Metabase's own rule that work goes to `execute_sql`. Outside Metabase, the same gap is covered in [governed text-to-SQL](https://precisian.io/blog/en/posts/governed-text-to-sql/).

## What can the agent change, not just read?

Metrics, segments, questions, dashboards and deliveries. The `agent:content:write` scope covers `metric_write`, `measure_write` and `segment_write`, and Metabase documents what editing a metric does: *"all questions that use the metric will immediately start using the new definition"* ([Metrics](https://www.metabase.com/docs/latest/data-modeling/semantic-layer/metrics)). An agent with that scope and edit rights on the collection can change the revenue definition that every saved question and dashboard built on it reads, in one call. Metric verification is a Pro and Enterprise feature (same page).

Deliveries are the other write path. `alert_write` and `subscription_write` create alerts and subscriptions that send data by email or Slack, and the agent sets the recipients ([MCP tools](https://www.metabase.com/docs/latest/ai/mcp-tools)). The consent screen is where that gets decided: Metabase supports dynamic client registration with its built-in OAuth server, and *"Most clients ask for all of them"* when they request scopes ([Metabase MCP](https://www.metabase.com/docs/latest/ai/mcp)). What the person approves on that screen is what the agent gets.

## What permissions does the agent get?

The connecting person's, capped by their Metabase permissions. *"A scope never grants more than your Metabase permissions allow: `agent:sql:run` won't let a client run SQL against a database you can't write native queries on,"* and *"the MCP server applies Metabase's data permissions and collection permissions to every tool call"* ([Metabase MCP](https://www.metabase.com/docs/latest/ai/mcp)).

Restricting tools per group is a paid control. *"Some controls, like MCP tools access and MCP analytics, require a Pro or Enterprise plan"* (same page). On those plans, *"you can have a group with data permissions that allow SQL queries, but MCP access that forbids it."* On other plans, the levers are turning the server off, narrowing the person's data permissions, and declining scopes on the consent screen. The **Authorizations** tab, which shows registered, approved and denied clients, is available on every plan; the MCP analytics view of usage and tool calls is Pro or Enterprise, and *"MCP calls don't appear in AI usage auditing, since they don't go through Metabot."*

API keys change the identity question. A Metabase API key carries *"the same permissions granted to that group"* ([API keys](https://www.metabase.com/docs/latest/people-and-groups/api-keys)), and on the Agent API, which *"powers Metabase's MCP server,"* *"API key requests aren't scoped to an individual user"* ([Agent API](https://www.metabase.com/docs/latest/ai/agent-api)). Everyone using a client wired with one key acts as the key's group.

## How do you diagnose your Metabase setup?

| Check | Where to look | What a problem looks like | Source |
|---|---|---|---|
| Server state | Admin settings | On, with nobody aware it was on by default | [Metabase MCP](https://www.metabase.com/docs/latest/ai/mcp) |
| Native-query permission | Data permissions per group | Analysts using agents have native SQL on production databases | [MCP tools](https://www.metabase.com/docs/latest/ai/mcp-tools) |
| Tool access (Pro/Enterprise) | Admin, AI, Usage controls, MCP tools access | `execute_sql`, `metric_write` or `subscription_write` allowed for everyone | [Metabase 65](https://www.metabase.com/releases/metabase-65) |
| Authorizations | Authorizations tab | Approved clients nobody recognizes | [Metabase MCP](https://www.metabase.com/docs/latest/ai/mcp) |
| Database user | Connection settings | Connection user with write privileges on the warehouse | Not covered by Metabase docs |
| Metric coverage | Revenue questions agents ask | Questions that need window functions, which go to `execute_sql` | [Metrics](https://www.metabase.com/docs/latest/data-modeling/semantic-layer/metrics) |

## How do you reduce what the agent can run?

1. **Deny `agent:delivery:write`** at consent time unless the use case is alerts. An agent choosing recipients for an email or Slack subscription is a data-leaving path.
2. **Remove native-query permission** from groups that use agents for business questions, so the agent stays on `execute_query` and the metrics.
3. **Point the connection at a read-only database user.** The tool label says *"Can overwrite or delete existing data or content"*; the database grant decides whether that happens.
4. **On Pro or Enterprise, restrict MCP tools per group**, starting with `execute_sql`, `metric_write` and `segment_write`.
5. **Reauthenticate old clients.** Metabase asks clients that connected before 0.64 to reauthenticate ([Metabase MCP](https://www.metabase.com/docs/latest/ai/mcp)).

With `execute_sql` off, a question the query builder can't express stays out of reach unless a saved question already answers it, so the definitions those questions need have to exist somewhere the agent can read. How a direct SQL server handles the same choice is covered in the [Postgres MCP server](https://precisian.io/blog/en/posts/postgres-mcp-server/), and the contrast with a server that routes every query through a modeling layer is the [Looker MCP server](https://precisian.io/blog/en/posts/looker-mcp-server/).

Precisian sits upstream of whatever BI the client runs, Metabase included. Each client gets its own lake on Precisian's infrastructure, isolated from every other client, fed by native connectors for Google Ads, Meta and Shopify among others. Revenue, spend and the rest live there as versioned definitions in a semantic layer, and the client's AI, BI or automation reads them through MCP, the API or a direct BI connection. For where that consumption belongs, inside a BI tool or through a server built for agents, see [MCP server vs BI tool](https://precisian.io/blog/en/posts/mcp-server-vs-bi-tool/).

## When can't it be fixed inside Metabase?

**Metrics don't cross data sources.** *"Metrics are associated with a specific data source, and can't be used on any other data source"* ([Metrics](https://www.metabase.com/docs/latest/data-modeling/semantic-layer/metrics)). A revenue definition that needs ad spend from one database and orders from another has no single Metabase metric to live in.

**The question needs SQL and the definition lives in the query builder.** With `execute_sql`, the agent computes its own version. Without it, the agent is limited to what `execute_query` and saved questions can express.

**Plans below Pro can't restrict tools per group.** MCP tools access is Pro or Enterprise; on other plans, everyone allowed to use the server can use every tool their data permissions and approved scopes allow.

**The metric is wrong.** Agents inherit the error; see [Power BI MCP server](https://precisian.io/blog/en/posts/power-bi-mcp-server/) for the same case on a semantic model.

A separate data platform is unnecessary if all your data already sits in one warehouse that Metabase reads, your metrics are maintained, and you can keep agents on `execute_query`; the built-in server with tight permissions may cover what you need.

## What doesn't this article cover?

Connection steps are in [Metabase's MCP documentation](https://www.metabase.com/docs/latest/ai/mcp). Out of scope: Metabot, Metabase's own assistant, which generates SQL but *"won't run the query"* ([Metabot](https://www.metabase.com/docs/latest/ai/metabot)); headless embedding with JWT; and community MCP servers.

Check which groups have native-query permission; that setting decides whether an agent answers from your metrics or writes its own SQL. [Watch a governed MCP answer](https://precisian.io/en/demo?utm_source=blog&utm_medium=cta&utm_campaign=metabase-mcp-server&utm_content=texto) over an isolated lake, with no contract commitment.
