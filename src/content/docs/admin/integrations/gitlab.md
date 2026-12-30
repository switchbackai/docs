---
title: Connect GitLab
description: Connect a GitLab.com group, so that its merge requests get a Receipt.
sidebar:
  label: "GitLab"
  order: 2
---

Connect a GitLab.com group, and Switchbak puts a Receipt on its merge requests, as it does on GitHub pull requests. The Receipt is one note on the merge request, and Switchbak updates it after each push.

We connect the group for you. You can't connect one yourself in the web app or the CLI yet, and self-managed GitLab isn't available.

## Before you start

Connecting a group takes two GitLab tokens. Each one needs the `api` scope:

| Token           | Whose it is                                                    | What Switchbak does with it                                                             |
| --------------- | -------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Service account | A service account of the group, with the Developer role        | Stores it encrypted. Reads merge requests and writes the Receipt with it                |
| One-time        | A person with the Maintainer role on each project of the group | Adds a webhook to each project with it, and doesn't store it. Revoke it when we're done |

[The GitLab connection](../../security/security-and-privacy.md#the-gitlab-connection) says what Switchbak reads, what it keeps and how it stores the token.

## Connect a group

1. Send an email to [help@switchbak.dev](mailto:help@switchbak.dev) with the path of your group, as `acme/platform`, and the name of your workspace. Don't put a token in the email
2. We reply with how to give us the tokens
3. When we tell you that the group is connected, revoke the one-time token

The group appears on the GitLab page of Settings. A merge request gets a Receipt when it has a session, so your teammates still [set up the CLI](../../guides/cli/set-up.md).

The connection covers the projects of the group and its subgroups where the service account is a Developer. It leaves out archived projects, and projects that another group shares with yours. Switchbak looks for new projects every hour.

## The GitLab page

Open Settings, then Integrations, then GitLab. [Workspace policies](../workspace-policies.md#open-settings) says how to open Settings. Every member can see the page. The Groups table lists each connected group:

- Group: the group, with a link to it on GitLab, and how many projects Switchbak reads
- Receipts on: the projects whose merge requests get a Receipt
- Token ends: the day that the service account's token stops working
- Status: see the next table

![The GitLab page of Settings: four groups, one CONNECTED, one TOKEN ENDS SOON, one SUSPENDED and one TOKEN EXPIRED, each with its projects and the day its token ends](gitlab/gitlab.png)

| Status          | What it means                                                       |
| --------------- | ------------------------------------------------------------------- |
| CONNECTED       | Merge requests get Receipts                                         |
| TOKEN ENDS SOON | Merge requests get Receipts, and the token ends in the next 14 days |
| TOKEN EXPIRED   | The token ended. Merge requests get no Receipts until we replace it |
| SUSPENDED       | The connection is off. Merge requests get no Receipts               |

`switchbak status` doesn't read GitLab yet. If your workspace has no GitHub connection, it says `Receipts on pull requests are off`, also when your group is connected. Go by the GitLab page.

## Replace a token

GitLab ends a token on its expiry date. Before that day, make a new token for the same service account and [write to us](../../resources/support.md). We replace the token, and your Receipts continue on the same notes. Don't put the token in the email.

## Disconnect a group

[Write to us](../../resources/support.md), and we disconnect the group. The Receipts already on your merge requests stay. Afterwards, delete the webhooks named `Switchbak` in your projects and revoke the token of the service account.
