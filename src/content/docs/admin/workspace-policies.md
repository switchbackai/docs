---
title: Workspace policies
description: Find each policy of your workspace in Settings, choose who reads sessions, let your GitHub organization join, set the name and icon, and turn CLI updates or client health reports off.
sidebar:
  label: "Workspace Policies"
  order: 2
---

An admin sets the policies of a workspace in Settings. Each change applies at once, and the [security log](#what-the-security-log-records) records it.

## Open Settings

Settings opens from two menus. Both have the item Workspace settings:

- The workspace switcher, at the top of the sidebar: press the name of your workspace
- Your avatar menu, at the bottom of the sidebar

Only an Admin and an Auditor see Workspace settings. An Auditor sees only the Security log tab. A Contributor doesn't see Settings.

| Policy                 | Tab of Settings | Card                   |
| ---------------------- | --------------- | ---------------------- |
| The name and the icon  | Org             | Workspace              |
| Who reads sessions     | Org             | Workspace policy       |
| Automatic CLI updates  | Org             | Workspace policy       |
| Client health reports  | Org             | Workspace policy       |
| Auto-join              | Invites         | Auto-join              |
| Approved email domains | Invites         | Approved email domains |

A Personal workspace has no Members or Invites tab. It has one member, you. Its Workspace policy card has no switch for who reads sessions.

![The Org tab of Settings: the Workspace card with Display Name, Workspace URL and the icon, then the Workspace policy card with the switches for who reads sessions, CLI updates and client health reports](workspace-policies/org.png)

## Name and icon

The Workspace card of the Org tab holds the name, the address and the icon of the workspace.

1. Type the new name in Display Name, from 1 to 64 characters, and press Save changes
2. To set an icon, press Upload under Icon, and choose a PNG or a JPG of 1 MB or less
3. To remove the icon, press the × on the corner of the icon

The workspace switcher and the sidebar show the icon. With no icon, they show the first letter of the name. Workspace URL is the address of the workspace. Copy it to send to a teammate.

## Choose who reads sessions

The Workspace policy card of the Org tab has the switch "Let teammates read Sessions". It's on by default. A change applies to the sessions that exist and to new sessions, so the card asks you to confirm it. Press Turn on or Turn off, or Cancel.

- On: a teammate opens the full transcript of each session that a Receipt on a pull request cites. They see only the details of other sessions
- Off: a teammate sees no session of another member unless its author shares it. A Receipt shows only the session details, and the GitHub check leaves out the Intent

What each role then reads:

| Role        | Switch on                                                                    | Switch off                                            |
| ----------- | ---------------------------------------------------------------------------- | ----------------------------------------------------- |
| Contributor | Their own sessions, and each cited session, in full. The details of the rest | Their own sessions, and the sessions shared with them |
| Admin       | As a Contributor, plus break-glass                                           | As a Contributor, plus break-glass                    |
| Auditor     | Every session in full                                                        | Every session in full                                 |

Break-glass lets an Admin read one hidden session with a reason. [Who reads a session](../security/security-and-privacy.md#who-reads-a-session) has the full rules, with shares and private sessions.

## Let your GitHub organization join

The Invites tab of a Team workspace holds Auto-join and Approved email domains. [Invite teammates](invite-teammates.md#invite-a-member) has the invite links.

- Auto-join: turn on "Let GitHub org members join". A member of the GitHub organization that you [connected](integrations/github.md) then joins as a Contributor with no invite link, until they leave the organization. It's off by default. Turn it off and no new person joins this way. The members who joined stay
- Approved email domains: type a domain, such as `acme.com`, in Domain and press Add. Press the × next to a domain to remove it. A link set to Approved domains only admits a person with a verified email at one of these domains. The app makes no new link of that kind, but a link made before keeps it. You can't approve a public mail provider, such as `gmail.com`

## Turn automatic CLI updates off

Each Mac updates the CLI by itself. The Workspace policy card of the Org tab has the switch "Update the CLI automatically". It's on by default.

- On: each Mac looks for a new version every 12 hours and installs it with Homebrew
- Off: no Mac updates itself. Each person runs `switchbak update`, or you install the new version with your own tools, for example MDM

The [Members tab](invite-teammates.md#see-your-members) shows the client version of each member, and marks an old version with UPDATE. A Mac with version 0.1.54 or older can't update itself, so its owner [upgrades once by hand](../guides/cli/manage.md#if-you-have-version-0154-or-older).

## Turn client health reports off

Each Mac tells Switchbak when it can't upload, and which Switchbak commands a person runs. The Workspace policy card of the Org tab has the switch "Report client health and commands to Switchbak". It's on by default.

- On: each Mac reports if its services run, the time of its last upload and an error code. It also reports the name of each `switchbak` command, how it ended and how long it took. A report holds no argument, path or session data. [The client health report](../security/security-and-privacy.md#the-client-health-report) and [the command records](../security/security-and-privacy.md#the-command-records) name each field
- Off: Switchbak deletes the reports and the command records of the workspace and keeps no new one. Each Mac stops within one hour

The Health tab of Settings shows the health of the workspace from these reports.

## What the security log records

Each change on this page writes a row to the security log, under the category Config:

| Change                                         | Action in the security log                  |
| ---------------------------------------------- | ------------------------------------------- |
| Display Name                                   | Workspace renamed                           |
| Upload or remove the icon                      | Icon changed, Icon removed                  |
| Let teammates read Sessions                    | Read policy change                          |
| Update the CLI automatically                   | Read policy change                          |
| Report client health and commands to Switchbak | Read policy change                          |
| Let GitHub org members join                    | Auto-join change                            |
| Add or remove an approved email domain         | Email domain approved, Email domain removed |

A change of a [GitLab group](integrations/gitlab.md) or a [Jira site](integrations/jira-cloud.md) writes a row under the category Integrations.

The Detail column names the setting and its new value, such as `Automatic CLI updates: off`. [The security log](../security/security-and-privacy.md#the-security-log) has the other categories and the filters.

![The Security log tab of Settings: rows with Time, Person, Category, Action and Detail, with Filters and Download CSV](workspace-policies/security-log.png)
