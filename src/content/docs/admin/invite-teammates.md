---
title: Members of your organization
description: See the members of your organization, change a role, remove a member, invite a member, and choose who reads sessions.
sidebar:
  label: "Invite Teammates"
  order: 1
---

An admin of your organization sees its members, changes their roles and can remove a member. The person who made the organization is its first admin. To make one, choose Team at your [first login](../guides/accounts-and-workspaces.md#your-workspace), or at [app.switchbak.dev/signup](https://app.switchbak.dev/signup). A Personal workspace has one member, you, and makes no invite links.

1. Sign in at [app.switchbak.dev](https://app.switchbak.dev)
2. Open the menu of your avatar, choose Settings, and open the Members tab. The tab shows the role and the client of each member
3. To change a role, choose Contributor, Admin or Auditor next to a member. The organization keeps at least one admin
4. Press Remove next to a member, and confirm. Remove signs the member out at once

![The Members tab of Settings: each member with a role, the client they installed, and Remove](invite-teammates/members.png)

A Contributor reads sessions as the read policy allows. An Admin also manages the organization, marks sessions private, erases sessions and reads a hidden session with a reason. An Auditor reads every session in full and the security log, and manages nothing. [Who reads a session](../security/security-and-privacy.md#who-reads-a-session) has the rules.

## Choose who reads sessions

The Org tab of Settings has the switch "Teammates read Sessions". Only an admin sees it and changes it. It is on by default.

- On: a member reads in full each session that a Receipt on a pull request pins, and reads the other sessions as metadata
- Off: only the author of a session and the Auditors read it. The GitHub check and comment leave out the Intent quote

A change applies to the sessions that exist and to new sessions, so the switch asks you to confirm each change. [Who reads a session](../security/security-and-privacy.md#who-reads-a-session) has the full rules.

GitHub access does not add a removed member again. The login page of that person says "An admin removed you from <organization>".

## Invite a member

The Invites tab of Settings makes invite links. A person who opens a link joins as a Contributor, until the link expires, runs out of uses or you revoke it.

- Invite links: set the days and the uses, and press Create link. Press Revoke to end a link
- Auto-join: a member of the GitHub organization that installed Switchbak joins with no link
- Auto-approve an email domain: a link set to Approved domains only admits only a verified email of that domain

![The Invites tab of Settings: Create link with its options, the invite links, Let GitHub org members join, and the approved email domains](invite-teammates/invites.png)
