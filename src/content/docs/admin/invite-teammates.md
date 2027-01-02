---
title: Members of your organization
description: Invite teammates with a link, see the members of your organization, change a role, and remove a member.
sidebar:
  label: "Invite Teammates"
  order: 1
---

An admin of your organization invites teammates, changes their roles and can remove a member. The person who made the organization is its first admin. To make one, choose Team at your [first login](../guides/profile.md#your-workspace), or at [app.switchbak.dev/signup](https://app.switchbak.dev/signup). A Personal workspace has one member, you, and has no Members or Invites tab.

To open Settings, sign in at [app.switchbak.dev](https://app.switchbak.dev). Press the name of your workspace at the top of the sidebar, or your avatar at the bottom, and choose Workspace settings. [Workspace policies](workspace-policies.md#open-settings) has more.

## Invite a member

The Invites tab of Settings makes invite links. A person who opens a link joins as a Contributor, until the link expires, runs out of uses or you revoke it.

1. Open the Invites tab
2. Under Invite links, choose the days in Expires after, from 1 to 90, and the uses in Max uses, from 1 to 250
3. Press Create link, and copy the link. The page shows it once, so send it to your teammates now
4. To end a link, press Revoke next to it, and confirm. The members who joined with it stay

Active links lists each link that still admits a person, with its days left and its uses. Inactive links lists the links that expired, ran out of uses or that you revoked. The security log records each link that you make or revoke, and each join by a link.

![The Invites tab of Settings: Expires after, Max uses and Create link, two active links with their days left and uses, the inactive links, Auto-join, and the approved email domains](invite-teammates/invites.png)

The same tab holds Auto-join, which lets the members of your GitHub organization join with no link, and Approved email domains. [Let your GitHub organization join](workspace-policies.md#let-your-github-organization-join) has the steps.

## See your members

The Members tab of Settings lists each member of the organization:

- Member: the GitHub login of the member, or their email
- Role: Contributor, Admin or Auditor. No seat when the member has no seat of the workspace
- Client: the version of the CLI on the member's Mac, or None. UPDATE marks an old version. UPDATE FAILED marks an update that failed: press it to see why, and how to correct it

![The Members tab of Settings: each member with a role, the version of their client, and Remove](invite-teammates/members.png)

To change a role, choose Contributor, Admin or Auditor next to a member. The organization keeps at least one admin. When an admin gets another role, the invite links that they made stop working.

- Contributor: records sessions and reads the work of the workspace, as the read policy allows
- Admin: also manages members, invites, integrations and policies, marks sessions private, erases sessions and reads a hidden session with a reason
- Auditor: reads every session in full and the security log, and manages nothing

[Choose who reads sessions](workspace-policies.md#choose-who-reads-sessions) sets the read policy. [Who reads a session](../security/security-and-privacy.md#who-reads-a-session) has the rules.

## Remove a member

1. On the Members tab, press Remove next to the member
2. Press Remove again to confirm

The member loses access to the workspace at once, and each CLI of theirs is signed out. The invite links that they made stop working.

A removal is final. Neither an invite link nor GitHub access adds a removed member again: the login page of that person says "An admin removed you from <organization>".

If you removed a member by mistake, [contact support](../resources/support.md).
