---
title: Receipt
description: Read the intent, the merge risk and the sessions that a Receipt records for a change, and see which sections come next.
sidebar:
  label: "Receipts"
  order: 2
---

<!-- Sources: services/app/src/changeset/ReceiptTab.tsx, IntentNarrative.tsx, MergeRisk.tsx, Composition.tsx, Recompute.tsx. -->

A Receipt is the record of the sessions behind a change at one head commit. Each Receipt covers one Changeset and pulls together every Session that produced it. A stored Receipt never changes. When the head or the sessions of a pull request change, it gets a new Receipt.

## How a Receipt is created

Here's how a Receipt is produced:

1. The client on your laptop sends session streams to Switchbak.
2. Each stream goes to the Audit Service. It returns a Verdict (pass, review or fail) and Findings, each with a severity: Critical, Major or Minor. This step is per Session, not per PR. See [Audit](audit.md).
3. Switchbak links and attributes a Changeset to the Sessions that produced it; several sessions can feed one Changeset.
4. The Receipt is built from the attributed sessions and their Audits, stored, then shown in the Switchbak app and on GitHub.

Some of the Audit's output stays hidden until it passes our checks. See [Sections that come next](#sections-that-come-next).

## Receipt on a GitHub PR

When a pull request in a connected repository has at least one session, the
Switchbak App writes a Receipt in one comment, which it edits on each push. The
comment appears when the Audit of the session is done. A pull request with no
session gets no comment. The comment looks like this:

![The Switchbak comment on a pull request: Change Assessment with the Intent, a quote of the session with its turn, the Change Risk table with Merge risk, Blast radius and Rollback cost, the Open in Switchbak button, and the head commit with the count of sessions and the Recompute link](receipts/comment.png)

### Intent

Intent is the purpose of the change, in the words of the session, with the turn
that states it. The turn links to its place in the session transcript, which
only a person who can read that session opens. The intent quotes a person, so
GitHub shows it only on a private repository. The comment leaves it out when:

- The repository is public.
- GitHub doesn't tell Switchbak if the repository is private.
- "Let teammates read Sessions" is off.

### Merge risk

Merge risk is low, medium or high. It combines the blast radius, how far the
change reaches, and the rollback cost, how hard the change is to undo. Both
come from rules on the changed paths, and each has its reason. A level that the
rules can't set shows "Not assessed", and the merge risk does too.

The rollback cost is low when a revert undoes every path. It's higher when the
change touches something that a revert doesn't undo, for example a migration.

The blast radius has these levels:

| Level  | What the change touches                                                          |
| ------ | -------------------------------------------------------------------------------- |
| High   | Migrations, database schemas, sign-in and auth, billing and payments, or secrets |
| Medium | Infrastructure, CI configuration, or agent instructions                          |
| Low    | Anything else, including tests and docs in one of those folders                  |

Agent instructions are files such as `AGENTS.md` and `CLAUDE.md`. The size of
the change doesn't set the level. When GitHub cuts the list of changed files,
the level is at least medium.

The last line names the head commit that the Receipt describes and counts the
sessions behind it, by agent. The "Open in Switchbak" button opens the Receipt
in the app.

### Recompute a Receipt

"Recompute", at the end of the last line of the comment, opens the pull request
in the app and asks you to confirm.
The dialog asks "Recompute this Receipt?". Press **Recompute**, and Switchbak
reads the pull request again, builds its Receipt again and updates the comment.
It doesn't run a new Audit. Reload the page to see the new Receipt. Any member
of your workspace can do this. The page in the app has no Recompute button of
its own: only the link of the comment asks for it.

## The Receipt tab

"Open in Switchbak" opens the pull request in the app, on its Receipt tab. Only
a member of your workspace can open it. If you aren't signed in, you sign in
first and then see the Receipt. The tab shows the latest Receipt, also when you
open the link of an older one. [Changesets](index.md) explains the rest of the
page and who can open it.

