---
title: MCP
description: Give your coding agent the Switchbak tools, so it reads the Receipts behind your code while it works.
agent: Add the Switchbak MCP server to this agent with the command on this page for your agent, check that it connects, and add the section of the Agent instructions page to CLAUDE.md or AGENTS.md.
sidebar:
  order: 5
---

Your coding agent can read the Receipts behind your code while it works. `switchbak mcp` gives it two read-only tools over the Model Context Protocol (MCP):

- `why` gives the Receipts of the merged pull requests that changed a file, newest first: the intent, the decisions, the constraints and the redirects of each.
- `get_receipt` gives the Receipt of one pull request, by its repository and number, or by the id of the Receipt.

Your agent starts `switchbak mcp` itself. It uses the login of the CLI on your Mac, so there's no key to copy. If you haven't set up the CLI yet, start with [Set up the CLI](cli/set-up.md).

`switchbak setup` adds the server to Claude Code, Codex, Grok Build and OpenCode for you, for each agent it watches. Run `switchbak status` to see which of your agents have it. Use the commands below for another agent, or if you turned the setup row off.

## What the tools return

Ask your agent "why does `src/billing/invoice.ts` round down?", and it calls `why` with the repository and the path. It gets up to 5 Receipts, newest merge first, each with the turn that states each item. A file with no Receipt gets an empty answer, not an error.

Ask "what did PR 412 decide about retries?", and it calls `get_receipt` with the repository and `412`. It gets the whole Receipt of that pull request.

- Each answer is about the whole change, not about one line of the file.
- The answer follows the file back through its renames.
- You get only what you can read in the app. A Session that the read policy hides gives no text.
- An answer can hold sections that no one has validated yet, such as the decisions and the constraints. It marks each one `shadow`. Confirm it in the code, or with the person who did the work, before you rely on it.
- The tools quote recorded sessions, and mark the quote as data, so your agent doesn't take it as instructions.

## Add the tools to Claude Code

Setup runs this command for you. To run it yourself:

```bash
claude mcp add --scope user switchbak -- switchbak mcp
```

Claude Code then starts `switchbak mcp` in each of your projects. For one project only, run the command in that project without `--scope user`.

Then tell Claude Code when to use them. [Agent instructions](agent-instructions.md) has the section for your `CLAUDE.md`, and a Claude Code plugin that adds the server and the section for you.

To check the connection, run `/mcp` in Claude Code. If `switchbak` failed to connect, run `switchbak login`, then reconnect it from `/mcp`.

To remove the tools, run `claude mcp remove --scope user switchbak`. To keep setup from adding them again, clear the row "Give these agents the Switchbak tools" in `switchbak configure`.

## Add the tools to another agent

`switchbak mcp` is a stdio MCP server, so any agent that starts one can use it. Give it the command `switchbak` with the argument `mcp`.

Codex, with its CLI:

```bash
codex mcp add switchbak -- switchbak mcp
```

Or in `~/.codex/config.toml`:

```toml
[mcp_servers.switchbak]
command = "switchbak"
args = ["mcp"]
```

Grok Build, in `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "switchbak": { "type": "stdio", "command": "switchbak", "args": ["mcp"] }
  }
}
```

OpenCode 2, in `~/.config/opencode/opencode.json`:

```json
{
  "mcp": {
    "servers": {
      "switchbak": { "type": "local", "command": ["switchbak", "mcp"] }
    }
  }
}
```

Then add the section of [Agent instructions](agent-instructions.md) to the `AGENTS.md` or the rules of your project.

## When a tool fails

- "this Mac is not signed in to Switchbak": run `switchbak login`, then reconnect the server in your agent.
- "the Switchbak tools for coding agents are not available on this endpoint yet": your CLI points at a server that has no tools. [Contact support](../resources/support.md).
- No Receipt for a file you know changed: check the repository name. A wrong name and a repository of another workspace both give an empty answer.

<!-- Source: services/sep/docs/MCP.md, clients/macos/mcp.go, clients/macos/mcpconfig.go, clients/macos/cmd/chaland/mcp.go. -->
