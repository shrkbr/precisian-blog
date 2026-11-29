---
title: "Google Sheets MCP server: what's official, what it can edit, and the risk"
description: "Google's official Sheets MCP server went GA on November 24, 2026. Its 9 tools read and edit spreadsheets with the permissions of whoever connected it."
slug: "google-sheets-mcp"
lang: "en"
translationKey: "google-sheets-mcp"
publishedAt: 2026-11-29
tags: ["mcp", "ai-data-access", "governance", "security", "semantic-layer", "metric-hallucination", "prompt-injection", "integration"]
draft: false
llmSummary: "Google's official Sheets MCP server (sheetsmcp.googleapis.com) became generally available on November 24, 2026, per the Google Workspace developer release notes. Its 9 tools read values and metadata and edit cells, formulas and sheets with the connecting user's permissions."
citations: ["https://developers.google.com/workspace/release-notes", "https://developers.google.com/workspace/sheets/api/guides/configure-mcp-server", "https://developers.google.com/workspace/sheets/api/reference/mcp", "https://developers.google.com/workspace/sheets/api/reference/mcp/tools_list/get_values", "https://developers.google.com/workspace/sheets/api/reference/mcp/tools_list/update_spreadsheet", "https://developers.google.com/workspace/sheets/api/reference/mcp/tools_list/batch_clear_values", "https://developers.google.com/workspace/sheets/api/scopes", "https://developers.google.com/workspace/guides/mcp-elicitation", "https://developers.google.com/workspace/guides/configure-mcp-security", "https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets.values/get", "https://github.com/xing5/mcp-google-sheets", "https://github.com/taylorwilsdon/google_workspace_mcp"]
about: ["https://en.wikipedia.org/wiki/Model_Context_Protocol", "https://en.wikipedia.org/wiki/Google_Sheets", "https://precisian.io/en"]
author: "Gabriel Sorato"
readingTimeMinutes: 8
cta: demo
---
Yes, Google has an official Google Sheets MCP server. The remote server at `https://sheetsmcp.googleapis.com/mcp/v1` launched in developer preview on July 13, 2026 and became generally available on November 24, 2026, according to the [Google Workspace developer release notes](https://developers.google.com/workspace/release-notes) read November 29, 2026. Its 9 tools read cells and metadata, and they also write: values, formulas, rows and whole sheets. The agent acts with the permissions of whoever connected it, and that's where the risk starts.

> **Google Sheets MCP server**: a Google-hosted Model Context Protocol server at `sheetsmcp.googleapis.com`, authenticated with OAuth 2.0, that lets an AI agent (Claude, Google Antigravity or another MCP client) read and edit spreadsheets on a user's behalf. Per the [docs](https://developers.google.com/workspace/sheets/api/guides/configure-mcp-server), it inherits "the same permissions and data governance controls as the user."

## What does the official Google Sheets MCP server do?

It reads and it writes. The [server reference](https://developers.google.com/workspace/sheets/api/reference/mcp), read November 29, 2026, lists the same 9 tools on both endpoints, `/mcp/v1` and `/mcp/v1self`. `/mcp/v1` is the primary endpoint, for hosts that support form elicitation, the approval request the server sends to the user; `/mcp/v1self` is the fallback for hosts without that support and, per the [approvals docs](https://developers.google.com/workspace/guides/mcp-elicitation), omits tools that always require approval and returns only results accessible without it. The `readOnlyHint` values and scopes in the table come from each tool's page in that same [reference](https://developers.google.com/workspace/sheets/api/reference/mcp), read the same day:

| Tool | What the docs say it does | `readOnlyHint` | Accepted scopes |
|---|---|---|---|
| `get_values` | Reads values from a range in A1 or R1C1 notation | yes | `spreadsheets.readonly`, `drive.readonly`, `drive.file`, `spreadsheets`, `drive` |
| `get_spreadsheet` | Titles, sheet names, grid properties and metadata; the full grid with `includeGridData` | yes | same as `get_values` |
| `update_values` | Writes values to a range | no | `spreadsheets`, `drive.file`, `drive` |
| `append_values` | Appends rows after the last row of a table | no | `spreadsheets`, `drive.file`, `drive` |
| `update_formulas` | Writes formulas to a range | no | `spreadsheets`, `drive.file`, `drive` |
| `batch_clear_values` | Clears one or more ranges | no | `spreadsheets`, `drive.file`, `drive` |
| `insert_dimension` | Inserts rows or columns at an index | no | `spreadsheets`, `drive` |
| `copy_sheet_to_another_spreadsheet` | Copies one sheet into another spreadsheet | no | `spreadsheets`, `drive.file`, `drive` |
| `update_spreadsheet` | Applies `spreadsheets.batchUpdate` requests from the REST API | no | `spreadsheets`, `drive.file`, `drive` |

Sources: [Sheets MCP reference](https://developers.google.com/workspace/sheets/api/reference/mcp) and the tool pages for [`get_values`](https://developers.google.com/workspace/sheets/api/reference/mcp/tools_list/get_values), [`update_spreadsheet`](https://developers.google.com/workspace/sheets/api/reference/mcp/tools_list/update_spreadsheet) and [`batch_clear_values`](https://developers.google.com/workspace/sheets/api/reference/mcp/tools_list/batch_clear_values).

The operations `update_spreadsheet` accepts include `deleteSheet`, `deleteRange`, `deleteDimension`, `findReplace` and `deleteProtectedRange`. An agent holding the `spreadsheets` scope can delete a tab, rewrite text in bulk and remove range protection, as long as the user who connected it is allowed to.

Setup, per the [configuration guide](https://developers.google.com/workspace/sheets/api/guides/configure-mcp-server), needs a Google Cloud project with `sheets.googleapis.com` and `sheetsmcp.googleapis.com` enabled and an OAuth client with **Use this client for an AI-powered agent** checked. Since November 11, 2026, Workspace MCP servers reject clients without that flag ([release notes](https://developers.google.com/workspace/release-notes), October 12, 2026 entry). For Claude, the guide requires an Enterprise, Pro, Max or Team plan and a custom connector with the `https://claude.ai/api/mcp/auth_callback` redirect URI.

## Which OAuth scopes does it ask for, and what does each one unlock?

The setup page has you add four scopes to the consent screen: `drive.readonly`, `drive.file`, `spreadsheets.readonly` and `spreadsheets`. The [Sheets API scopes page](https://developers.google.com/workspace/sheets/api/scopes), read November 29, 2026, describes them this way:

| Scope | Official description | Google's classification |
|---|---|---|
| `https://www.googleapis.com/auth/spreadsheets` | "See, edit, create, and delete all your Google Sheets spreadsheets." | Sensitive |
| `https://www.googleapis.com/auth/spreadsheets.readonly` | "See all your Google Sheets spreadsheets." | Sensitive |
| `https://www.googleapis.com/auth/drive.file` | "See, edit, create, and delete only the specific Google Drive files you use with this app." | Recommended Non-sensitive |
| `https://www.googleapis.com/auth/drive.readonly` | "See and download all your Google Drive files." | Restricted |

`spreadsheets` covers **every** spreadsheet in the account, not only the one you pointed the agent at. `drive.file` is the only scope limited per file, and it's the one Google itself recommends where possible.

## What does it look like when a spreadsheet becomes the AI's data source?

The same agent gives three revenue numbers for the same month.

Picture a brand that closes the month in a "November close" spreadsheet: one tab with orders exported from Shopify, one with the Amazon Seller Central payments report, and a "Net revenue" column driven by a formula. The team connects the Sheets MCP server to Claude and asks, over the week, what they sold. A round-number example, synthetic:

| Day | What happened in the spreadsheet | Agent's answer |
|---|---|---|
| Monday | Original formula, shipping included | $412,000 |
| Wednesday | Someone in finance edited the formula to drop shipping | $389,000 |
| Friday | The agent read the raw orders tab and excluded refunds on its own | $371,000 |

No call failed. All three answers read real data. The difference is who decided what revenue means, and when.

## Why does a spreadsheet reopen the definition problem?

Because the business rule lives in a cell any editor can change, and the tool returns the result without the rule.

**`get_values` returns a value, not a definition.** The [tool's](https://developers.google.com/workspace/sheets/api/reference/mcp/tools_list/get_values) input schema takes only `spreadsheetId` and `range`. It doesn't expose `valueRenderOption`, which in the REST API defaults to `FORMATTED_VALUE`, formatted "according to the cell's formatting" and the spreadsheet's locale ([`spreadsheets.values.get`](https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets.values/get)). The MCP docs don't say which option the tool uses. The formula behind the number only shows up if the agent asks `get_spreadsheet` for the full grid.

**The agent picks the range.** Ask "what did we sell" and the model decides which tab and which column to sum. When it picks the raw tab, it makes up the filter. That's [metric hallucination](https://precisian.io/blog/en/posts/metric-hallucination/): real data, improvised definition.

**The agent can also rewrite the rule.** `update_formulas` writes formulas. If the agent "fixes" the revenue column, the number changes for everyone who opens the spreadsheet afterward, the CFO included.

**Workspace policy decides whether a call needs approval.** The [form elicitation docs](https://developers.google.com/workspace/guides/mcp-elicitation), read November 29, 2026, say edits to a private, unshared file run without confirmation. Reading files shared inside the organization defaults to **Allow**. Editing an internally shared resource asks for approval by default. That default ships with **Except when user always allows** checked, though, so an "always allow" the user saves pre-approves later calls from the same agent.

**The annotations won't make a client cautious.** The reference pages mark `batch_clear_values` and `update_spreadsheet` with `destructiveHint` off ([reference](https://developers.google.com/workspace/sheets/api/reference/mcp/tools_list/batch_clear_values)). An MCP client that decides when to confirm based on annotations alone won't ask before clearing a range.

**Third-party text becomes instructions.** Google warns on the [setup page](https://developers.google.com/workspace/sheets/api/guides/configure-mcp-server) that spreadsheets from unverified sources "might contain hidden instructions that can hijack your session and let an attacker modify, steal, or delete your data." Product reviews, order notes and form responses are exactly that kind of text. The mechanism is in [prompt injection through marketing data](https://precisian.io/blog/en/posts/prompt-injection-marketing-data/).

## How are community Google Sheets MCP servers different?

They call the Sheets REST API directly, and each handles authentication its own way. I'm describing them from their own docs, read November 29, 2026, and not evaluating either:

- The [`xing5/mcp-google-sheets`](https://github.com/xing5/mcp-google-sheets) README recommends a service account with **Editor** access to a Drive folder, or OAuth with the `spreadsheets` and `drive` scopes, and enables 19 tools by default, including `share_spreadsheet`.
- The [`taylorwilsdon/google_workspace_mcp`](https://github.com/taylorwilsdon/google_workspace_mcp) README covers many Workspace services in one server, with tool tiers and a `--read-only` mode.

There's also a policy difference. In the November 24, 2026 [release notes](https://developers.google.com/workspace/release-notes) entries for Gmail, Drive and Calendar, Google wrote that "MCP is required when AI agents or similar access tools obtain data from Google Workspace APIs," and that starting February 1, 2027, AI agents calling REST APIs directly are limited to Standard Tier quotas. The notes don't say whether the rule covers the Sheets API.

## How do you audit your Google Sheets MCP setup?

Seven checks. The console ones need access to the Google Cloud project; the policy ones need a Workspace admin.

| Check | Where to look | What signals a problem |
|---|---|---|
| Granted scope | **Google Auth Platform > Data Access** and your [Google Account connections](https://myaccount.google.com/connections) | `spreadsheets` or `drive` for an agent that only answers questions |
| OAuth client | **Google Auth Platform > Clients** | One client serving both the agent and a regular integration |
| Endpoint | Connector URL in the MCP client | `/mcp/v1self` with local confirmations turned off in the host |
| Review policy | Admin console, user review for external agents, internal collaboration | A saved "always allow" for whoever edits the finance spreadsheet |
| Where the revenue rule lives | The column formula and the spreadsheet's version history | A formula edited this month, or two tabs computing revenue |
| Open-text columns | Comment, review and order-note columns | Text written by customers or vendors within the agent's reach |
| Logs | **OAuth log events** in the admin security investigation tool | Write calls nobody remembers asking for |

Sources: [Sheets MCP configuration](https://developers.google.com/workspace/sheets/api/guides/configure-mcp-server) and [form elicitation](https://developers.google.com/workspace/guides/mcp-elicitation).

Then ask the same revenue question in three fresh conversations and compare against the column formula. If the answer moves, the revenue rule isn't written down anywhere.

## How do you fix it?

**1. Read-only scopes for read-only agents.** If the agent exists to answer questions, grant only `spreadsheets.readonly`. `drive.file` is scoped per file, but it allows writes to those files (the write tools accept it); use it when the agent needs to edit one specific spreadsheet, never for a read-only agent. No write scope on that client's consent screen.

**2. Approvals that don't turn into "always".** Use `/mcp/v1` with a host that supports elicitation. For shared finance spreadsheets, an admin can uncheck **Except when user always allows** for internal collaboration, so every edit asks for confirmation with no persistent shortcut ([docs](https://developers.google.com/workspace/guides/mcp-elicitation)). Keep the host's local confirmation for writes too, since the annotations don't flag clearing as destructive.

**3. Content screening.** The [Workspace MCP security guide](https://developers.google.com/workspace/guides/configure-mcp-security) describes Model Armor with `--google-mcp-server-enforcement-type=INSPECT_AND_BLOCK` to inspect calls and responses. The same page warns that with logging on, Model Armor logs the entire payload.

**4. The spreadsheet as output, not source.** The team can keep reading the monthly close in Sheets. The revenue rule is what moves out: written once, with a name, a version and an owner, in a semantic layer, with the spreadsheet receiving the finished number. What goes into one is in [what goes into a semantic layer](https://precisian.io/blog/en/posts/what-goes-into-a-semantic-layer/), and how to secure the server that serves it is in [MCP security for marketing data](https://precisian.io/blog/en/posts/mcp-security-marketing-data/).

This is where Precisian fits, and where it doesn't. Precisian has no MCP connector for Google Sheets. Data from Google Ads, Meta, Google Analytics and Shopify (among the sources Precisian ingests automatically) lands in a data lake isolated per customer, on Precisian's infrastructure, with a semantic layer on top and access through Precisian's MCP server, API or the customer's BI. The agent asks the defined metric for "net revenue from November's Shopify orders", not a cell. If Sheets is where an export connector drops your data today, the trade-off is covered in [Supermetrics alternatives for AI data](https://precisian.io/blog/en/posts/supermetrics-alternatives-ai-data/).

## When can't it be fixed?

**When the spreadsheet is the system of record.** Wholesale orders taken over email and logged by hand in a spreadsheet don't exist in Shopify or the ERP. The spreadsheet is the revenue definition. The fix is process (who edits, what gets logged), and Precisian is the wrong choice: there's no source system to ingest.

**When the agent runs unattended overnight.** The [approvals docs](https://developers.google.com/workspace/guides/mcp-elicitation) say integrations without interactive prompts "can only run MCP actions that don't require user confirmation." A nightly job that writes to a shared spreadsheet only works if an admin sets that action to **Allow**, and then the approval gate is gone.

**When it's a personal Google account.** Without a Workspace admin, the domain policy layer doesn't exist. You're left with the granted scope and the host's own rules.

**When the data has already left.** A sheet copied with `copy_sheet_to_another_spreadsheet` into someone else's spreadsheet, or a downloaded file, carries formula and data with it. Narrowing the scope later doesn't bring the copy back.

## What does this article not cover?

It isn't a step-by-step setup guide: client-by-client steps are in the [configuration docs](https://developers.google.com/workspace/sheets/api/guides/configure-mcp-server). It doesn't cover quotas or tier billing, which the November 24, 2026 notes detail for Gmail, Drive and Calendar. It doesn't evaluate or recommend community servers. Tool names, annotations and scopes were checked on November 29, 2026 and change with the product. For how MCP servers differ from plain APIs, see [what is an MCP server](https://precisian.io/blog/en/posts/what-is-an-mcp-server/).

---

If an agent of yours already reads the month-end spreadsheet, start by opening the revenue column's formula and writing down who edited it this month. [Watch a governed MCP answer](https://precisian.io/en/demo?utm_source=blog&utm_medium=cta&utm_campaign=google-sheets-mcp&utm_content=texto) over an isolated lake, with no contract commitment.
