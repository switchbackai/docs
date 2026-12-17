---
title: Receipt
description: Read the intent, the merge risk and the sessions that a Receipt records for a change, and see which sections come next.
sidebar:
  label: "Receipts"
  order: 1
---

A Receipt is the record of the sessions behind a change at one head commit. Each Receipt covers one Changeset and pulls together every Session that produced it. A stored Receipt never changes. When the head or the sessions of a pull request change, it gets a new Receipt.

## How a Receipt is created

Here's how a Receipt is produced:

1. The client on your laptop sends session streams to Switchbak.
2. Each stream goes to the Audit Service. It returns a Verdict (pass / review / fail) and Findings (fix, ask, undecided, claim). This step is per Session, not per PR.
3. Switchbak links and attributes a Changeset to the Sessions that produced it; several sessions can feed one Changeset.
4. The Receipt is built from the attributed sessions and their Audits, stored, then shown in the Switchbak app and on GitHub.

The Audit's output, except the [intent](#intent), stays hidden until it passes our checks. See [Sections that come next](#sections-that-come-next).

## Receipt on a GitHub PR

On each push to a pull request in a connected repository, the Switchbak App
writes a Receipt in one comment, which it edits on each push. The comment looks
like this:

> ## Change Assessment
>
> ### Intent
>
>> “Add a retry helper for transient payment API failures”
>>
>> <sub>author · turn 1</sub>
>
> ### Change Risk
>
> | Merge risk    | **Medium** | Why                        |
> | :------------ | :--------- | :------------------------- |
> | Blast radius  | **High**   | `billing/payments`         |
> | Rollback cost | **Low**    | A revert undoes every path |
>
> **Open in Switchbak**
>
> <sub>Head 279268a · 1 Claude Code session · Recompute</sub>

### Intent

Intent is the purpose of the change, in the words of the session, with the turn
that states it. The turn links to its place in the session transcript, which
only a person who can read that session opens. The intent quotes a person, so
GitHub shows it only on a private repository. The comment leaves it out when:

- The repository is public.
- GitHub doesn't tell Switchbak if the repository is private.
- "Teammates read Sessions" is off.

### Merge risk

Merge risk is low, medium or high. It combines the blast radius, how far the
change reaches, and the rollback cost, how hard the change is to undo. Both
come from rules on the changed paths, and each has its reason. A level that the
rules can't set shows "Not assessed", and the merge risk does too.

The rollback cost is low when a revert undoes every path. It's higher when the
change touches something that a revert doesn't undo, for example a migration.

The blast radius has these levels:

| Level  | What the change touches                                         |
| ------ | --------------------------------------------------------------- |
| High   | Migrations, auth, billing and payments, or secrets              |
| Medium | Infrastructure, CI configuration, or agent instructions         |
| Low    | Anything else, including tests and docs in one of those folders |

Agent instructions are files such as `AGENTS.md` and `CLAUDE.md`. The size of
the change doesn't set the level. When GitHub cuts the list of changed files,
the level is at least medium.

The last line names the head commit that the Receipt describes and counts the
sessions behind it, by agent. The "Open in Switchbak" button opens the Receipt
in the app.

### Recompute a Receipt

"Recompute", at the end of the last line of the comment, opens the pull request
in the app and asks you to confirm.
Then Switchbak reads the pull request again, builds its Receipt again and
updates the comment. It doesn't run a new Audit. Any member of your workspace
can do this, and the Receipt tab of each pull request in the app has a
"Recompute receipt" button.

## The Receipt page

"Open in Switchbak" opens the Receipt on
`app.switchbak.dev`. Only a member of your organization can open it. If you
aren't signed in, you sign in first and then see the Receipt. A person who
isn't a member sees no Receipt.

The link opens the page of the pull request, on its Receipt tab. The tab shows
the latest Receipt, also when you open the link of an older Receipt. It has the
intent, the merge risk and the composition of the change. When people asked for
more after the intent, it has that history too. The Audit tab and the Files tab
are beside it. The GitHub button opens the pull request.

![The Receipt tab on app.switchbak.dev: pull request #7 of acme/api, its intent, its merge risk, and the Audit and Files tabs](../start-here/get-started/receipt.png)

## Sections that come next

The Audit reads each session and finds more than the intent: the claims that
don't hold, the decisions behind the change, and the changed paths the session
doesn't explain. We check each of these against
labelled sessions before you see it. Each section climbs these steps:

| Step         | What you see                                                                              |
| ------------ | ----------------------------------------------------------------------------------------- |
| Hidden       | Nothing. Each section below is at this step.                                              |
| Experimental | The section in the app, with no label. GitHub doesn't show it yet.                        |
| Fact         | The section in the app and on GitHub, with no label.                                      |
| Counted      | Its counts too, on your workspace's health, its repositories and areas, and your profile. |

These are the sections, and where each one shows when it passes:

- Verdict: pass, review or fail, on the Receipt page. The comment shows it
  below "Change Assessment" as PASS, WARN or FAIL.
- Audit Findings: a table in the comment with one row for each category. Each
  row has a verdict and counts the findings by severity. A critical finding is
  FAIL, and a major finding is WARN. A minor finding changes no verdict. A
  category shows "Not assessed" when a session has no finished Audit. The table
  shows on public repositories too, because it doesn't say what was found.
- False claims: the claims that the session made and that its own tool results
  don't back. Say the session says a check passed, and the run failed or didn't
  run. They show on the Receipt page, and the comment counts them in
  "Verification honesty".
- Decision record: the decisions, each with the option that the session
  rejected, then the constraints, the human redirects and the open questions.
  Each item cites its turn. They show on the Receipt page.
- Scope: the changed paths that the session doesn't explain. They show on the
  Receipt page.
- Blast radius raised by the Audit: the Audit can raise the level from what the
  session says. It doesn't lower it.

### Experimental sections

An experimental section is in the app only. Read it as a lead to look into,
not a verdict on the work. When a section passes its check, the label goes
away and the section shows on GitHub too.

Counts built from the Audit stay hidden until they reach Counted: the
failed-Audit and false-claim counts on your workspace's health, its
repositories and areas, and your profile; the claims that didn't hold; what
you had to redirect; and the quality of your agents compared. A count repeats
each error and can name a person, so it never carries the Experimental label.
