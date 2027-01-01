---
title: Connect GitLab
description: Connect a GitLab.com group, so that its merge requests get a Receipt.
sidebar:
  label: "GitLab"
  order: 2
---

Connect a GitLab.com group, and Switchbak puts a Receipt on its merge requests, as it does on GitHub pull requests. The Receipt is one note on the merge request, and Switchbak updates it after each push.

An admin of the workspace connects the group in the web app. Self-managed GitLab isn't available.

## Before you start

Connecting a group takes two GitLab tokens. Each one needs the `api` scope:

| Token                 | Whose it is                                             | What Switchbak does with it                                                             |
| --------------------- | ------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Service account token | A service account of the group, with the Developer role | Stores it encrypted. Reads merge requests and writes the Receipt with it                |
| Personal access token | A person with the Owner role on the group               | Adds a webhook to each project with it once, and doesn't store it. Revoke it afterwards |

[The GitLab connection](../../security/security-and-privacy.md#the-gitlab-connection) says what Switchbak reads, what it keeps and how it stores the token.

## Connect a group

1. Open Settings, then Integrations, then GitLab, and select Connect
2. Enter your group. Its path is in the URL of the group page: for `gitlab.com/my-group/my-subgroup`, enter `my-group/my-subgroup`. Then paste both tokens
3. Select Connect. Switchbak checks both tokens before it connects the group. The Owner role shows that the group is yours to connect; a role inherited from a parent group counts. If something is wrong, it says what: the scope, the role, the group, or that another workspace has the group
4. Revoke the personal access token in GitLab

You can also start from the terminal with `switchbak connect`, or from the Connect GitHub or GitLab step of Get started, below your name in the sidebar. A workspace that uses only GitLab completes its setup without the GitHub App.

If a project gets no webhook, the group stays connected and the page says so. Switchbak checks that project once an hour until you [add the webhooks again](#add-webhooks).

The group appears on the GitLab page of Settings. A merge request gets a Receipt when it has a session, so your teammates still [set up the CLI](../../guides/cli/set-up.md).

The connection covers the projects of the group and its subgroups where the service account is a Developer. It leaves out archived projects, and projects that another group shares with yours. Switchbak looks for new projects every hour. [Add webhooks](#add-webhooks) to give a new project its webhook.

## The GitLab page

Open Settings, then Integrations, then GitLab. [Workspace policies](../workspace-policies.md#open-settings) says how to open Settings. Every member can see the page, and only an admin can change it. The Groups table lists each connected group:

- Group: the group, with a link to it on GitLab, and how many projects Switchbak reads
- Receipts on: the projects whose merge requests get a Receipt
- Token ends: the day that the service account's token stops working
- Status: see the next table

![The GitLab page of Settings: four groups, one CONNECTED, one REPLACE TOKEN, one DISCONNECTED and one TOKEN EXPIRED, each with its projects and the day its token ends](gitlab/gitlab.png)

| Status        | What it means                                                                                                       |
| ------------- | ------------------------------------------------------------------------------------------------------------------- |
| CONNECTED     | Merge requests get Receipts                                                                                         |
| REPLACE TOKEN | Merge requests get Receipts, and the token ends in the next 14 days. [Replace it](#replace-a-token) before that day |
| TOKEN EXPIRED | The token ended. Merge requests get no Receipts until an admin replaces it                                          |
| DISCONNECTED  | The connection is off. Merge requests get no Receipts. [Write to us](../../resources/support.md)                    |

`switchbak status` lists your groups too:

```text
gitlab    connected: acme/platform
```

If the token ended, the line says `token expired` and names the group.

## Add webhooks

A webhook tells Switchbak about a merge request at once. Add them again after you add a project to the group, or when a webhook failed:

1. In the row of the group, select Manage, then Add webhooks
2. Paste a personal access token of a person with the Maintainer role on each project
3. Revoke the token in GitLab

## Replace a token

GitLab ends a token on its expiry date. Before that day:

1. In GitLab, make a new token for the same service account, with the `api` scope
2. In the row of the group, select Manage, then Replace token, and paste it

Your Receipts continue on the same notes. With a token of another user, each open merge request gets a second Receipt.

## Disconnect a group

1. In the row of the group, select Manage, then Disconnect. For a group that is DISCONNECTED already, select Remove
2. In GitLab, delete the webhooks named `Switchbak` in your projects and revoke the token of the service account

Switchbak deletes the stored token. The Receipts already on your merge requests stay.

The [security log](../workspace-policies.md#what-the-security-log-records) has a row for each of these changes.
