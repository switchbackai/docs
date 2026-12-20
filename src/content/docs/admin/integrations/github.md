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
3. Press + Connect organization. The Connect GitHub step lists your own account or your organizations
4. Press Install next to your own account for a Personal workspace, or next to your organization for a Team workspace. If the organization is not in the list, type its name in Organization on GitHub
5. On GitHub, select which repositories the GitHub App may read, and press Install & Authorize

GitHub sends your browser back to Switchbak, and the step says "GitHub is connected". Connect then prints `✓ GitHub connected`.

![The Integrations tab of Settings: GitHub under Source code, connected to one organization, and GitLab, Bitbucket Cloud, Jira Cloud and Linear marked Coming soon](github/integrations.png)

When your organization is already connected, connect prints the connected accounts and opens the same page. To add another organization to a Team workspace, press + Connect organization on the GitHub page, then Install next to it.

A member sees "An Admin connects GitHub for this workspace." on the page. Ask an admin to run `switchbak connect`.

The wrong type of account connects nothing:

- A Personal workspace and an organization: the page says "That is a GitHub organization". Make a Team workspace for the organization at [app.switchbak.dev/signup](https://app.switchbak.dev/signup). Run `switchbak login` again, choose the Team workspace, and connect the organization there
- A Team workspace and your own account: the page says "That is a personal GitHub account". Install the App on your organization instead

The install stays on GitHub, and Switchbak offers it again to the workspace that can take it.

A member of a GitHub organization who is not an owner sees "Waiting for an owner to approve". GitHub sent the install to an owner. Ask an owner to approve it, and then run `switchbak connect` again.

## Connect from the web app

An admin can also connect GitHub on [app.switchbak.dev](https://app.switchbak.dev) without the CLI. Open Signals. Under Set up your workspace, the Connect GitHub step names what the App can do on GitHub and lists your accounts. Press Install next to one, as in the steps above. You can also open it from the GitHub page of Settings, with + Connect organization.

![The Connect GitHub step on Signals: the permissions of the App, the organizations with Install, and the Organization on GitHub field](github/step.png)

## The GitHub page

Open Settings, then Integrations, then GitHub. [Workspace policies](../workspace-policies.md#open-settings) says how to open Settings. The Organizations table lists each GitHub account of the workspace:

- Organization: the account, and how many repositories the App reads
- Receipts on: the repositories whose pull requests get a Receipt, or All repositories
- Status: CONNECTED, or DISCONNECTED when the App was uninstalled or an owner suspended it on GitHub

![The GitHub page of Settings: two organizations, each CONNECTED, with Manage repositories and Disconnect, and Refresh and + Connect organization at the top](github/github.png)

An admin sees the buttons:

- Manage repositories opens the settings of the App on GitHub. Select a repository there, and press Refresh on the GitHub page to see it. The Receipt comment appears on the next push to a pull request in that repository that has a session
- Disconnect uninstalls the App from the organization on GitHub, after you confirm. Receipts stop on its repositories. Sessions still upload. The row stays, as DISCONNECTED
- Reconnect, on a DISCONNECTED row, installs the App again. For an App that an owner suspended, it opens GitHub, where an owner unsuspends it

The [security log](../workspace-policies.md#what-the-security-log-records) records each connect and each disconnect, also when an owner uninstalls the App on GitHub.

When the GitHub account is already connected to the Switchbak organization of your team, connect offers to join that organization.
