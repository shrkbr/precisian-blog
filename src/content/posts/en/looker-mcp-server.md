---
title: "Looker MCP server: how AI agents query LookML, and what stays governed"
description: "Looker's managed MCP server went GA on October 26, 2026. Agents query through LookML with the user's permissions, and the same server can edit LookML."
slug: "looker-mcp-server"
lang: "en"
translationKey: "looker-mcp-server"
publishedAt: 2026-12-22
tags: ["mcp", "semantic-layer", "ai-data-access", "governance", "security"]
draft: false
llmSummary: "Google declared the Looker-managed MCP server generally available on October 26, 2026 (Looker release notes). AI agents inherit the authenticating user's Looker roles, admins enable each tool individually, and OAuth scopes are not yet supported, per Looker docs read December 17, 2026."
citations: ["https://cloud.google.com/looker/docs/release-notes", "https://docs.cloud.google.com/looker/docs/mcp", "https://docs.cloud.google.com/looker/docs/admin-panel-platform-mcp", "https://docs.cloud.google.com/looker/docs/connect-ide-to-looker-using-mcp-toolbox", "https://docs.cloud.google.com/looker/docs/api-auth", "https://docs.cloud.google.com/looker/docs/what-is-lookml", "https://github.com/googleapis/mcp-toolbox"]
about: ["https://en.wikipedia.org/wiki/Model_Context_Protocol", "https://en.wikipedia.org/wiki/Looker_(company)", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: demo
---
Looker has an official MCP server, built into the platform, and Google declared it generally available on October 26, 2026: *"The Looker-managed Model Context Protocol (MCP) server is now generally available (GA), allowing AI agents to securely interact with business data and LookML models"* ([Looker release notes](https://cloud.google.com/looker/docs/release-notes), read December 17, 2026). An agent connected to it queries through the LookML model, with the Looker roles of the user who signed in. The same server can also create and edit LookML files if an admin turns those tools on.

One caveat on status, as of December 17, 2026: the [managed MCP server page](https://docs.cloud.google.com/looker/docs/mcp) still mentions *"the preview phase"* under Limitations, while the release note of October 26, 2026 says GA. This article follows the release note and quotes the page where it's more specific.

> **Looker MCP server**: in Looker's words, *"a built-in integration that embeds a Model Context Protocol (MCP) server directly into the Looker platform."* It lives at `LOOKER_INSTANCE_URL/mcp`, authenticates with OAuth 2.1 and requires an instance *"hosted by Looker"* ([Looker MCP](https://docs.cloud.google.com/looker/docs/mcp)).

## Which Looker MCP servers are official?

Two, both from Google, and the managed server draws its tools from the Toolbox catalog, after testing. The table reflects the [release notes](https://cloud.google.com/looker/docs/release-notes) and docs as read on December 17, 2026:

| Server | What it is | Status and date | Auth | Source |
|---|---|---|---|---|
| Looker-managed MCP server | Built into Looker (Google Cloud core) or Looker (original), hosted by Looker | Preview May 27, 2026; GA October 26, 2026 | OAuth 2.1 | [release notes](https://cloud.google.com/looker/docs/release-notes), [Looker MCP](https://docs.cloud.google.com/looker/docs/mcp) |
| MCP Toolbox for Databases (`--prebuilt=looker`) | *"an open-source MCP server"* you run yourself; the path for customer-hosted instances | Version V1.0.0 or later required; `v1.0.0` published April 10, 2026 | Looker API client ID and secret, or OAuth | [Toolbox guide](https://docs.cloud.google.com/looker/docs/connect-ide-to-looker-using-mcp-toolbox), [GitHub](https://github.com/googleapis/mcp-toolbox) |

The Toolbox lives in the `googleapis/mcp-toolbox` repository under Apache-2.0; its latest release on December 17, 2026 was `v1.20.0`, published December 11, 2026 ([GitHub](https://github.com/googleapis/mcp-toolbox)). The managed MCP server page still links `googleapis/genai-toolbox`; the Toolbox guide links `googleapis/mcp-toolbox`, the repository GitHub's API answers for.

Two related releases are not the server itself. A Gemini CLI extension that *"can run queries, create Looks and dashboards, and retrieve elements of your LookML models"* shipped September 23, 2025, and the Looker extension for VS Code, which uses MCP for LookML development, reached GA on September 10, 2026 ([release notes](https://cloud.google.com/looker/docs/release-notes)).

On price, the managed server is *"available at no additional cost,"* but *"MCP tool calls made by connected clients consume the instance's standard administrative and query-based API quotas"* ([Looker MCP](https://docs.cloud.google.com/looker/docs/mcp)). An agent loop that calls `query` hundreds of times draws from the same instance API quotas your other API integrations use.

## What does the failure look like?

The data team connects Claude or Gemini CLI to Looker and asks for last quarter's revenue by channel. The agent lists models, picks an explore, runs `query` and returns a clean table that matches the Looker dashboard.

Two weeks later, someone asks the agent to "fix the revenue measure so it excludes returns." The agent opens the project and calls `update_project_file` on the file that defines the measure every dashboard reads. Whether that edit reaches production depends on your Git and deploy settings, not on the agent; if the review step is thin, a model has rewritten your revenue definition.

Or the person who wired the agent used an admin's API credentials to save time. Every analyst who chats with that agent now reads what the admin can read.

## How does an agent query LookML through MCP?

Through the model, by design. LookML is *"the language that is used in Looker to create semantic data models,"* and *"Looker uses a model that is written in LookML to construct SQL queries against a particular database"* ([What is LookML](https://docs.cloud.google.com/looker/docs/what-is-lookml)). With the Model and Query tools, the agent picks fields from an explore, and Looker generates the SQL, joins included.

The Toolbox guide groups the tools as follows, and the managed server draws from the same list: *"New Looker tools added to the MCP Toolbox become available in the Looker-managed MCP server after testing"* ([admin MCP page](https://docs.cloud.google.com/looker/docs/admin-panel-platform-mcp)).

| Group | Tools | Reads or writes |
|---|---|---|
| Model and Query | `get_models`, `get_explores`, `get_dimensions`, `get_measures`, `get_filters`, `get_parameters`, `query`, `query_sql`, `query_url` | Reads |
| Content | `get_looks`, `run_look`, `get_dashboards`; `make_look`, `make_dashboard`, `add_dashboard_element` | Reads and writes |
| Instance Health | `health_pulse`, `health_analyze`, `health_vacuum` | Not stated |
| LookML authoring | `dev_mode`, `get_projects`, `get_project_files`, `get_project_file`, `create_project_file`, `update_project_file`, `delete_project_file`, `get_connections`, `get_connection_schemas`, `get_connection_databases`, `get_connection_tables`, `get_connection_table_columns` | Reads and writes |

Source: [Toolbox guide](https://docs.cloud.google.com/looker/docs/connect-ide-to-looker-using-mcp-toolbox), "Use AI tools," read December 17, 2026. Names differ by surface: the managed server's admin screen shows tools such as `looker_query` and `looker_update_project_file`.

`query` is described as *"Run a query and return the data."* `query_sql` is different from what its name suggests: it *"Return[s] the SQL that is generated by Looker for a query,"* so it shows the SQL rather than accepting it. In the Model and Query group, the agent's questions go through explores and fields. Servers that hand an agent a raw SQL tool work differently, such as the one covered in the [Metabase MCP server](https://precisian.io/blog/en/posts/metabase-mcp-server/) and, in a different shape, the [BigQuery MCP server](https://precisian.io/blog/en/posts/bigquery-mcp-server/).

## What permissions does the agent get?

The signed-in user's, with no narrower OAuth scope on top. On the managed server, *"the AI agent will inherit the Looker roles and access of the user who authenticated,"* and it *"cannot access data or models that the authenticated user is not authorized to see"* ([Looker MCP](https://docs.cloud.google.com/looker/docs/mcp)). The same page lists a limitation: *"OAuth scopes are not yet supported for the managed MCP server. Access control relies on the global tool allowlist and the user's base permissions."*

With the Toolbox and API credentials, the same rule applies to whoever owns the key: *"API requests run with the permissions of the account that is associated with the API credentials"* ([API authentication](https://docs.cloud.google.com/looker/docs/api-auth)). Looker recommends *"API-only service accounts"* for production and unattended automation. Giving that service account a narrow role keeps the agent below an admin's reach.

The admin control is a per-tool switch. *"By default, all MCP tools are disabled for the managed MCP server. Looker admins must explicitly enable the MCP tools,"* and each tool shows whether it reads or writes ([admin MCP page](https://docs.cloud.google.com/looker/docs/admin-panel-platform-mcp)). The "Enable all tools" toggle also enables tools added later, so a write tool that ships next quarter arrives already switched on.

Which clients can connect is also an admin decision. The managed server launched with a "Manage OAuth Clients" admin page, with an Application Library and Custom Clients under *"group-based access controls"* ([release notes](https://cloud.google.com/looker/docs/release-notes)). The library lists pre-registered clients including Claude Code, Claude Desktop, ChatGPT, Cursor, VS Code and Gemini CLI ([Looker MCP](https://docs.cloud.google.com/looker/docs/mcp)). Since August 28, 2026, the managed server also respects the instance's IP allowlist on Looker (original), per the same release notes. So an admin has three levers: which clients, which tools and which network, while the data each person sees still comes from that person's role.

Every agent action is logged: *"Every action taken by an AI agent is logged in Looker System Activity and Cloud Audit Logs"* ([Looker MCP](https://docs.cloud.google.com/looker/docs/mcp)).

## What stays outside LookML?

Anything nobody modeled. The agent finds measures through `get_explores` and `get_measures`; a number that isn't defined in an explore doesn't appear there. If ad spend from Google, Meta and TikTok was never loaded into the warehouse, or was loaded but never joined to orders in LookML, the agent can't return blended ROAS from the model, however well it phrases the request.

The authoring tools open a second path. `get_connection_tables` and `get_connection_table_columns`, by their names, list tables and columns in the database connection, which lets an agent with those tools on look past the model to raw tables and then propose LookML for them. Governance depends on who reviews that change.

And LookML governs only as well as it is written. A measure that sums gross order value under the label "revenue" is what every agent querying that explore returns. Which definitions belong in that layer, and which sources feed it, is covered in [what goes into a semantic layer](https://precisian.io/blog/en/posts/what-goes-into-a-semantic-layer/).

## How do you check your setup?

| Check | Where to look | What a problem looks like | Source |
|---|---|---|---|
| Write tools | Admin, MCP page | `update_project_file` or `delete_project_file` enabled for a consumption use case | [admin MCP page](https://docs.cloud.google.com/looker/docs/admin-panel-platform-mcp) |
| "Enable all tools" | Same page | On: future tools enabled without review | [admin MCP page](https://docs.cloud.google.com/looker/docs/admin-panel-platform-mcp) |
| Identity | OAuth client or Toolbox env vars | `LOOKER_CLIENT_ID` belongs to an admin user | [API authentication](https://docs.cloud.google.com/looker/docs/api-auth) |
| Client list | Manage OAuth Clients | Clients nobody recognizes in the Application Library or Custom Clients | [release notes](https://cloud.google.com/looker/docs/release-notes) |
| Audit trail | System Activity, Cloud Audit Logs | Agent queries you can't attribute to a person | [Looker MCP](https://docs.cloud.google.com/looker/docs/mcp) |
| Hosting | Instance type | Customer-hosted instance: the docs point to the Toolbox | [Looker MCP](https://docs.cloud.google.com/looker/docs/mcp) |

## How do you keep it governed?

1. **Split reading from authoring.** Enable the Model and Query tools for the agent that answers questions; keep LookML authoring for developers in dev mode, where changes go through Git. LookML projects are *"typically version-controlled together through a Git repository"* ([What is LookML](https://docs.cloud.google.com/looker/docs/what-is-lookml)).
2. **Leave "Enable all tools" off** and review new tools when they appear.
3. **Authenticate as the person or as a narrow service account**, not with an admin's key.
4. **Write the definitions before you connect the agent.** If "revenue" means net of returns and canceled orders, that rule has to exist as a LookML measure. Comparing that to a warehouse alone is the subject of [semantic layer vs data warehouse](https://precisian.io/blog/en/posts/semantic-layer-vs-data-warehouse/).

Precisian's part is the data Looker models: it collects Google Ads, Meta, TikTok, Shopify and the other sources into each client's lake, isolated on Precisian's infrastructure, and keeps the metric definitions in a versioned semantic layer. The client's own AI, BI or automation reads it through MCP, API or a direct BI connection, which can include Looker. [MCP server vs BI tool](https://precisian.io/blog/en/posts/mcp-server-vs-bi-tool/) weighs when an agent should query a BI tool's model and when it should use a server built for agents.

## When doesn't the MCP server help?

**The instance isn't hosted by Looker.** The managed server requires a Looker-hosted instance; customer-hosted instances use the Toolbox ([Looker MCP](https://docs.cloud.google.com/looker/docs/mcp)).

**You need finer scopes than the user's role.** OAuth scopes aren't supported on the managed server as of December 17, 2026. The narrowest grant is a role, plus the global tool allowlist.

**The number isn't modeled.** No tool creates a reconciled metric out of data that isn't in the warehouse or isn't joined in LookML.

**The model is wrong.** The agent repeats the measure. Power BI semantic models behave the same way, as covered in [Power BI MCP server](https://precisian.io/blog/en/posts/power-bi-mcp-server/).

If every source already lands in your warehouse, your LookML is reviewed and Looker is the only place anyone asks questions, the managed server may be all you need, with no extra data layer underneath.

## What doesn't this article cover?

Setup steps are in [Google's documentation](https://docs.cloud.google.com/looker/docs/mcp). Out of scope here: Looker Studio, Conversational Analytics, Gemini in Looker and third-party Looker MCP servers.

List which tools are on and whose credentials the agent uses; that pair decides what it can read in Looker and what it can rewrite. [Watch a governed MCP answer](https://precisian.io/en/demo?utm_source=blog&utm_medium=cta&utm_campaign=looker-mcp-server&utm_content=texto) over an isolated lake, with no contract commitment.
