---
title: Glossary
description: Each term that these docs use, and the page that explains it.
sidebar:
  order: 1
---

- **Security log**: the record of each privileged read of a session and each change that an admin or GitHub makes to an organization: break-glass reads, Auditor reads, private marks, erases, roles, members, invites, settings and the GitHub connection. Nobody can change or remove a row. See [The security log](../security/security-and-privacy.md#the-security-log).
- **Admin**: a member role. An admin connects GitHub, makes invite links, changes roles, removes members, marks sessions private and erases sessions. The person who made the organization is its first admin. See [Invite Teammates](../admin/invite-teammates.md).
- **Agent**: a coding agent whose sessions Switchbak sends, for example Claude Code or Codex. See [Supported agents](../guides/cli/set-up.md#supported-agents).
- **Audit**: the check of one session by the Audit Service. It gives a Verdict and Findings. See [Audits in your terminal](../guides/cli/audits.md).
- **Audit Service**: the service that reads each uploaded session and answers with a Verdict and Findings. See [The Audit Service](../security/security-and-privacy.md#the-audit-service).
- **Attributed**: a session that a Receipt on a pull request pins. See [Who reads a session](../security/security-and-privacy.md#who-reads-a-session).
- **Auditor**: a member role that reads every session in full and the security log, and manages nothing. See [Who reads a session](../security/security-and-privacy.md#who-reads-a-session).
- **Blast radius**: low, medium or high, how far the change reaches, from rules on the changed paths of a pull request, with the reason. See [Receipt on a GitHub PR](../guides/changesets/receipts.md#receipt-on-a-github-pr).
- **Break-glass**: an admin reads a session that the read policy hides, with a reason that the security log records. See [Who reads a session](../security/security-and-privacy.md#who-reads-a-session).
- **Change composition**: what a change is made of: the share of its changed lines that are Source, Tests, Config and Docs, and the count of its Generated files. See [Change composition](../guides/changesets/receipts.md#change-composition).
- **Changeset**: a pull request in a repository that your workspace connected, with or without a Receipt. See [Changesets](../guides/changesets/index.md).
- **Contributor**: the member role of a new member. A Contributor reads sessions as the read policy allows. See [Who reads a session](../security/security-and-privacy.md#who-reads-a-session).
- **Critical**: the severity of a finding that fails the Audit. Fix it before the change merges. See [Severities](../guides/changesets/audit.md#severities).
- **Decisions**: the choices made during the work, each with the option that lost, who picked it, and the turn that states it. See [History](../guides/changesets/receipts.md#history).
- **Erase**: a workspace Admin removes one session and each Receipt that quotes it from the warehouse. See [Erase a session](../guides/cli/manage.md#erase-a-session).
- **False claims**: the claims that a session made and that its own tool results do not back. They are findings of the Verification honesty category. See [Categories](../guides/changesets/audit.md#categories).
- **Findings**: what the Audit of a session found, each with a severity and a category. See [Audit](../guides/changesets/audit.md).
- **GitHub App**: the Switchbak App on a GitHub account or organization. It writes the Receipt on each pull request. See [GitHub](../admin/integrations/github.md).
- **Ignore**: `switchbak ignore <path>` keeps a session on your Mac, so the client never sends it. See [Keep a session off the server](../security/security-and-privacy.md#keep-a-session-off-the-server).
- **Info**: a result of the Audit that needs no action and doesn't change the result. See [Severities](../guides/changesets/audit.md#severities).
- **Intent**: the purpose of the change, in the words of the session, with the turn that states it. GitHub shows it on private repositories only. See [Intent](../guides/changesets/receipts.md#intent).
- **Major**: the severity of a finding that asks for review. Look at it before the change merges. See [Severities](../guides/changesets/audit.md#severities).
- **Member**: a person of an organization, with one role: Contributor, Admin or Auditor. See [Invite Teammates](../admin/invite-teammates.md).
- **Merge risk**: low, medium or high, from the blast radius and the rollback cost of a change. See [Merge risk](../guides/changesets/receipts.md#merge-risk).
- **Metadata**: the title, repository, branch, changed files, models, time, cost and pull request of a session, with no transcript text. See [Who reads a session](../security/security-and-privacy.md#who-reads-a-session).
- **Minor**: the severity of a finding that changes no result. It needs no action. See [Severities](../guides/changesets/audit.md#severities).
- **Organization**: the people of a Team workspace and the GitHub organization that it connects. See [Profile](../guides/profile.md#your-workspace).
- **Private**: a session that an admin marked private. Only its author and the Auditors read it. See [Who reads a session](../security/security-and-privacy.md#who-reads-a-session).
- **Read policy**: the rules that decide how much of a session each member reads, and the setting "Let teammates read Sessions". See [Who reads a session](../security/security-and-privacy.md#who-reads-a-session).
- **Receipt**: the record of the sessions behind a pull request at one head commit: its intent, history, decisions, merge risk and change composition, and more sections as they pass their check. See [Receipts](../guides/changesets/receipts.md).
- **Rollback cost**: low, medium or high, how hard a change is to undo, from rules on the changed paths, with the reason. See [Merge risk](../guides/changesets/receipts.md#merge-risk).
- **Root**: a directory that holds your git checkouts. Setup selects the roots. See [Set up the CLI](../guides/cli/set-up.md#3-pick-your-agents-and-folders).
- **Scope**: how each changed path compares with what the session asked for: In the ask, Tests, Not in the ask, Missed or Unresolved. See [The diff](../guides/changesets/files.md#the-diff).
- **Session**: one continuous run of an agent, and the session file that the agent writes as it works. See [What a session file holds](../security/security-and-privacy.md#what-a-session-file-holds).
- **Shadow**: the tag of a finding from a check that's still on trial. It never changes the result. On the Verdict, it means that we haven't measured yet how accurate the Verdict is. See [How severity sets the result](../guides/changesets/audit.md#how-severity-sets-the-result).
- **Verdict**: the result of an Audit: pass, review or fail, set by the severity of its findings. See [How severity sets the result](../guides/changesets/audit.md#how-severity-sets-the-result).
- **Warehouse**: the server that holds the sessions of your organization. See [The warehouse](../security/security-and-privacy.md#the-warehouse).
- **Workspace**: Personal (you alone) or Team (you and your team). You choose the type at your first login and cannot change it. See [Your workspace](../guides/profile.md#your-workspace).
