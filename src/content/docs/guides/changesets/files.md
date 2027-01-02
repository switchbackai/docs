---
title: Files
description: Read the diff of a Changeset with its findings on their lines, pick a commit, and mark the files you've viewed.
sidebar:
  order: 4
---

<!-- Sources: services/app/src/changeset/FilesTab.tsx, Findings.tsx (FindingNote). -->

The Files tab of a [Changeset](index.md) shows its diff, with each finding of the [Audit](audit.md) on the lines it's about.

![The Files tab of pull request #7 of acme/api: the file list, the commit picker, 1 of 4 files viewed, and a Critical finding under the lines it's about](files/files.png)

## The file list

The list on the left names each changed file, with its added and removed lines. Select one to jump to its diff. A ✓ marks a file you've viewed.

Type in **Filter files…** to match a path. The filter button beside it hides files by:

- **File type**: Source, Tests, Config, Docs or Generated. See [Change composition](receipts.md#change-composition).
- **File extensions**, such as `.go` or `.md`.
- **Viewed files**: clear it to hide the files you've viewed.
- **Only files with findings**: show only the files that a finding names.

## The diff

Each file shows its path, then these tags:

- Its kind: Source, Tests, Config, Docs or Generated.
- Its scope, how the file compares with what people asked:

  | Tag            | What it means                                                 |
  | -------------- | ------------------------------------------------------------- |
  | In the ask     | The Session asked for this file.                              |
  | Tests          | The file tests what was asked.                                |
  | Not in the ask | The Session didn't mention this file.                         |
  | Missed         | The Session said it would change this file, and didn't.       |
  | Unresolved     | The Session named this file, and the diff doesn't explain it. |

  Hover the tag for the reason. If the scope is wrong, press the thumbs-down button beside it, then **Mark not right**.

- How many findings name the file.

A renamed file says what it was renamed from. GitHub sends no diff for a large file. Open it on GitHub instead.

## Findings on their lines

A finding shows right after the last line it's about. A finding with no line in the diff shows above its file. Each one has its severity, its text, the words or record it rests on, its category, its confidence and the turn of its Session. Select the turn to read it.

A [Collision](audit.md#collisions) marks the lines that a Session outside the Changeset changed too.

## Pick a commit

The diff starts with **All commits**, the whole Changeset. Open the commit picker to see one commit instead. It lists each commit, newest first, with its short hash, its message, its author, its date and its lines.

If a commit is no longer on the branch, for example after a force-push, the tab says so. If it says "Switchbak cannot read this commit yet", an owner of the GitHub account needs to accept the new Contents permission of the Switchbak App in GitHub. See [GitHub](../../admin/integrations/github.md).

## Mark files viewed

Tick **Viewed** on a file when you've read it. The diff folds, and the counter at the top, such as "1 of 4 files viewed", moves on. Untick it to open the diff again. Your marks are your own, and they stay when you come back. After a new push, a file keeps its mark if it didn't change.
