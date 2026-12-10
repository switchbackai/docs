---
title: Signals
description: Read the numbers on the Signals page of app.switchbak.dev, tab by tab, and see what each one counts.
sidebar:
  order: 3
---

<!-- Sources: services/app/src/overview/, services/sep/docs/ACTIVITY.md, FRICTION.md, COST.md, KIND.md. -->

Signals is the first page you see at [app.switchbak.dev](https://app.switchbak.dev). It shows what the coding agents of your workspace did: how much they worked, what they shipped, what it cost, and where they got stuck. It never ranks people.

The page has five tabs: Sessions, Changes, Usage, Agents and Friction. Each card has an (i) next to its title. Hover it for a short reminder of what the card counts. This page gives the full story.

A Session is one continuous run of an agent, from the first prompt to the end. When an agent starts a subagent, the subagent's work is part of the Session that started it, not a Session of its own.

## Date range and filters

The two buttons at the top right set what every tab shows.

- Date range: the last 24 hours, 7 days, 30 days, 90 days or 12 months. Signals opens on the last 7 days. You can also pick your own From and To dates. Custom dates are whole days in UTC.
- Filters: narrow the page to one Project, one Agent or both. The Model filter shows only on the Usage tab, because only usage is split by model. Each filter you set shows as a chip under the title. Press the × on a chip to clear it.

A Project is the repository that a Session worked in. A Session that ran outside a git repository has its folder as its Project.

Most tiles show a small badge, such as ↑ 12%. It compares the range with the period of the same length just before it. For the last 7 days, that's the 7 days before those. Hover the tile to see the earlier number. When your workspace's first Session falls inside that earlier period, the earlier period is only partly covered, so the badge is muted and doesn't give a percentage.

## Sessions

How much the agents worked, and when.

![The Sessions tab: the Activity tiles, the activity heatmap by day and hour, and the Top projects table](signals/sessions.png)

### Activity

| Tile                 | What it counts                                                                                                                            |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Sessions             | The Sessions that started in the range. Hover it for the count of subagent runs inside them.                                              |
| Messages             | Every prompt that a person typed, plus every turn of the agent, in those Sessions. Hover it for the average per active day.               |
| Messages per Session | The average count of messages in one Session. Hover it for the median and the p90: 9 out of 10 Sessions have this many messages or fewer. |

A Session that the client sent but that switchbak hasn't read yet counts as a Session with no messages.

### Activity heatmap

When your Sessions started, in your own time zone. Switch between Sessions and Messages to count either one.

- For a range of 30 days or less, the grid has one row for each day of the week and one column for each hour. Two Mondays in the range add up in the same row. Use the Days and Hours menus to show only weekdays, weekends, working hours (9:00 to 18:00) or off hours.
- For a longer range, it's a calendar with one cell for each day.

The line under the grid names the busiest hour or day and the longest streak: the most days in a row with at least one Session.

### Top projects

The 7 Projects with the most Sessions in the range. Each row shows its Sessions, messages, commits and share of all Sessions. Commits are the commits that an agent made with git in that Project. A commit that it only pushed doesn't count. A Project that isn't a git repository has no commit count.

### Session shape

How long Sessions run. Switch between two views:

- By messages: Sessions grouped by their count of messages, from 1–5 up to 200+.
- By duration: Sessions grouped by wall-clock time from start to end, from under 1 minute up to 2 hours or more.

Each day of the range gets one bar.

### Kinds of work

What each Session was for. switchbak reads each Session and gives it one kind:

| Kind      | The Session                                 |
| --------- | ------------------------------------------- |
| Questions | Asked about something and changed no file.  |
| Bug fixes | Changed code to fix a bug.                  |
| Features  | Changed code in any other way.              |
| Refactors | Changed code to restructure or clean it up. |
| Tests     | Changed only test files.                    |
| Docs      | Changed only docs or text files.            |
| Unknown   | Gave too little to tell.                    |

The bars show each kind's share of Sessions. Hover a bar to see its cost too. The chart beside them shows each kind per day.

When your workspace has Audits, this card is called Audit and kinds of work and starts with two Audit tiles:

- Failed the Audit: the share of merged agent PRs whose Receipt failed the Audit. A fail means the Audit found that the change doesn't do what the agent said it does. The bar under the tile splits the PRs into pass, review and fail. With fewer than 10 judged PRs, the tile shows a count, such as 2 of 7 PRs, in place of a percentage.
- False claims per Receipt: the average count of false claims on each Receipt. A false claim is when the agent said that a check passed, and the Audit found that it didn't.

[Receipts](./receipts.md) explains how the Audit judges a change.

## Changes

What the agent work produced.

![The Changes tab: the Outcomes tiles for commits, PRs merged and lines merged, then the Repositories and Most-changed areas tables](signals/changes.png)

### Outcomes

| Tile         | What it counts                                                                                                               |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| Commits      | The commits that an agent created with git in the range. Hover it for the count of repositories.                             |
| PRs merged   | The pull requests merged in the range that an agent Session worked on. Hover it for how many of them have a Receipt.         |
| Lines merged | The lines added and removed by those PRs, as GitHub counts the diff. Hover it for the net change and the lines added per PR. |

Every agent counts here, because the line counts come from GitHub, not from the agent.

### Where change lands

Two tables, for the PRs merged in the range:

- Repositories: each repository's merged PRs, and the share of them that an agent worked on. When Audits run, it also shows the PRs that failed the Audit.
- Most-changed areas: the folders that the merged PRs changed most, two levels deep. Collisions counts the PRs where an agent Session outside the PR edited the same files. When Audits run, it also shows false claims.

Select a repository to open its Project.

## Usage

What the agents cost, and in which tokens. The switch at the top of the tab sets every chart to By cost or By tokens.

![The Usage tab: the Totals tiles for cost and tokens, a Not counted line for Cursor, and the cost per day by model](signals/usage.png)

### Totals

| Tile          | What it counts                                                                                               |
| ------------- | ------------------------------------------------------------------------------------------------------------ |
| Total cost    | The cost of every model response in the range, at the model's list price. Hover it for the cost per Session. |
| Daily burn    | The average cost per day. For a 24-hour range it's Hourly burn, per hour.                                    |
| Peak day      | The day with the most cost. For a 24-hour range it's Peak hour, and a long range counts weeks or months.     |
| Per merged PR | The average recorded cost of the Sessions behind each merged PR. See Cost of merged work below.              |
| Total tokens  | Input and output tokens together.                                                                            |
| Input         | The tokens sent to the model, cache reads and cache writes included.                                         |
| Output        | The tokens that the model wrote.                                                                             |
| Cache hit     | The share of input tokens that came from the cache. A higher share costs less.                               |

Total cost is what the tokens would cost at the published price of each model. It isn't your bill: a plan or a discount can change what you pay. A model with no published price shows a dash, and the tile says how many tokens have no price.

Some agents record no token use. Cursor is one. Their Sessions show under the totals as Not counted, with their count of Sessions, and they don't add to any cost or token number.

### Usage over time

Cost or tokens over the range, one colour per model. A 24-hour range shows hours, and a long range shows weeks or months.

### Attribution

Where the cost or the tokens went. Switch between Project, Agent and Model. The pie shows the largest shares, and the table under it lists every one.

### Cost of merged work

Where the agent spend went, by what happened to the work:

| Group       | The Sessions that                                                                  |
| ----------- | ---------------------------------------------------------------------------------- |
| Shipped     | Fed a PR that merged.                                                              |
| In progress | Fed a PR that's still open.                                                        |
| No PR       | Worked in a connected repository with no PR, or fed a PR that was closed unmerged. |
| Not tracked | Worked in a repository that isn't connected to switchbak, or in no git repository. |

Hover a slice for the split inside it.

This card uses a different cost from Total cost. It uses the cost that the agent itself recorded for each whole Session, so it shows only Sessions whose agent records one: Claude Code, and some OpenCode Sessions. A Session counts when its PR merges in the range, or, when it has no merged PR, when it starts in the range. When one Session fed several merged PRs, its cost splits evenly between them. That's why the two numbers can differ.

### Top Sessions

The Sessions that cost the most, or used the most tokens, in the range. Each row shows the messages, tokens and cost of one Session. Select a row to open the Session, if you can read it.

## Agents

Which agents your workspace uses.

![The Agents tab: Agent usage with active users and Sessions per agent, Agent usage over time, Top skills and Skill usage over time](signals/agents.png)

- Agent usage: each agent's Sessions in the range, and its active users: the members who ran at least one Session with it, each counted once. In a workspace with fewer than 5 members, active users are hidden, because a count that small would point at a person.
- Agent usage over time: each agent's Sessions per day.
- Top skills and Skill usage over time: the skills that the agents loaded most, by calls and by Sessions. Only agents that record a skill load count here.
- Tool usage by category: every tool call, grouped by what it does.

| Category | The calls                                                    |
| -------- | ------------------------------------------------------------ |
| Read     | File reads, including cat, head, tail and sed -n in a shell. |
| Search   | Grep and Glob, and grep, rg, find and ls in a shell.         |
| Edit     | Changes to a file that already exists.                       |
| Write    | New files.                                                   |
| Bash     | Shell commands that aren't a search or a read.               |
| Task     | Subagent launches.                                           |
| MCP      | Tools of connected MCP servers.                              |
| Web      | Web fetches and web searches.                                |
| Other    | Every other tool, such as TodoWrite, Skill and plan mode.    |

A shell command counts by its first command, so `cd src && grep foo` is a Search.

## Friction

Where the agents got stuck, and where a person had to step in.

![The Friction tab: the friction totals, the four category cards with their friction events, and Friction over time](signals/friction.png)

A friction event is one thing that went wrong in a Session, such as a failed tool call or a rate limit. A Session with friction is a Session with at least one friction event.

### Totals

| Tile                   | What it counts                                                                         |
| ---------------------- | -------------------------------------------------------------------------------------- |
| Sessions with friction | Sessions with at least one friction event. Hover it for their share of all Sessions.   |
| Friction events        | Every friction event, in every Session. Hover it for the average per affected Session. |
| Failed tool calls      | Tool calls that failed. Hover it for their share of all tool calls.                    |
| Abandoned Sessions     | Sessions that ended on an error, with no prompt after it.                              |

### The four categories

Select a category card to show only its friction events in the charts and the list below it.

Prompt quality: how clear the asks were.

- Short prompts: typed prompts under 30 bytes of text: 30 letters of plain English. This one is context only. It describes the Session but doesn't count as friction.
- No task framing: a new ask that doesn't say what to change and where, or what the result is for.
- No acceptance evidence: a new ask that doesn't say how to tell that the work is done, such as a test, a command or an expected result.

Context health: whether the agent kept track of the work.

- Compactions: the times the agent summarised its context to make room.
- High context pressure: requests that used over 80% of the model's context window.
- Mid-task context loss: files that the agent read again after a compaction, because it had lost them.
- Code-context gaps: turns where the person had to point the agent at code it missed or got wrong.

Workflow: whether the Session ran smoothly.

- Errored: failed calls to the model's API, rate limits left out.
- Abandoned: the Session ended on an error or a failed tool call, with no prompt after it.
- Repeated failing tool cycles: three or more failed calls of the same tool in a row.
- Frustrated: turns where the person showed annoyance with the agent, or had to repeat an instruction.
- Rate limits: requests that hit a usage limit or a rate limit.

Tool reliability: whether the tools worked.

- Tool failures: tool calls that returned an error.
- Denied tool calls: calls that a person, a permission rule or auto mode refused.
- Retries: the same call with the same input, made again after it failed.
- Edit churn: files edited 5 or more times in one Session.

No task framing, No acceptance evidence, Code-context gaps and Frustrated come from the Audit, so they show only for Sessions that have one.

Not every agent records every friction event. When no agent in the range records one, it shows as Not recorded, not as zero.

### Friction over time

Sessions with friction over the range, one colour per category. A long range shows weeks or months in place of days.

### Most-denied tools

The tools whose calls were denied most, split by the reason: User rejected, Permission rule, Auto mode blocked, Auto mode unavailable or Interrupted. A tool that a permission rule denies again and again may need a change to that rule. Only agents that record denials count.

### Sessions with the most friction

The Sessions with the most friction events, in the category you picked or in all of them. Select a row to open the Session, if you can read it.
