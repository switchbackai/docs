---
title: Changesets
description: Find a pull request on the Changesets page, open it, and see what the read policy shows you.
sidebar:
  label: "Overview"
  order: 1
---

<!-- Sources: services/app/src/changeset/ChangesetList.tsx, ChangesetView.tsx, services/sep/docs/WEB-API.md (changesets). -->

A Changeset is a pull request in a repository that your workspace connected to GitHub. Switchbak lists each one, with or without a Receipt, and links it to the agent Sessions that produced it.

Open **Changesets** in the sidebar of [app.switchbak.dev](https://app.switchbak.dev) to see them. The "Open in Switchbak" button of a Receipt comment on GitHub opens one Changeset directly.

![The Changesets page: the search, Filters and the date range, the Review, Open, Merged and All tabs, and one row for each pull request](list.png)

## The list

Each row is one pull request. The most recently updated one is first.

| Column         | What it shows                                                                                                                                                |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Changeset      | The title, with a line of details under it. The icon shows if it's open, a draft, merged or closed.                                                          |
| Audit Verdict  | The result of the Audit: PASS, REVIEW or FAIL. AUDITING means the Audit isn't done, NO SESSION that no agent Session is linked, NO RECEIPT that none exists. |
| Change Risk    | The [Merge risk](receipts.md#merge-risk): low, medium or high.                                                                                               |
| Agent Sessions | One mark for each agent of its Sessions. Select a mark to open the Session. **Live** means an agent still runs.                                              |

The line under the title shows, in this order:

- The repository and the number.
- The people of its Sessions. `+1` means one more person.
- When it was opened and last updated, or when it was merged or closed.
- How many GitHub checks passed, such as `✓ CI 4/4`. Select it to open the checks on GitHub. It's absent when no check ran.

On the page of a Changeset, the **SHADOW** tag beside the Verdict means that we haven't measured yet how accurate the Verdict is. Read the Verdict as a lead to look into. The tag goes away when the Verdict passes its check. See [Sections that come next](receipts.md#sections-that-come-next).

### Tabs

| Tab    | What it holds                                              |
| ------ | ---------------------------------------------------------- |
| Review | The open Changesets whose Audit asks for review or failed. |
| Open   | The open Changesets, drafts included.                      |
| Merged | The merged Changesets.                                     |
| All    | Every Changeset, closed ones included.                     |

The number beside each tab counts its Changesets.

### Search and filters

- Search: type in **Search titles and branches** to match the title or the head branch. Press `/` to jump to the box.
- **Filters**: narrow the list by Repository, Person, Agent, Verdict or Risk. Each filter you set shows as a chip under the bar. Press the × on a chip to clear it.
- Date range: the menu at the right sets which updates count, for example the last 30 days.

When nothing matches, the page says "No Changeset matches". Change the search or the filters to see more.

## The Changeset page

Select a title to open its page. The header shows the title, the repository and number, and the branch it merges into. Select one to open it on GitHub. The developers of its Sessions are beside them. Once there's a Receipt, the Verdict follows, with its SHADOW tag. The agents are in Work items on the Receipt tab. The GitHub button at the top right opens the pull request.

The page has three tabs:

- [Receipt](receipts.md#the-receipt-tab): what the change is for, what people asked along the way, the Merge risk and what the change is made of.
- [Audit](audit.md): what the Audit found in the Sessions. The number beside the tab counts the Critical and Major findings that change the result.
- [Files](files.md): the diff, with each finding on its lines. The number counts the changed files.

The tab is part of the address, so a link opens the same tab.

## Who can open a Changeset

Each member of your workspace can open each Changeset of its repositories. Sign in first if you aren't. A person outside the workspace sees nothing.

What you see inside it follows the read policy of your organization. See [Who reads a session](../../security/security-and-privacy.md#who-reads-a-session).

- When you read the Sessions in full, you see everything on this page.
- When the read policy shows you only metadata, the Receipt tab says so: "The read policy shows you the metadata of this Changeset". You see its Sessions, its paths, the Merge risk and the Change composition. You don't see the Intent Narrative. The Audit tab shows each finding's severity, category and file, but not its text.
- The Agent Sessions column lists only the Sessions you may open. A private Session isn't there unless you read it.
