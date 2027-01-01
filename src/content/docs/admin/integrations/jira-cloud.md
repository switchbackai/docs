---
title: Connect Jira Cloud
description: Connect a Jira Cloud site, so that each Session and pull request shows the issues it works on.
sidebar:
  label: "Jira Cloud"
  order: 3
---

Connect a Jira Cloud site, and Switchbak shows each Jira issue beside the agent work on it: the Sessions, the pull requests, the Receipts and the cost.

An admin of the workspace connects the site in the web app. Switchbak only reads your projects and issues, and changes none. The connection isn't a way to sign in. Jira Data Center isn't available.

## Before you start

Switchbak sees what the person who connects the site can see in Jira. Use an Atlassian account that can open each project you want to cover. The access ends with that account.

[The Jira connection](../../security/security-and-privacy.md#the-jira-connection) says what Switchbak reads and what it keeps.

## Connect a site

1. Open Settings, then Integrations, then Jira Cloud, and press Connect
2. On the Atlassian page, choose one site and accept within 10 minutes. The page lists what Switchbak asks for: to read Jira work and users, and to manage webhooks, which tell it when an issue changes
3. Atlassian sends your browser back to the Jira page, which says that the site is connected

The first issues arrive within about 10 minutes. A large site takes longer. After that, a change in Jira shows in Switchbak soon after you make it.

### Connect another site

A workspace can hold more than one site. Press Connect again and choose the other site on the Atlassian page. Each approval covers one site, so connect them one at a time.

When you choose a site that's connected already, Switchbak renews its access and keeps what you left out.

If two sites have an issue with the same key, Switchbak links a key to an issue only when the Session or the pull request also says which site it means, such as with the full Jira link.

## Where issues show

- A Session: the issues that it names, with how it names each one, such as `read by agent`, `named in prompt` or `on branch`
- A pull request in the app: an Issues list, with how each link is known. An issue that the pull request names and none of its Sessions does gets a warning
- An issue's own page: its Sessions, pull requests, Receipts, cost and status changes, and other issues whose Sessions edit the same files
- Signals: [Work by issue](../../guides/signals.md#work-by-issue) on the Usage tab, by sprint, epic or project
- The Receipt on GitHub: an Issue line with the key and a link to Jira. It never holds the summary or any other text of the issue

Switchbak finds an issue by its key, such as `ACME-42`, in a prompt, a branch name, a commit, the title or description of a pull request, or a Jira tool that the agent calls. To link a pull request to an issue, put the key in its title or its branch name.

### Issues with a security level

For an issue with a Jira security level, Switchbak shows only the key, the status and a link, marked Restricted in Jira. Each role gets the same answer, admins included. The people who can open the issue in Jira read it there. Switchbak still stores a copy of it. To keep it out, [leave out its project](#leave-out-projects).

## The Jira page

Open Settings, then Integrations, then Jira Cloud. Every member can see the page, and only an admin can change it. The Sites table lists each site:

- Site: the site, with a link to it
- Access from: who connected it, and when
- Access checked: the last day that Switchbak renewed its access
- Left out: the projects and issue types that Switchbak doesn't read
- Status: see the next table

![The Jira page of Settings: the Sites table, with the person who gave the access, what is left out and the status of each site](jira-cloud/jira.png)

| Status        | What it means                                                                                             |
| ------------- | --------------------------------------------------------------------------------------------------------- |
| CONNECTED     | Switchbak reads the site                                                                                  |
| CONNECT AGAIN | The person who gave the access left the workspace. Connect the site again before their account ends       |
| ACCESS ENDED  | Atlassian ended the access, and Switchbak stopped reading the site. Connect it again                      |
| DISCONNECTED  | The connection is off. The issues that Switchbak stored stay until you [purge them](#purge-stored-issues) |

To connect a site again, select Manage, then Connect again.

## Leave out projects

1. In the row of the site, select Manage, then Leave out projects
2. Check the projects and the issue types that Switchbak must not read, and select Save

Switchbak reads a project or an issue type that someone adds in Jira later, until you check it here. Leaving out a project stops the reading, and the app then shows only the keys of its issues. What Switchbak stored stays. Purge the project to erase that too.

## Disconnect a site

1. In the row of the site, select Manage, then Disconnect
2. In Atlassian, the person who gave the access removes Switchbak from the connected apps of their account

Switchbak deletes its access and stops reading the site. The stored issues stay until you purge them.

## Purge stored issues

A purge erases the stored issues of a project or a site, and their links to Sessions and pull requests. You can't undo it, and Jira doesn't change.

1. Leave out the project, or disconnect the site. Switchbak doesn't purge what it still reads
2. In the row of the site, select Manage, then Purge stored issues
3. For a connected site, choose the project. Then select Purge

Receipts stay, and so do the issue keys that your Sessions name.

The [security log](../workspace-policies.md#what-the-security-log-records) has a row for each of these changes.
