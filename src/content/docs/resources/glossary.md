---
title: Glossary
description: Each term that these docs use, and the page that explains it.
sidebar:
  order: 1
---

- **Security log**: the record of each privileged read of a session and each change that an admin or GitHub makes to an organization: break-glass reads, Auditor reads, private marks, erases, roles, members, invites, settings and the GitHub connection. Nobody can change or remove a row. See [Who reads a session](../security/security-and-privacy.md#who-reads-a-session).
- **Admin**: a member role. An admin connects GitHub, makes invite links, changes roles, removes members, marks sessions private and erases sessions. The person who made the organization is its first admin. See [Invite Teammates](../admin/invite-teammates.md).
- **Agent**: a coding agent whose sessions Switchbak sends, for example Claude Code or Codex. See [Supported agents](../guides/cli/set-up.md#supported-agents).
- **Audit**: the check of one session by the Audit Service. It gives a Verdict and Findings. See [Audits in your terminal](../guides/cli/audits.md).
- **Audit Service**: the service that reads each uploaded session and answers with a Verdict and Findings. See [The Audit Service](../security/security-and-privacy.md#the-audit-service).
- **Attributed**: a session that a Receipt on a pull request pins. See [Who reads a session](../security/security-and-privacy.md#who-reads-a-session).
- **Auditor**: a member role that reads every session in full and the security log, and manages nothing. See [Who reads a session](../security/security-and-privacy.md#who-reads-a-session).
- **Blast radius**: low, medium or high, how far the change reaches, from rules on the changed paths of a pull request, with the reason. See [Receipt on a GitHub PR](../guides/receipts.md#receipt-on-a-github-pr).
- **Break-glass**: an admin reads a session that the read policy hides, with a reason that the security log records. See [Who reads a session](../security/security-and-privacy.md#who-reads-a-session).
- **Check run**: the `🧾 Receipt` check on a pull request. Today it shows the intent and the blast radius, and more sections as they pass their check. See [The check run](../guides/receipts.md#the-check-run).
- **Contributor**: the member role of a new member. A Contributor reads sessions as the read policy allows. See [Who reads a session](../security/security-and-privacy.md#who-reads-a-session).
- **Decision record**: the decisions of the session, each with the option that it rejected, and the turn that states it. It's hidden until it passes its check. See [Sections that come next](../guides/receipts.md#sections-that-come-next).
- **Erase**: a workspace Admin removes one session and each Receipt that quotes it from the warehouse. See [Erase a session](../guides/cli/manage.md#erase-a-session).
- **False claims**: the claims that a session made and that its own tool results do not back. It's hidden until it passes its check. See [Sections that come next](../guides/receipts.md#sections-that-come-next).
- **Findings**: what the Audit of a session found, one line for each. See [Audits in your terminal](../guides/cli/audits.md).
- **GitHub App**: the Switchbak App on a GitHub account or organization. It writes the Receipt on each pull request. See [GitHub](../admin/integrations/github.md).
- **Ignore**: `switchbak ignore <path>` keeps a session on your Mac, so the client never sends it. See [Keep a session off the server](../security/security-and-privacy.md#keep-a-session-off-the-server).
- **Intent**: the purpose of the change, in the words of the session, with the turn that states it. GitHub shows it on private repositories only. See [Intent](../guides/receipts.md#intent).
- **Member**: a person of an organization, with one role: Contributor, Admin or Auditor. See [Invite Teammates](../admin/invite-teammates.md).
- **Merge risk**: low, medium or high, from the blast radius and the rollback cost of a change. See [Merge risk](../guides/receipts.md#merge-risk).
- **Metadata**: the title, repository, branch, changed files, models, time, cost and pull request of a session, with no transcript text. See [Who reads a session](../security/security-and-privacy.md#who-reads-a-session).
- **Organization**: the people of a Team workspace and the GitHub organization that it connects. See [Accounts and workspaces](../guides/accounts-and-workspaces.md#your-workspace).
- **Private**: a session that an admin marked private. Only its author and the Auditors read it. See [Who reads a session](../security/security-and-privacy.md#who-reads-a-session).
- **Read policy**: the rules that decide how much of a session each member reads, and the setting "Teammates read Sessions". See [Who reads a session](../security/security-and-privacy.md#who-reads-a-session).
- **Receipt**: the record of the sessions behind a pull request at one head commit: today its intent, merge risk and provenance, and more sections as they pass their check. See [Receipts](../guides/receipts.md).
- **Rollback cost**: low, medium or high, how hard a change is to undo, from rules on the changed paths, with the reason. See [Merge risk](../guides/receipts.md#merge-risk).
- **Root**: a directory that holds your git checkouts. Setup selects the roots. See [Set up the CLI](../guides/cli/set-up.md#3-pick-your-agents-and-folders).
- **Scope**: the changed paths of a pull request that the session does not explain. It's hidden until it passes its check. See [Scope marks](../guides/receipts.md#scope-marks).
- **Session**: one continuous run of an agent, and the session file that the agent writes as it works. See [What a session file holds](../security/security-and-privacy.md#what-a-session-file-holds).
- **Verdict**: the result of an Audit. See [Audits in your terminal](../guides/cli/audits.md).
- **Warehouse**: the server that holds the sessions of your organization. See [The warehouse](../security/security-and-privacy.md#the-warehouse).
- **Workspace**: Personal (you alone) or Team (you and your team). You choose the type at your first login and cannot change it. See [Your workspace](../guides/accounts-and-workspaces.md#your-workspace).
