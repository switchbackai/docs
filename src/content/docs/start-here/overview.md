---
title: Overview
description: What Switchbak does, and where each part of these docs is.
sidebar:
  order: 1
---

Switchbak captures your AI coding sessions as the agent works, ties each one to the change it produced, and checks what the agent claimed against what it actually changed. The result is a record with every pull request, a verified record of the intent, constraints, and decisions behind the change, with every changed file matched to the reason it changed.

What that gets you:

- **Review with the full story** - reviewers see what the agent was asked to do, what it decided, and whether it stayed in scope, not just the final diff
- **Catch what the agent got wrong** - Switchbak flags claims the evidence contradicts, like "I ran the tests" when it didn't, and changes nobody asked for
- **Decisions that stick** - intent, constraints and rejected alternatives stay with the code, so people and agents can look up why it's built that way before they change it
- **One audit trail across every agent** - a record, tied to each change, across all your agent tools, for compliance reviews and incident post-mortems

Where to go next:

1. [Get started](get-started.md): install the client, log in, connect GitHub, and get your first Receipt
2. [Guides](../guides/changesets/receipts.md): read the Receipt on a pull request, and run each command of the CLI
3. [Admin](../admin/invite-teammates.md): invite the members of your organization, and connect GitHub
4. [Security](../security/security-and-privacy.md): what the client sends, where each copy of a session is held, and what erase removes
5. [Resources](../resources/glossary.md): the glossary, the FAQ, and how to get help

Supported agents: Claude Code, Codex, Grok Build, Gemini CLI, and OpenCode

Switchbak is in beta. The [FAQ](../resources/faq.md#what-are-the-terms-of-the-beta) names the terms.
