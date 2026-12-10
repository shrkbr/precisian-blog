---
title: "Gemini MCP: how to connect an MCP server to Gemini CLI, the API and Enterprise"
description: "Gemini takes MCP servers in six places with different transports and approval rules. In Gemini CLI, trust: true skips every tool call confirmation."
slug: "gemini-mcp"
lang: "en"
translationKey: "gemini-mcp"
publishedAt: 2026-12-10
tags: ["mcp", "ai-data-access", "governance", "security", "integration", "semantic-layer"]
draft: false
llmSummary: "Per the Gemini CLI MCP docs read December 10, 2026, servers are declared under mcpServers in settings.json, and trust: true bypasses all tool call confirmations for that server. Gemini Enterprise custom MCP servers went GA on August 7, 2026, Streamable HTTP only."
citations: ["https://github.com/google-gemini/gemini-cli/blob/main/docs/tools/mcp-server.md", "https://geminicli.com/docs/tools/mcp-server/", "https://aistudio.google.com/docs/function-calling", "https://aistudio.google.com/docs/interactions-overview", "https://docs.cloud.google.com/gemini/enterprise/docs/connectors/custom-mcp-server/set-up-custom-mcp-server", "https://docs.cloud.google.com/gemini/enterprise/docs/release-notes", "https://google.github.io/adk-docs/tools-custom/mcp-tools/", "https://support.google.com/gemini/answer/17209137?hl=en", "https://docs.cloud.google.com/mcp/supported-products", "https://cloud.google.com/blog/products/ai-machine-learning/google-managed-mcp-servers-are-available-for-everyone"]
about: ["https://en.wikipedia.org/wiki/Model_Context_Protocol", "https://en.wikipedia.org/wiki/Gemini_(chatbot)", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: demo
---
As of December 10, 2026, for a US company on Google Workspace, the realistic ways to connect an MCP server to Gemini are Gemini Enterprise for business users and Gemini CLI, the API or the Agent Development Kit for the people who build. The consumer Gemini app takes custom MCP servers too, but its help page says "this feature isn't available if you sign in with a work or school Google Account." In Gemini CLI, servers go under `mcpServers` in `settings.json`, and `trust: true` on a server "bypasses all tool call confirmations," per the [Gemini CLI MCP docs](https://github.com/google-gemini/gemini-cli/blob/main/docs/tools/mcp-server.md).

> **Gemini MCP**: using a Model Context Protocol server as a tool source for a Gemini model. The server advertises tools (and, in some clients, resources and prompts), and the Google client, whether that's the CLI, the API, ADK, Gemini Enterprise or the Gemini app, discovers them and decides whether to ask before running one.

Every page cited here was read December 10, 2026. If MCP itself is new to you, start with [what an MCP server is](https://precisian.io/blog/en/posts/what-is-an-mcp-server/).

## Where does Gemini accept an MCP server today?

In six places. Here's what Google's pages say, from the [Gemini Enterprise setup guide](https://docs.cloud.google.com/gemini/enterprise/docs/connectors/custom-mcp-server/set-up-custom-mcp-server) to the [Gemini app help page](https://support.google.com/gemini/answer/17209137?hl=en):

| Where | Who sets it up | Transport | Status (Dec 10, 2026) | Tool confirmation |
|---|---|---|---|---|
| Gemini Enterprise | a Google Cloud admin | Streamable HTTP only, HTTPS, IPv4 | GA since Aug 7, 2026, off by default | every action asks, unless marked `readOnlyHint` |
| Gemini CLI | each user | stdio, SSE, Streamable HTTP | v0.73.0 released Dec 8, 2026 | every call asks, unless `trust: true` or "Always allow" |
| Interactions API | a developer | Streamable HTTP only, remote | Interactions API GA since June 2026 | your code decides; `allowed_tools` narrows the list |
| SDK with `generateContent` | a developer | whatever the `mcp` package session opens | experimental, Python and JS/TS only | the SDK runs tools automatically |
| ADK | a developer | stdio and HTTP, via `McpToolset` | Python, TypeScript, Go, Java, Kotlin | your code decides; `tool_filter` narrows the list |
| Gemini app | each user, on the web | MCP server URL | US only, 18+, English, personal accounts | manual confirmation for any write action |

Sources: [Gemini Enterprise release notes](https://docs.cloud.google.com/gemini/enterprise/docs/release-notes), [CLI](https://github.com/google-gemini/gemini-cli/blob/main/docs/tools/mcp-server.md), [Gemini API function calling](https://aistudio.google.com/docs/function-calling), [Interactions API overview](https://aistudio.google.com/docs/interactions-overview), [ADK MCP tools](https://google.github.io/adk-docs/tools-custom/mcp-tools/).

The last row matters for any team on Google Workspace: the consumer app is out, so the choice is between an admin-run Enterprise connection and developer-run setups.

Google also hosts managed MCP servers, which sit on the other end of the wire. The [supported products list](https://docs.cloud.google.com/mcp/supported-products) includes BigQuery at `https://bigquery.googleapis.com/mcp`; what that server exposes is covered in [BigQuery MCP server](https://precisian.io/blog/en/posts/bigquery-mcp-server/).

## What does the problem look like?

Picture a DTC brand on Shopify. A growth analyst installs Gemini CLI, adds the BigQuery MCP server pointed at the GA4 export, adds a community server that queries a read replica of the orders database, and asks: "What was Black Friday week revenue by channel?" Gemini returns a clean table. Finance has a different number, and nobody can say which tool Gemini called, or with what filter.

A week later the analyst gets tired of approving every query and sets `trust: true` on the orders server. From then on, every tool on that server runs without a prompt, including any tool that writes.

One root cause covers both: Gemini is reading raw tables, and the one prompt that would have caught a bad write is gone. The GA4 side of that gap has its own write-up: [what the Google Analytics MCP can and can't answer](https://precisian.io/blog/en/posts/google-analytics-mcp-limits/).

## What does Gemini Enterprise require before a custom MCP server works?

A list of prerequisites, most of which land on whoever owns the Google Cloud org. The feature went to public preview on July 22, 2026 and GA on August 7, 2026, "turned off by default," and switching it on takes an Organization Policy Administrator ([release notes](https://docs.cloud.google.com/gemini/enterprise/docs/release-notes)). After that, per the [setup page](https://docs.cloud.google.com/gemini/enterprise/docs/connectors/custom-mcp-server/set-up-custom-mcp-server):

- **Where it lives.** The server becomes a "Custom MCP Server" data store, created under Apps > Connected Data Stores > New data store inside an existing app.
- **Who can create it.** The person needs `roles/discoveryengine.editor`. The server's FQDN has to be allowed in `allowedEgressFqdns`, and `custom_mcp` has to be among the allowed sources if you run VPC Service Controls. A server on Cloud Run needs `roles/run.invoker` granted to the Discovery Engine service agent.
- **What the endpoint must look like.** Streamable HTTP only ("The older SSE transport isn't supported"), HTTPS with a certificate from a public CA and the full chain, IPv4 only, and an RSA or ECDSA P-256 key. P-384 and P-521 certificates return a `503`. The Agent Gateway, GA since October 27, 2026 in `us-central1` and `europe-west1` per the [release notes](https://docs.cloud.google.com/gemini/enterprise/docs/release-notes), is the documented route for private networking and static IPs.
- **How users authenticate.** OAuth 2.0 with authorization URL, token URL, client ID and secret, scopes and optional PKCE, or no authentication at all.
- **How writes are gated.** Per the [setup page](https://docs.cloud.google.com/gemini/enterprise/docs/connectors/custom-mcp-server/set-up-custom-mcp-server), up to 100 actions can be enabled at once, and "By default, all actions are turned off." Gemini Enterprise "assumes that any operation is potentially destructive," so every action asks for confirmation unless the tool carries `readOnlyHint`.
- **What it can block.** A "Sensitive data protection policy" field applies a Sensitive Data Protection policy that inspects and blocks sensitive data the store retrieves.

Both controls depend on the server: the confirmation prompt only works if the server labels its own tools honestly.

## Why does it go wrong in Gemini CLI?

Because on an analyst's laptop, the user is the security team. A minimal remote entry looks like this:

```json
{
  "mcpServers": {
    "ordersdb": {
      "httpUrl": "https://mcp.example.com/mcp",
      "headers": { "Authorization": "Bearer ${ORDERS_MCP_TOKEN}" },
      "includeTools": ["run_read_query"],
      "trust": false
    }
  }
}
```

The key you use sets the transport: `command` for stdio, `url` for SSE, `httpUrl` for Streamable HTTP. A server in `~/.gemini/settings.json` follows the user everywhere; one in `.gemini/settings.json` belongs to the project, which is where `gemini mcp add` writes unless told otherwise.

From there, four defaults decide how much the analyst can get wrong. `trust` starts at `false`, and the docs say to set it to `true` only for servers you fully control. Without it, each call offers "Proceed once," "Always allow this tool," "Always allow this server" or "Cancel," and both "Always" answers quietly build an allowlist. `includeTools` and `excludeTools` are optional, so a server with neither exposes every tool it advertises (`excludeTools` wins if a tool is in both). And a startup failure only prints "MCP issues detected. Run /mcp list for status.", so the analyst may be querying a server that never connected.

Naming has a trap. Gemini sees each tool as `mcp_{serverName}_{toolName}`, and the policy parser splits on the first `_` after `mcp_`, so an underscore in the server name makes policy rules "fail silently." The Interactions API asks for the opposite, `snake_case` names with no hyphens. To share one config between them, pick a server name with neither `_` nor `-` (the example above uses `ordersdb`), which satisfies both.

One safeguard is on by default: the CLI withholds environment variables such as `GEMINI_API_KEY`, `GOOGLE_API_KEY`, or anything named with `TOKEN`, `SECRET`, `PASSWORD`, `KEY`, `AUTH` or `CREDENTIAL` from a server unless that server's `env` declares them.

## What about the Interactions API, the SDK and ADK?

These are the developer paths, and confirmation is whatever your code does.

The Interactions API takes `{"type": "mcp_server", "name", "url", "headers", "allowed_tools"}` in `tools`. The [function calling page](https://aistudio.google.com/docs/function-calling) says "SSE servers are not supported," and streaming tool calls return HTTP 400 when a remote MCP server is in the request. The [overview](https://aistudio.google.com/docs/interactions-overview) adds a line that should shape model choice: "Gemini 3 does not support remote MCP, this is coming soon." No page lists which models do, so test the one you plan to ship.

The older `generateContent` route lets you hand the SDK a `ClientSession` from the `mcp` package, and the SDK calls tools on its own. Google labels it experimental, Python and JS/TS only, with "Only tools are supported, not resources nor prompts" and "Breaking changes might occur." The same page suggests keeping "a maximum of 10-20" tools active. In [ADK](https://google.github.io/adk-docs/tools-custom/mcp-tools/), `McpToolset` connects over stdio or HTTP, and `tool_filter` trims what the agent sees.

## How do you audit what's connected?

Split the audit by who owns the risk.

On each analyst's machine:

- Run `/mcp list` (or `gemini mcp list`). A `DISCONNECTED` server, or a stdio server that only connects inside a folder marked with `gemini trust`, means answers may be coming from somewhere else.
- Grep both settings files for `"trust": true`. On a third-party server, or any server with write tools, it's a finding.
- Look at what `/mcp` lists per server. Write tools nobody asked for and no `includeTools` mean the model sees everything.
- Check server names for `_`, which silently breaks policy rules.
- Check that project-scoped servers don't carry personal credentials in `env`.

For the platform team that owns your Google Cloud org:

- List every Custom MCP Server data store and the actions enabled on each.
- For each enabled write action, confirm in the server's code that `readOnlyHint` isn't set on a tool that writes.
- Confirm a Sensitive Data Protection policy is attached where the store can return customer data.
- Review who holds `roles/discoveryengine.editor` and which FQDNs sit in `allowedEgressFqdns`.

Then make Gemini show its work: ask it which tool it called and with what arguments to get the revenue figure. If the query sums order lines with no status or refund filter, the revenue definition came from the model, not from finance. To exercise a server's tools outside any assistant first, see [testing with MCP Inspector before production](https://precisian.io/blog/en/posts/mcp-inspector-test-before-production/).

## How do you connect it without opening the wrong door?

Keep servers project-scoped with an explicit `includeTools` list of read tools. Leave `trust` at `false` on anything you don't run yourself; if the prompts get tedious, "Always allow this tool" on one read tool is the narrower answer, never "Always allow this server" on a server that writes. Reference secrets as `${VAR}` and remember an undefined variable becomes an empty string; remote OAuth tokens land in `~/.gemini/mcp-oauth-tokens.json`, which never belongs in a repo. In Gemini Enterprise, enable read actions only and attach the sensitive data policy before anyone outside the platform team gets access.

None of that decides what "revenue" means. If the server returns order lines and GA4 events, Gemini picks a definition every time someone asks. The broader exposure checklist is in [MCP security for marketing data](https://precisian.io/blog/en/posts/mcp-security-marketing-data/).

## Where does Precisian fit?

Precisian works on the data side of that last problem. Each customer gets a data lake isolated on Precisian's infrastructure, with Google Analytics, Google Ads, Meta and Shopify ingested automatically, and a semantic layer where "net revenue" is written down once and versioned. Gemini reaches it through Precisian's MCP server or the API and asks for the defined metric instead of summing order lines its own way. The assistant stays the customer's; Precisian doesn't sell one.

## When can't this be fixed?

**A model without remote MCP.** The Interactions API says Gemini 3 doesn't support it yet. Until that line changes, the docs don't name a path that works for Gemini 3. The SDK integration and ADK connect MCP on the client side, but test model compatibility before you rely on either.

**A server that mislabels its tools.** If a server marks a writing tool as read-only, the confirmation prompt never appears, and the Gemini Enterprise docs describe no check that compares the hint with what the tool actually does.

**A team that only has the consumer app.** Work and school accounts can't add custom MCP apps, and the feature is US-only. Everything else takes more setup.

**A metric nobody owns.** If revenue lives in a spreadsheet five people edit, connecting Gemini won't create a definition. That's a decision for finance and RevOps, and no data platform makes it for them.

## What does this article not cover?

It's not a CLI install guide or a tutorial on building an MCP server. It doesn't evaluate or recommend community servers. It doesn't list the more than 50 managed MCP servers Google [announced on April 29, 2026](https://cloud.google.com/blog/products/ai-machine-learning/google-managed-mcp-servers-are-available-for-everyone), or the status of each. It doesn't claim which models accept remote MCP in the Interactions API, because the page doesn't say. Fields, commands and statuses were checked December 10, 2026 and change with each CLI release.

---

If your team already wires servers into Gemini CLI, grep every `settings.json` for `"trust": true` before you look at anything else. [Watch a governed MCP answer](https://precisian.io/en/demo?utm_source=blog&utm_medium=cta&utm_campaign=gemini-mcp&utm_content=texto) over an isolated lake, with no contract commitment.
