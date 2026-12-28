---
title: FAQ
description: The terms of the beta, and answers to the questions that people ask first.
sidebar:
  order: 2
---

## What are the terms of the beta?

Switchbak is in beta. During the beta, these terms apply:

- The service runs in an environment that is not stable. It can stop or change without notice.
- Switchbak does not guarantee the durability of your data. Do not use the warehouse as the only copy of a session.
- At the end of the beta, Switchbak deletes the data of your organization from the warehouse. The backups that hold it expire 30 days later. The other copies that erase does not reach stay, as [What erase removes, and what stays](../security/security-and-privacy.md#what-erase-removes-and-what-stays) names.

## Which computers does the client run on?

A Mac with Apple silicon (M1 or later) and macOS 13 or later. The client does not run on a Mac with an Intel processor, on Windows or on Linux. [Set up the CLI](../guides/cli/set-up.md#before-you-start) names what else you need.

## Do I need to update the client?

No. The client updates itself, from the first version after 0.1.54. [Update](../guides/cli/manage.md#update) says how to update now, and how to move from an older version. An admin can [turn automatic updates off](../admin/workspace-policies.md#turn-automatic-cli-updates-off).

## Which agents does Switchbak support?

Claude Code, Codex, Grok Build, Gemini CLI and OpenCode. [Supported agents](../guides/cli/set-up.md#supported-agents) names where each keeps its session files.

## Who can read my sessions?

You and the Auditors of your organization read your sessions in full. With the setting "Let teammates read Sessions" on, the default, the other members read a session in full when a Receipt on a pull request pins it, and read only its metadata until then. With the setting off, the other members cannot read your sessions. You can share a session with one named member from its Share button, and that member reads it in full. An admin can mark a session private, and can read a hidden session with a logged reason. A login of another organization cannot read them. [Who reads a session](../security/security-and-privacy.md#who-reads-a-session) has the rules.

## Who can see the Receipt on a pull request?

Everyone who can see the pull request can see the comment. Only a signed-in member of your organization can open the Receipt on `app.switchbak.dev`. See [The GitHub App](../security/security-and-privacy.md#the-github-app).

## Why does my pull request have no Receipt?

[If there's no Receipt](../guides/cli/set-up.md#if-theres-no-receipt) lists the causes and what to do for each.

## How do I remove a session?

To keep a session from being sent, run `switchbak ignore <path>`. To remove a session that the server holds, ask a workspace Admin to erase it. [Erase a session](../guides/cli/manage.md#erase-a-session) says what it removes and what stays.
