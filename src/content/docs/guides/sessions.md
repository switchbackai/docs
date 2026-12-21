---
title: Sessions
description: Find a Session in the list, read it on the Highlights and Transcript tabs, and share it, copy its link, download it or change who reads it.
sidebar:
  order: 4
---

<!-- Sources: services/app/src/sessions/, services/app/src/routes/_authed/w/$tenantId/sessions.tsx, services/sep/docs/WEB-API.md (Read policy). -->

A Session is one continuous run of a coding agent, from the first prompt to the end. Open **Sessions** in the sidebar of [app.switchbak.dev](https://app.switchbak.dev) to see the Sessions your agents sent, then open one to read what happened in it.

What you can read depends on your workspace's read policy. [Who reads a session](../security/security-and-privacy.md#who-reads-a-session) has the full rules.

## The Sessions list

![The Sessions list of a team: the search box, Filters, the date range, the Mine and All tabs, and the table of Sessions, with Live, Details only and Private badges and a Restricted row](sessions/list.png)

### Mine and All

The tabs above the table pick whose Sessions you see:

- **Mine**: your own Sessions. The list opens here.
- **All**: each Session of your workspace that the read policy lets you see. This view adds the author's photo to each row.

Your search, date range and filters stay when you change tab. Only the Author filter clears, as it is only on All.

A Personal workspace has just you in it, so it shows no tabs.

### Search, filters and date range

- **Search**: type in "Search titles, branches and files". Press `/` from anywhere on the page to jump to it.
- **Filters**: narrow the list by State, Kind, Repository and Agent. On All, you can also filter by Author. State is Attributed, when a Receipt on a pull request pins the Session, or Work in progress. Each filter you set shows as a pill under the search box. Press the × on a pill to clear it, or choose **Clear all** in the Filters menu.
- **Date range**: the last 24 hours, 7 days, 30 days, 90 days or 12 months. The list opens on the last 30 days. Choose **Custom range…** for your own dates, in UTC.

Press a kind in the Type column, such as Bug fix, to show only Sessions of that kind. Selecting a skill under Top skills on the [Signals](signals.md) page opens this list with a Skill pill.

Your search, filters and range stay in the page's address, so you can reload it or send the link to a teammate.

### The table

Each row shows the Session's title and, under it, its repository, branch and models, the agent's mark and, on All, the author's photo. Hover the mark or the photo to see the name. The Type column shows the kind of work, then come when it started and its Changeset. Press Started to reverse the order.

The Changeset column links to the pull request on GitHub, and its shield button opens the Receipt. A Session with no pull request says No edits, the branch it's on, or the branch name with "no PR".

Badges at the end of the line under the title tell you more:

| Badge        | What it means                                                                      |
| ------------ | ---------------------------------------------------------------------------------- |
| Live         | The CLI is still sending this Session. Its duration counts up and says "so far".   |
| Details only | The read policy shows you its details, not its transcript.                         |
| Private      | An admin marked the Session private. Only its author and Auditors read it in full. |

A row that says Restricted is a Session the read policy hides from you. You see who wrote it, the agent and the time, and nothing more.

Select a row to open the Session.

## The Session page

The header names the Session. Under the name are the person, the agent, the start of the Session id and when the Session ran. Select the id to copy all of it.

The page has two tabs, Highlights and Transcript. It opens on Highlights.

### Highlights

![The Highlights tab of a Session: the Summary with its totals, the Metadata, and the Activity timeline with its turns, moments, work and subagents](sessions/highlights.png)

The Highlights tab gives you the short story of the Session:

- **Summary**: the main change, what else changed, and how the agent checked the work. A warning sign means that no check passed after the last edit, or that the Session stopped early. The summary comes a few minutes after the work stops. Under the text are the duration, the turns, the tool calls and the tokens. Point at a label to see the share of the subagents.
- **Metadata**: the kind of work, the model, the cost, the repository, the branch, the Changeset and the number of files changed. Select the number to open the Files tab of the Changeset.
- **Activity**: what happened, as a Timeline or a Work graph. Select any part to see its details, then select **Open in Transcript** to read that turn.

#### Timeline

Each numbered column is a turn. The rows show:

- **Moments**: decisions, redirects, failed checks, compactions and the last check. Select **Moments** to list them all. Decisions and redirects show on your own Sessions only.
- **Investigation**, **Implementation** and **Validation**: when the agent read, edited and ran checks. Each line in a bar is a tool call. A red line is a call that failed.
- **Subagents**: one row for each subagent. Select **Subagents** to fold them.

A break of more than 15 minutes is drawn shorter. The times under the Timeline stay true.

#### Work graph

![The Work graph of a Session: the ask, the steps of the work in order, the subagents and the Changeset](sessions/work-graph.png)

The Work graph shows the steps of the work in order, from your ask to the Changeset. Above a step is the redirect or the decision that came before it. Below a step are the subagents it started. A dashed line joins two steps that edit the same file. In a long Session, small steps join the step beside them.

### Transcript

![The Transcript tab: the filters with their counts on the left, and the timeline of prompts, replies, tool calls and an Audit decision](sessions/transcript.png)

The Transcript tab shows the whole conversation in order: your prompts, the agent's replies, its thinking, each tool call and each time the agent compacted its context. Select a tool call to see its input and its result. A failed call shows in red. A subagent's work shows in its own folded block under the main timeline.

The filters on the left list each kind of entry with its count: Prompts, Agent replies, Thinking, Tool calls, Compactions, and Harness notes when there are any. Tool calls break down by tool, and tools of one server group under it. With no box ticked, you see everything. Tick a box to see only that kind of entry. The rest fold into bars such as "12 messages". Select a bar to open it.

On your own Sessions, each Audit line sits under the reply of its turn, and a turn with a finding has a red dot. Tick **Turns with Audit findings** to see only those turns.

Each turn has a link of its own, such as `#turn-3`. A Receipt's citations open the transcript at the turn they quote.

## The header buttons

The buttons at the top right of a Session act on it:

- **Download Session file**: saves the transcript as one Markdown file. It shows only when you can read the full transcript. When an admin or an Auditor downloads a Session, the Security log records it.
- **Copy link to this Session**: copies a link that opens the Session on the tab you're on. The link opens only for a signed-in member of your workspace who's allowed to read the Session.
- **Permissions** (the lock): opens the Permissions dialog. Only the author of the Session and admins see it. The lock is red when the Session is private.

### Permissions

The Permissions dialog has two tabs.

**People** is where the author shares the Session:

- **Add people**: search your workspace by name or GitHub login, and pick a member. That member can read the Session in full.
- **People with access**: the author, then each person it's shared with. The author or an admin removes a person with ×.
- **General access**: what everyone else in the workspace gets under the read policy, such as "Everyone in the workspace can view" or "Workspace members see the metadata only". You change it in Settings, not here.

**Danger zone** shows only to admins:

- **Change visibility**: **Make private** restricts the Session for everyone but its author and Auditors, and removes its shares. **Make visible** hands it back to the read policy. The shares don't come back.
- **Erase this Session**: removes the transcript, its Audits and the stored Receipts that quote it, for every member. You can't undo it. Receipts already posted on GitHub stay. [Erase](../security/security-and-privacy.md#3-erase) has the details.

Each of these asks you to confirm, and the Security log records it.

## When you can't read the transcript

### Details only

![A Session with a Details only badge: "The transcript is hidden", the Read with a reason button for an admin, and the Metadata card](sessions/metadata.png)

When the read policy shows you a Session's details and not its transcript, the header has a Details only badge. Both tabs say "The transcript is hidden". You still see the title, the repository and branch, the files, the models, the time, the cost and the Changeset.

### Restricted

![A Restricted Session: the header says Restricted Session, and the tab says "This Session is restricted"](sessions/restricted.png)

A Restricted Session shows only its agent, and both tabs say "This Session is restricted". Ask a workspace admin if you need to read it.

### Read with a reason

An admin can open a Session that the policy hides. Press **Read with a reason**, write why, such as "Incident 42: find the command that changed the deploy key", and press **Read and log**. You see the full Session on this one page, under a Break-glass badge and the line "This read is logged." The Security log keeps your name, the time and your reason, and Auditors read it. Close the page to end the access.
