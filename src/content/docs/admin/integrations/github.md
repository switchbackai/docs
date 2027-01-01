---
title: Connect GitHub
description: Install the Switchbak App on a GitHub account or organization, so that its pull requests get a Receipt.
sidebar:
  label: "GitHub"
  order: 1
---

```bash
switchbak connect
```

Do this once for each GitHub organization or account whose pull requests get a Receipt. Pull requests get no Receipt until it is done. [Reading an Audit](../../guides/cli/audits.md) does not need it.

The type of your workspace decides what you can connect:

| Workspace | Connects                     |
| --------- | ---------------------------- |
| Personal  | Your own GitHub account only |
| Team      | GitHub organizations only    |

1. Connect opens the Integrations tab of Settings on [app.switchbak.dev](https://app.switchbak.dev). Sign in if it asks
2. Under Source code, press GitHub. The GitHub page opens
3. Press Connect. The Connect GitHub step lists your own account or your organizations
4. Press Install next to your own account for a Personal workspace, or next to your organization for a Team workspace. If the organization is not in the list, type its name in Organization on GitHub
5. On GitHub, select which repositories the GitHub App may read, and press Install & Authorize

GitHub sends your browser back to Switchbak, and the step says "GitHub is connected". Connect then prints `✓ GitHub connected`.

![The Integrations tab of Settings: GitHub under Source code, connected to one organization, GitLab, not connected, and Bitbucket Cloud, Jira Cloud and Linear marked Coming soon](github/integrations.png)

When your organization is already connected, connect prints the connected accounts and opens the same page. To add another organization to a Team workspace, press Connect on the GitHub page, then Install next to it.

A member sees "An Admin connects GitHub for this workspace." on the page. Ask an admin to run `switchbak connect`.

The wrong type of account connects nothing:

- A Personal workspace and an organization: the page says "That is a GitHub organization". Make a Team workspace for the organization at [app.switchbak.dev/signup](https://app.switchbak.dev/signup). Run `switchbak login` again, choose the Team workspace, and connect the organization there
- A Team workspace and your own account: the page says "That is a personal GitHub account". Install the App on your organization instead

The install stays on GitHub, and Switchbak offers it again to the workspace that can take it.

## If a GitHub owner must approve

When you aren't an owner of the GitHub organization, GitHub sends your install to its owners, and the step says "Waiting for an owner to approve". Approving it on GitHub installs the App, but doesn't connect it to your workspace. The same owner does that in Switchbak, because GitHub doesn't show them which workspace asked:

1. [Invite the owner](../invite-teammates.md#invite-a-member) to your workspace, and [change their role](../invite-teammates.md#see-your-members) to Admin
2. Ask the owner to approve the install on GitHub
3. Within 7 days, the owner signs in to [app.switchbak.dev](https://app.switchbak.dev) with the GitHub account that approved it, opens your workspace, and goes to the Connect GitHub step
4. The step says "GitHub installed switchbak on" your organization. The owner presses Accept

If the 7 days pass, the owner uninstalls the App from the organization on GitHub, and installs it again from [its GitHub page](https://github.com/apps/switchbak-ai). That starts a new 7 days.

When your workspace connected this GitHub organization before, the approval connects it again, and nobody has to accept.

## Connect from the web app

An admin can also connect GitHub on [app.switchbak.dev](https://app.switchbak.dev) without the CLI. Click Get started, below your name in the sidebar, then Connect GitHub or GitLab. The step lists your accounts and names what the App can do on GitHub. Press Install next to one, as in the steps above. You can also open it from the GitHub page of Settings, with Connect.

![The Connect GitHub or GitLab step of the Get started popup: Connect a GitLab group, then the GitHub organizations with Install and the Organization on GitHub field](github/step.png)

## The GitHub page

Open Settings, then Integrations, then GitHub. [Workspace policies](../workspace-policies.md#open-settings) says how to open Settings. The Organizations table lists each GitHub account of the workspace:

- Organization: the account, and how many repositories the App reads
- Receipts on: the repositories whose pull requests get a Receipt, or All repositories
- Status: CONNECTED, or DISCONNECTED when the App was uninstalled or an owner suspended it on GitHub

![The GitHub page of Settings: two organizations, each CONNECTED, with Manage and Disconnect, and Refresh and Connect at the top](github/github.png)

An admin sees the buttons:

- Manage opens the settings of the App on GitHub. Select a repository there, and press Refresh on the GitHub page to see it. The Receipt comment appears on the next push to a pull request in that repository that has a session
- Disconnect uninstalls the App from the organization on GitHub, after you confirm. Receipts stop on its repositories. Sessions still upload. The row stays, as DISCONNECTED
- Reconnect, on a DISCONNECTED row, installs the App again. For an App that an owner suspended, it opens GitHub, where an owner unsuspends it

The [security log](../workspace-policies.md#what-the-security-log-records) records each connect and each disconnect, also when an owner uninstalls the App on GitHub.

When the GitHub account is already connected to the Switchbak organization of your team, connect offers to join that organization.

## The permission to read issues

The App reads no issue before your GitHub account grants it the `issues: read` permission. GitHub shows the permission in the install when the App asks for it. For an App that is already installed, GitHub asks an owner to approve the new permission there.

The approval is your choice. Without it, each pull request gets its Receipt in the same way. [The GitHub App](../../security/security-and-privacy.md#the-github-app) says what the App reads.

### The Issues section

The GitHub page lists each GitHub account under Issues, with what you left out of it. Every member can see the section, and only an admin can change it.

![The Issues section of the GitHub page: one account in each status, with Review on GitHub and Manage](github/issues.png)

| Status               | What it means                                                                                    |
| -------------------- | ------------------------------------------------------------------------------------------------ |
| Waiting for approval | No owner approved the permission. Switchbak reads no issues of the account                       |
| Connected            | Switchbak can read the issues of the repositories that the App reaches, except what you left out |
| Stopped              | An admin stopped it. It stays stopped after an approval, an uninstall and a new install          |
| App suspended        | An owner suspended the App on GitHub                                                             |
| App not installed    | The App was uninstalled. Press Reconnect in the Organizations table to install it again          |

To approve the permission, press Review on GitHub in the row. It opens the page of the App in the settings of the account, where GitHub shows the request to an owner. If the page shows no request, there is nothing to approve yet.

### Leave out repositories

1. In the row of the account under Issues, select Manage, then Leave out repositories
2. Check the repositories and the issue types that Switchbak must not read, and select Save

You can do this before an owner approves the permission. An issue type shows in the list after Switchbak stores an issue of it, so the list can be empty. What Switchbak stored stays until you purge it.

### Stop and start

Select Manage, then Stop reading issues. The App stays installed and Receipts continue. The stored issues stay until you purge them. To end the stop, select Manage, then Start reading issues.

### Purge stored issues

A purge erases the stored issues of an account or a repository, and their links to Sessions and pull requests. You can't undo it, and GitHub doesn't change.

1. Stop the account, or leave out the repository. Switchbak doesn't purge what it still reads
2. Select Manage, then Purge stored issues
3. For a connected account, choose the repository. Then select Purge

Receipts stay, and so do the issue keys that your Sessions name. The [security log](../workspace-policies.md#what-the-security-log-records) has a row when Switchbak starts or stops reading an account, and for each change of what you left out and each purge.
