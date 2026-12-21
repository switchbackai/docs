---
title: Agent instructions
description: Tell the coding agents of a repository when to call the Switchbak tools, with a section for AGENTS.md or CLAUDE.md, or with the Claude Code plugin.
agent: Add the Switchbak section on this page to the AGENTS.md or CLAUDE.md of this repository, and show me the change.
sidebar:
  order: 6
---

An agent calls an MCP tool when the task or the repository asks it to. [MCP](mcp.md) gives your agent the Switchbak tools. This page tells it when to use them in your repository.

You can do it two ways:

- Add the Switchbak section to the `AGENTS.md` or `CLAUDE.md` of the repository. Every agent that reads the file gets it, from any vendor.
- Install the Switchbak plugin for Claude Code. It adds the MCP server and a command that writes the section for you.

## The section for AGENTS.md or CLAUDE.md

Add this to the `AGENTS.md` or `CLAUDE.md` at the root of the repository:

```markdown
## Switchbak

- Before you change a file, call the Switchbak `why` tool with this
  repository and the path of the file. It returns the Receipts of the merged
  pull requests that changed the file: the intent, the decisions, the
  constraints and the redirects.
```

Commit it like any other change, so every clone gets it. The section only says what `why` does and when your repository asks for it. It doesn't tell the agent to prefer Switchbak over another tool.

The agent still needs the tools. Add them with the command on [MCP](mcp.md) for your agent.

### When precheck is available

`precheck` isn't available yet. When your agent lists a Switchbak tool named `precheck`, add this line as the last item of the section:

```markdown
- Before you open a pull request, call the Switchbak `precheck` tool. It runs
  the Audit on your changes and your session before the pull request exists.
```

## The Claude Code plugin

The plugin holds the Switchbak MCP server and the `/switchbak:agents-md` command. It uses `switchbak mcp`, so you'll need the CLI set up and logged in on your Mac. If you haven't done that yet, start with [Set up the CLI](cli/set-up.md).

Install it once:

```bash
claude plugin marketplace add switchbackai/homebrew-tap
```

```bash
claude plugin install switchbak@switchbak
```

If you or `switchbak setup` added the server with `claude mcp add` before, remove that one, so Claude Code doesn't start two. While the plugin is on, setup doesn't add it again, and removes the one it added the next time it runs.

```bash
claude mcp remove --scope user switchbak
```

To check the connection, run `/mcp` in Claude Code. The plugin's server shows as `plugin:switchbak:switchbak`. If it failed to connect, run `switchbak login`, then reconnect it from `/mcp`.

### Add the section with the plugin

In a repository, run this in Claude Code:

```text
/switchbak:agents-md
```

It adds the section to `AGENTS.md`, or to `CLAUDE.md` if that's the only one there. Name the file to pick it: `/switchbak:agents-md CLAUDE.md`. If the file already has a `## Switchbak` section, the command replaces it. It adds the `precheck` line only when the server has that tool. It shows the change and doesn't commit it.

Claude doesn't run this command on its own. Only you do.

### Remove the plugin

```bash
claude plugin uninstall switchbak@switchbak
```

The section stays in your repository until you delete it.

<!-- Source: clients/macos/plugin/, services/sep/docs/MCP.md, EPD-971. -->
