---
title: Profile
description: Pick a Personal or Team workspace, join your team, switch workspaces, link GitHub and Google, manage your devices, and read the Analytics of your own work.
sidebar:
  order: 2
---

<!-- Sources: services/app/src/profile/, services/app/src/devices/, services/app/src/session/WorkspacePicker.tsx, services/sep/docs/WEB-API.md (me/work). -->

Your Profile is the page about you: the accounts you sign in with, the Macs you use, and the numbers of your own work. To open it at [app.switchbak.dev](https://app.switchbak.dev), select your avatar at the bottom of the sidebar and choose **Profile**. It has two tabs, Account and Analytics.

Only you see your Profile. Admins of your workspace don't see it, and it shows no number of another person or of the whole workspace.

## Your workspace

The first time you log in, whether from `switchbak login` or at [app.switchbak.dev](https://app.switchbak.dev), you create a workspace. The page says "Create your workspace":

1. Check that the page shows the code from your terminal, if you started from `switchbak login`.
2. Pick a type:
   - **Personal**: just you. Pull requests in your own GitHub repositories get a Receipt.
   - **Team**: you and your teammates. Pull requests in your GitHub organization's repositories get a Receipt. You're the admin, and you [invite your teammates](../admin/invite-teammates.md).
3. Keep the suggested name or change it. For a team, use your team's name.
4. Press **Create workspace**.

You can't change a workspace's type later. To add another workspace, create it at [app.switchbak.dev/signup](https://app.switchbak.dev/signup).

## Join your team

If your team already connected its GitHub organization and you're a member of that organization, logging in with GitHub asks "Join <team> as @login" before you approve. Your team's admins can see each person who joins. Outside collaborators on the GitHub organization can't join this way. To make your own workspace instead, press **Create a new workspace instead**.

Logging in with Google doesn't join you through GitHub. To join that way, log in with GitHub, or [link GitHub](#link-github-and-google) to your account first. An invite link from an admin works with either.

## More than one workspace

You can belong to several workspaces, such as your personal one and your team's.

- **On the web**: signing in opens the workspace you used last. "Choose a workspace" lists the others, each with its type and your role. To switch, select the workspace name at the top of the sidebar. Its menu lists your workspaces under **Workspaces**, with a check next to the one you're in. Choose another to open its Signals. If you're an admin, the same menu has **Workspace settings**.
- **On your Mac**: the `switchbak login` page lists your workspaces and asks you to "Choose the organization to log in to". This Mac sends sessions to the one you pick. Run `switchbak login` again to change it.
- **Which one this Mac uses**: run `switchbak whoami`. `switchbak status` prints the same on its `account` and `workspace` lines:

  ```text
  account   github octo · google octo@example.com
  workspace Acme (Team)
  ```

Your Profile follows you, not the workspace. The Account tab is the same in each of your workspaces. The Analytics tab counts your work in the workspace you're in.

## Account

The Account tab has two parts: Accounts and Devices.

![The Account tab of the Profile: the linked GitHub account and the Add an account box on the left, and two devices on the right, one of them marked UPDATE](profile/account.png)

### Accounts

Accounts lists the GitHub and Google accounts you can sign in with, each with its login or email.

### Sign in with Google

Your Google account needs an email address that Google has verified. If it doesn't have one, login stops with:

```text
the login was refused: Google has not verified the email of <email>. Verify it with Google, then run switchbak login again.
```

If your email already belongs to an account that signs in with GitHub, the page says "An account with this email signs in with GitHub". Choose **Continue with GitHub** instead. Signing in on the web that way also links your Google account.

### Link GitHub and Google

You can sign in to the same account with both GitHub and Google:

1. Sign in at [app.switchbak.dev](https://app.switchbak.dev).
2. Select your avatar at the bottom of the sidebar and choose **Profile**. The Account tab opens.
3. In the **Add an account** box under Accounts, press **Link a GitHub account** or **Link a Google account**, and sign in.

You're back on the Account tab, and the new account shows under Accounts. Once you've linked both, the Add an account box is gone.

A few limits:

- Each person links one GitHub account and one Google account.
- You can't remove a link once it's made.
- Switchbak never merges two accounts. If a GitHub or Google account already belongs to a different Switchbak account, the link is refused with "This Google account belongs to another Switchbak account". Sign in with that account instead, or ask an admin.

### Devices

Devices lists each Mac where you ran `switchbak login`. You see only your own devices. Each row shows:

- The name of the device: the computer name of the Mac when it logged in. A Mac that sent no name shows as "Unnamed device".
- The version of Switchbak on it, such as `v0.1.34`. **UPDATE** means a newer version is rolling out to it.
- **Last seen**: the last time the device renewed its login with the server. "Never" means it hasn't yet.
- **UPDATE FAILED**, when its last automatic update failed. Under the row, the page says why, when, and what to do next, often with a command to copy. [Update](./cli/manage.md#update) explains how Switchbak updates itself.

When you haven't logged in from any Mac yet, the list says "No devices". Run `switchbak login` on your Mac to add one.

The ⋯ button of a row has two actions:

- **Rename**: type a new name, up to 64 characters, and press **Save**.
- **Revoke…**: signs that device out. Press **Revoke device** to confirm. The device uploads nothing until someone runs `switchbak login` on it again. Your other devices stay signed in.

To sign out the Mac you're on, you can also run `switchbak logout`. See [Log out](./cli/manage.md#log-out).

## Analytics

The Analytics tab shows what your own agent Sessions did. It's the personal side of [Signals](./signals.md), which counts the whole workspace.

![The Analytics tab of the Profile: Filters and Last 30 days on the tab row, the Summary tiles for Sessions, Commits, Merged PRs and Cost per merged PR, then the Sessions by agent and Cost by work type tables](profile/analytics.png)

### Date range and filters

The two buttons at the right of the tabs set what the tab shows. They work as on Signals, with two differences:

- The tab opens on the last 30 days.
- Filters has Project and Agent, and no Model.

Each tile shows a badge that compares the range with the period of the same length just before it. Hover the tile to see the earlier number. When your workspace's first Session falls inside that earlier period, the badge is muted and doesn't give a percentage.

### Summary

| Tile             | What it counts                                                                                                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sessions         | Your Sessions that started in the range. Hover it for the split: On a PR, the Sessions that a pull request names, and Not on a PR, the others.                                        |
| Commits          | The commits that your agents created with git in the range. A commit that an agent only pushed doesn't count.                                                                         |
| Merged PRs       | The pull requests that your Sessions worked on and that merged in the range. Hover it for how many of them have a Receipt.                                                            |
| Cost / merged PR | The average recorded cost of your Sessions behind each merged PR. Under it is the total and the count of merged PRs. When one Session fed several merged PRs, its cost splits evenly. |

Cost / merged PR is the same cost as Per merged PR on Signals, counted over your Sessions only. It uses the cost that the agent itself recorded for each whole Session, so only Sessions whose agent records one count. [Cost of merged work](./signals.md#cost-of-merged-work) has the details.

### Sessions by agent

Each agent you used, with its Sessions in the range and its share of all your Sessions. Hover an agent's name for the models it used.

### Cost by work type

The recorded cost of your Sessions, split by the kind of work, largest first. The kinds are those of [Kinds of work](./signals.md#kinds-of-work) on Signals: Questions, Bug fixes, Features, Refactors, Tests and Docs. A Session whose kind switchbak couldn't tell counts as Other. A kind with no cost isn't listed. The line under the table counts the Sessions that have no recorded cost.

### Tools and guardrails

What your agents called, and what that suggests for your settings.

- **Top skills**: the skills your agents loaded, by Sessions.
- **Top MCP servers**: the MCP servers your agents called, by calls.
- **Calls by tool**: your most-called tools across all agents, with each one's share of all your calls. The rest add up in Other.

Top skills and Top MCP servers show the top 5 of each agent. Press **View all** for the full list. An agent that records no tool calls shows a line such as "switchbak doesn't read Cursor's tool calls yet."

Guardrail suggestions come from your own Sessions. Switchbak changes no setting. There are three kinds:

- **Allow** a command: you approved it at least 5 times when your agent asked, and never rejected it. Only Claude Code records these approvals.
- **Ask before** a command: a risky command, such as `git push`, `rm -rf` or a deploy, ran with no prompt.
- **Plan around your rate limits**: at least half of your rate limits in the range fell in the same 4 hours of the day (UTC), or on one model.