![The Receipt tab of pull request #7 of acme/api: the Intent Narrative on the left, the Merge risk, the Change composition and the Work items on the right](receipts/receipt-tab.png)

The Intent Narrative is on the left. The Merge risk, the Change composition and
the Work items are on the right. Work items lists each Session of the pull
request: its label (S1), its developer and its agent. Select a label to open
the Session. Hover the (i) beside a card's title for a
short reminder of what it shows. Each "S1 · T4" opens the turn that a line
quotes: Session 1, turn 4. Only a person who can read that Session opens it.

The findings of the Audit are on the [Audit](audit.md) tab, not here.

If a line is wrong, press the thumbs-down button beside it. You can choose a
reason, then press **Mark not right**. The mark tells Switchbak about the line.
It doesn't change the Receipt. A line that the page can't match to the Receipt
has no button, and neither does a Receipt whose text you can't read.

A Changeset with no Receipt says "This Changeset has no Receipt yet". It gets
one after the Audit of its Sessions. A pull request with no Session gets none.

### Intent Narrative

What the change is for, and how the work got there. It has two parts: the Ask
and the History.

#### Ask

What the change is for, quoted from the prompts of its Sessions. It shows as a
message from the first person who asked, with the turn after the text. When
another person asked for the same thing, their turn follows. Hover it to see
their name. Until the Audit reads the Sessions, the
card says that it hasn't read them for an intent yet.

#### History

What people asked for after the first ask and what was decided, in the order of
the Sessions and their turns. A timeline joins the lines. Each line has the
picture of the person who said it, or the logo of the agent, then its kind, its
text and its turn. Hover a kind to see what it means:

| Kind       | What it shows                                                         |
| ---------- | --------------------------------------------------------------------- |
| Constraint | A limit that someone set.                                             |
| Redirect   | A change of course.                                                   |
| Follow-up  | A new ask after the first one.                                        |
| Decision   | What was picked, and the option that lost when the Session names one. |

A line can have two kinds when one turn says both. A change of course that is
also a decision shows only as the Decision. "Show more" opens the rest of a long
History. There is no History when nothing came after the Ask.

A web address in the Ask or the History is a link, and it opens in a new tab.

### Merge risk and its parts

The card shows the [merge risk](#merge-risk) of the comment, with its two parts
below it. Select **Blast radius** or **Rollback cost** to open it. Each lists
the areas that a rule found, with their level and their paths. Hover the (i)
for the reason, such as "The change reaches part of the product, and a revert
undoes it." A part that the rules can't set shows "Not assessed", and so does
the merge risk.

The merge risk is the cost if the change is wrong after it merges. It doesn't
say whether the change is wrong.

### Change composition

What the change is made of. The grid of 60 cells shares the changed lines by
kind:

| Kind      | Files                                                                                               |
| --------- | --------------------------------------------------------------------------------------------------- |
| Source    | Any file that isn't one of the kinds below.                                                         |
| Tests     | Tests, fixtures and snapshots, such as `upload_test.go` or a file in `tests/`.                      |
| Config    | Configuration, such as YAML, `go.mod`, a Dockerfile or a file in `.github/`.                        |
| Docs      | Docs and text, such as a `README` or a file in `docs/`.                                             |
| Generated | Lock files, vendored code and generated code. They show a count of files, not a share of the lines. |

A rule on the path sets the kind.

The table gives each kind's share and its added and removed lines. A line below
it names the kinds with no changed file. **Size** at the top right says how much
there is to review. Generated files don't count toward it. **See files →** opens the [Files](files.md) tab.

## Sections that come next

The Audit reads each session and finds more than the intent: the claims that
don't hold, the decisions behind the change, and the changed paths the session
doesn't explain. We check each of these against
labelled sessions before you see it. Each section climbs these steps:

| Step         | What you see                                                                              |
| ------------ | ----------------------------------------------------------------------------------------- |
| Hidden       | Nothing, except the Verdict, which the app shows with a SHADOW tag.                       |
| Experimental | The section in the app, with no label. GitHub doesn't show it yet.                        |
| Fact         | The section in the app and on GitHub, with no label.                                      |
| Counted      | Its counts too, on your workspace's health, its repositories and areas, and your profile. |

The app already shows the [History](#history) with its decisions,
the findings on the [Audit](audit.md) tab, the scope of each changed path on
the [Files](files.md) tab, and a blast radius that the Audit raised. The Audit
can raise the level from what the paths say. It doesn't lower it.

The app also shows the Verdict (pass, review or fail) in the header of the
Changeset page and in the [Changesets](index.md) list. Its **SHADOW** tag means
that we haven't measured yet how accurate it is.

These sections are still hidden, and this is where each one shows when it
passes:

- Verdict on GitHub: the comment shows it below "Change Assessment" as PASS,
  WARN or FAIL. See
  [How severity sets the result](audit.md#how-severity-sets-the-result).
- Audit Findings: a table in the comment with one row for each category. Each
  row has a verdict and counts the findings by severity. A Critical finding is
  FAIL, and a Major finding is WARN. A Minor finding changes no verdict. A
  category shows "Not assessed" when a session has no finished Audit. The table
  shows on public repositories too, because it doesn't say what was found.
- False claims: the claims that the session made and that its own tool results
  don't back. Say the session says a check passed, and the run failed or didn't
  run. The comment counts them in "Verification honesty". On the Audit tab,
  each one is a finding of that category.
- Findings of experimental checks: the Audit tab holds them back and says how
  many there are. They don't change the result.

### Experimental sections

An experimental section is in the app only. Read it as a lead to look into,
not a verdict on the work. When a section passes its check, the label goes
away and the section shows on GitHub too.

Counts built from the Audit stay hidden until they reach Counted: the
failed-Audit and false-claim counts on your workspace's health, its
repositories and areas, and your profile; the claims that didn't hold; what
you had to redirect; and the quality of your agents compared. A count repeats
each error and can name a person, so it never carries the Experimental label.
