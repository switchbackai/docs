---
title: Audits in your terminal
description: Read the Verdict and Findings of a session, find your newest Audits, and get a notification when an Audit fails.
sidebar:
  order: 2
---

Switchbak audits each session you send. An Audit gives a **Verdict** and a list of **Findings**. You can read them right in your terminal, with or without GitHub.

## Read an Audit

When your first session reaches the server, setup ends with a line like this, and `switchbak status` shows the same line under `uploads`:

```text
Read what the audit of your newest session found:

  switchbak audit <path>
```

Run that command. It prints the Verdict, how many Findings there are, and one line for each Finding. If the Audit isn't finished yet, the command waits for it, for up to 20 minutes. Use `-limit` to change how long it waits, for example `-limit 5m`.

The Verdict is pass, review or fail. A Critical finding fails the Audit, a Major one asks for review, and a Minor one changes nothing. See [How severity sets the result](../changesets/audit.md#how-severity-sets-the-result).

The terminal doesn't print the severity yet. It starts each line with an older label: `fix`, `ask`, `undecided`, `experimental` or `claim`. A `claim` line is a claim of the agent that its own tool results don't back. To see each finding with its severity and category, open the Audit tab of the pull request in the app. See [Audit](../changesets/audit.md).

## See how far each session is

`switchbak list` shows your recent sessions, newest first. The last column says how far each one is:

```bash
switchbak list
```

| What it says                                    | What it means                                                                                                     |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `Receipt #63`                                   | A pull request that the session fed has a Receipt. The link opens it.                                             |
| `audited (pass), no Receipt yet`                | The Audit is done. A Receipt comes when the work is in a pull request.                                            |
| `auditing`                                      | The Audit is waiting or running.                                                                                  |
| `not audited`                                   | The session has no Audit, and the line says why. See [Which sessions get an Audit](#which-sessions-get-an-audit). |
| `uploaded, no Audit yet`                        | The server has the session, and no Audit has started.                                                             |
| `uploaded`                                      | This Mac sent the session, and the list has no word from the server on it yet.                                    |
| `uploaded; the server cannot read a part of it` | The server stored the session, but at least one record is in a form it doesn't know.                              |
| `on this Mac: waiting to upload`                | The background service hasn't sent the newest changes yet.                                                        |
| `on this Mac: held by …`                        | A rule in your settings keeps the session on this Mac.                                                            |
| `on this Mac: ignored`                          | You ran `switchbak ignore` on it.                                                                                 |

A session that the server doesn't have shows its file path in place of a title. If the server doesn't answer, the list shows only the sessions on this Mac.

### Watch them live

Run `switchbak` with nothing after it to keep the list open. It updates every few seconds, and a session that changes turns bold for a moment:

```bash
switchbak
```

| Key             | What it does                                 |
| --------------- | -------------------------------------------- |
| `↑` `↓`         | Moves to another session.                    |
| `enter`         | Opens the session's Receipt in your browser. |
| `p`             | Opens its pull request on GitHub.            |
| `q` or `ctrl-c` | Quits. The background service keeps running. |

The live view also opens at the end of `switchbak setup` and `switchbak login`. It doesn't open with `-yes` or `--device`, or outside a terminal.

## Find an Audit without the path

You don't need a session's path to read its Audit:

```bash
switchbak audit -latest              # your newest session that has an Audit
switchbak audit -repo ~/src/app      # the newest session in a checkout
switchbak audit -branch main         # the newest session on a branch
```

`switchbak status` also lists the newest Verdict for each checkout under your roots, under `verdicts`.

For scripts and coding agents, `switchbak audit -json <path>` prints the Audit as JSON. It exits non-zero until the Audit is done.

## Which sessions get an Audit

Your first upload sends your past sessions too. Switchbak stores all of them, but it only audits:

- the sessions that were active from one day before your first login onward
- up to five of your newest sessions that ended in the 14 days before your first login

For any other past session, `switchbak status` says it has no Audit yet. Run `switchbak audit <path>` to ask for one. It waits for the result.

## When an Audit fails

If the Audit of your newest session failed, `switchbak status` says so under the `audit` line, with a one-word reason, for example `its Audit failed (credit)`. Run the `switchbak audit` command it shows to read the full message.

## Get notified

The background service can show a macOS notification when an Audit has a `fail` Verdict, a `fix` Finding or a `claim` Finding. The notification counts them, for example "Audit: verdict fail, 2 to fix, 1 said vs did". Notifications are off until you turn them on:

```bash
switchbak notify on       # turn notifications on
switchbak notify off      # turn them off
switchbak notify          # check whether they're on
```
