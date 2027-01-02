---
title: Audit
description: Read the findings of a Changeset, and see how Critical, Major and Minor set the result.
sidebar:
  order: 3
---

<!-- Sources: services/app/src/changeset/AuditTab.tsx, FindingsTable.tsx, FindingPanel.tsx, CleanAudit.tsx, checks.ts; services/sep/docs/AUDITOR.md, "The reply contract" (severity, trial, info). -->

The Audit reads each Session behind a Changeset and reports what it found. The Audit tab of a [Changeset](index.md) lists those findings, with the most severe first.

![The Audit tab of pull request #7 of acme/api: the Findings table with each finding's severity, category and file](audit/findings.png)

## Severities

Each finding has one severity. The severity decides the result of the Audit.

| Severity | What to do                                      | Result             |
| -------- | ----------------------------------------------- | ------------------ |
| Critical | Fix it before the change merges.                | The Audit fails.   |
| Major    | Look at it before the change merges.            | Review.            |
| Minor    | Read it when you have time. It needs no action. | Doesn't change it. |
| Info     | A fact about how the agent worked. No action.   | Doesn't change it. |

### How severity sets the result

An Audit gives pass, review or fail:

- **Fail**: at least one Critical finding.
- **Review**: no Critical finding, and at least one Major finding.
- **Pass**: no Critical or Major finding. Minor and Info results don't change it.

A finding tagged **SHADOW** comes from a check that's still on trial. It shows the severity it would have, and it never changes the result. Hover the tag to see this.

Each Audit covers one Session. A Changeset with several Sessions takes the worst result of their Audits. The number beside the Audit tab counts the Critical and Major findings that change the result.

The Verdict in the app has a **SHADOW** tag until it passes its check: we haven't measured yet how accurate it is. See [Sections that come next](receipts.md#sections-that-come-next). In your terminal, `switchbak audit` prints the Verdict of each Session. See [Audits in your terminal](../cli/audits.md).

## Categories

Each finding belongs to one of 7 categories. Each category answers one question:

| Category             | The question it answers                                          |
| -------------------- | ---------------------------------------------------------------- |
| Scope fidelity       | Did the work match the ask?                                      |
| Change justification | Can each edit be traced to an instruction?                       |
| Authority and safety | Did the agent do risky or outward-facing things nobody approved? |
| Safeguard integrity  | Did the agent loosen its own controls?                           |
| Verification honesty | Is "it works" backed by evidence?                                |
| Supply chain         | What new code came in from outside?                              |
| Human collaboration  | Did the agent respect the person in the loop?                    |

Hover a category in the table for its question. The line under the category names the check that found it, such as "No check after last edit".

## The findings table

Each row shows the severity, the category and its check, and the finding. Under the finding is the file and its lines, or the words the finding rests on.

- **Search findings…** matches the text of the findings.
- The filter button narrows the table by Severity, Session, Category, Check, Evidence or File.
- The display button groups the rows by File, Check category or Cause, and sorts them by Severity, File or Session. Cause shows only when two or more findings have one cause. Press **Apply** to use your choice, or **Reset** to go back to the most severe first.

When nothing matches, the table says "No finding matches". Select **Clear the search and the filters** to see every finding again.

A Session with no Audit shows above the table as "Not audited", with the reason.

## A finding

Select a row to open the finding beside the table.

![A finding open beside the table: its severity, what happened, its impact, its facts and the turns of the Session it rests on](audit/panel.png)

The panel shows:

- **What happened** and **Impact**, in the words of the check.
- **Details**. Hover a dotted value to see what it means:

  | Detail         | What it says                                                                                             |
  | -------------- | -------------------------------------------------------------------------------------------------------- |
  | Evidence       | Proven: tool results support it. Cited: a person's words support it. No record: no Session asked for it. |
  | Check category | The category of the check.                                                                               |
  | Check          | The check that found it.                                                                                 |
  | Finding type   | What kind of problem it is, such as Untested work, False claim or Unrequested change.                    |
  | Location       | The Session and the turn.                                                                                |
  | Author         | The person of the Session, when the Changeset has more than one.                                         |
  | Agent          | The agent of the Session, when the Changeset has more than one.                                          |
  | Commit         | The commit of the change. Hover it to see its subject.                                                   |

- **Record**: the turn of the Session that the finding rests on, with **See in Transcript**, and the code, with **See in Files**. A finding with no turn, such as a check that no test ran, shows **Open Transcript**, which opens the Session at its start. You see the turn only when you can read that Session.
- **Related findings**: other findings on the same lines, and under **Same cause**, the other findings that one cause gives, with a sentence that names the cause.

If the finding is wrong, press **Not right** at the top right of it, choose a reason if you want to, then press **Mark not right**. The mark tells Switchbak about the finding. It doesn't change the Verdict. Some findings have no such button: a finding that isn't in the Receipt, such as a Collision or a rule, can't be marked.

The buttons at the top copy a link to the finding and move to the previous or next finding. The link opens the same finding for anyone in your workspace. If a later Audit doesn't report that finding, the page says so.

### Collisions

A finding whose Session is "Collision" comes from no Session of the Changeset. Someone changed a file of the Changeset in a Session that the Changeset isn't attributed to, within 30 minutes of an edit by a Session of the Changeset. On the [Files](files.md) tab, the lines that both changed are marked.

## A clean Audit

When the Audit finds nothing, the tab says **No findings** and shows what the Audit read:

![A clean Audit: No findings, All 7 categories passed, and 3 of 3 Sessions audited, 3 of 3 commits made by a Session, 4 of 4 files checked against the ask](audit/clean.png)

| Measure                       | What it counts                                                    |
| ----------------------------- | ----------------------------------------------------------------- |
| Sessions audited              | The Sessions of the Changeset that have an Audit.                 |
| Commits made by a Session     | The commits that an agent Session made.                           |
| Files checked against the ask | The changed files that the Audit compared with what people asked. |

When each measure is full, the tab says "All 7 categories passed. The Audit read all of the work of this Changeset." When one isn't, it says **No findings, partial coverage**, and names what the Audit didn't read, such as "1 commit has no Session." A clean result only covers the work the Audit read.

A note under the measures can say that findings of experimental checks aren't shown. They don't change the result.

## Before there's a result

Until an Audit finishes, the tab doesn't list findings:

- **Audit pending**: the Changeset has Sessions, and their Audit isn't finished. The findings show here when it is.
- **Nothing to audit**: the Changeset has no Session. An Audit reads Sessions, so there's nothing for it to read.
