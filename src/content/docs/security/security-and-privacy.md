---
title: Where your data goes
description: What the Switchbak client reads and sends, what the client and the warehouse mask, where each copy of a session is held, and what erase removes.
slug: data-notice
sidebar:
  label: "Security & Privacy"
  order: 1
---

Switchbak sends the session files of your AI coding agents to your organization's warehouse. This notice names what the client reads, what it sends, what it masks, where each copy is held, and what erase removes. It describes what the software does. The privacy policy and the terms are separate documents.

1. [On your Mac](#1-on-your-mac): what the client reads, masks and keeps.
2. [Where a session goes](#2-where-a-session-goes): the warehouse, who reads a session, the Audit Service, Claude, GitHub, GitLab and the backups.
3. [Erase](#3-erase): how to keep a session off the server, who erases, what erase removes, and what stays.

## 1. On your Mac

### What a session file holds

A session file is the transcript that an agent writes as it works: your prompts, the replies of the agent, the files it read, the commands it ran and their output, and the edits it made. It holds code. Choose the paths you watch with that in mind.

### What the client reads

- The files under the paths you selected at setup, as bytes. The client reads no file outside them. It parses no transcript; the server decides which files are session files.
- The git checkouts under the directories you named as roots. For each, the client sends a repository id made from its remote URL, as `<host>/<owner>/<name>`, and each remote URL. A checkout with no remote on a known host gets an id made from its path and a fingerprint of your Mac. The client reads no file of the checkout itself.
- The absolute paths in the session files that it sends. When a path is inside a git checkout outside your roots, as an agent's clone into a temporary directory, the client sends that checkout as it sends one under the roots, but only when its remote is on a known host.
- The token counts of Grok Build, through a hook in Cursor. [The usage hook of Grok Build](#the-usage-hook-of-grok-build) names each field.
- The name of your Mac. Each file is known to the server as `<host name>:<absolute path>`.
- Your email, once, only when a Switchbak operator enrolled you without GitHub. It identifies you within your organization. The server does not verify it.
- The release version of the client, on each request.
- The result of the last automatic update of the client: the version, whether it worked, the time, and a short reason code if it failed. It holds no path and no output of a command.
- The health of the client: whether its two background services run, the time of the last upload, and one of five error codes. [The client health report](#the-client-health-report) names each field.
- The `switchbak` commands that you run: the name of each one, how it ended and how long it took. [The command records](#the-command-records) names each field.

### What the client does not read or send

- Anything outside the watched paths. There is no default watch list.
- Keystrokes, the clipboard, the screen, your browser, other applications.
- The commands that you run in your shell, or the arguments of a `switchbak` command. The client sends no telemetry other than the client health report, the command records and [the agent and the failed calls of MCP](#your-use-of-the-web-app).
- Traces of its own requests, unless `OTEL_EXPORTER_OTLP_TRACES_ENDPOINT` was set in the shell that ran setup. Then each request sends a span to that address.

### The usage hook of Grok Build

Grok Build runs in Cursor, and Cursor does not write token counts to its session files. When you watch Grok Build, the client adds one hook to `~/.cursor/hooks.json`. Cursor runs it after each reply of the agent. The hook adds one line to a file beside the session file, and the client sends that file with the session. A line holds:

- The ids of the conversation and the turn.
- The model and its settings, for example the context size.
- The token counts: input, output, cache and reasoning.
- The cost that Cursor estimates, when Cursor gives one.
- The version of Cursor, and the time.
- The path of the project folder, when the chat has one folder open. Switchbak uses it to find the repository of the session.

Cursor also gives the hook the text of the reply and your email address. The hook does not store or send them. A session that you keep on your Mac keeps its token counts there too. Your other hooks in the file stay as they are. [Turn off the usage hook](../guides/cli/set-up.md#token-counts-of-grok-build) says how to remove it.

### The client health report

The client tells the server when it cannot upload, so that Switchbak can find a broken client. The report holds four fields and nothing more:

- **The state of the watcher**, the service that uploads: running, stopped or unknown.
- **The state of the repos agent**, the service that finds your checkouts: running, stopped or unknown.
- **The time of the last upload** that the server accepted.
- **The present error**, as one code, or none: a service stopped, the watcher is blocked, for example by a macOS prompt that waits for an answer, the server refused the last upload, the client could not read or prepare the last upload, or the client can read none of the watched folders.

The report holds no path, host name, command, error text or session data. The server refuses a report with any other field or code. The client sends it when a state or the error changes, and once a day. The server keeps only the last report of each login, with your user and your workspace, and Switchbak reads it.

An admin can [turn the report off](../admin/workspace-policies.md#turn-client-health-reports-off) for the workspace. The server then deletes the reports that it holds and keeps no new one. Each client stops within one hour.

Switchbak also sees when a Mac is signed out, from the login records that the server keeps. The setting hides that from the same view too.

### The command records

The client records each `switchbak` command that you run, so that Switchbak can see which commands fail and which help. A record holds seven fields and nothing more:

- **The command**, as a name from a fixed list, for example `setup`. A word that is not a command is recorded as "unknown", and not as you typed it.
- **How it ended**: started, succeeded or failed.
- **The error**, as one of ten codes, for example "not signed in" or "unreachable".
- **The time** it started.
- **How long** it took.
- **The version** of the client.
- **A random number**, so that the server keeps a record once.

A record holds no argument, path, host name, error text or session data. The server refuses a record with any other field or code. The client does not record its own background runs. When a coding agent starts the Switchbak MCP server, the client records that start.

The records wait in a file on your Mac, 200 at most, until the client sends them. Records from before you sign in go to the workspace that you sign in to. The server keeps each record with your user, your Mac and your workspace, and Switchbak reads it. The server deletes each record after 365 days, and all of yours when your account is deleted. It keeps daily counts for each workspace, with no user.

The setting of the [client health report](../admin/workspace-policies.md#turn-client-health-reports-off) also turns the command records off. The server then deletes those of the workspace, with their daily counts, and keeps no new one. Each client stops within one hour. It deletes the records that wait when it next signs in to the server.

### What the client installs

The client updates itself. An update installs only the Switchbak client, as the Homebrew formula `switchbackai/tap/switchbak`, from the public repository `switchbackai/homebrew-tap` on GitHub. Homebrew runs the installation as your user, without `sudo`.

- The server names the version to install. An automatic update installs no other version, and does not go back to an older one.
- Before Homebrew reads the formula, the client compares it with the checksum that the Switchbak server gives for the release. If the two are different, it runs nothing from the tap and reports the failure.
- Before it installs, the client checks that the program has a valid Apple Developer ID signature of Switchbak (team `59W86W46NM`). If the check fails, it installs nothing and reports the failure.
- Homebrew also compares the download with the checksum in the formula.
- An admin can [turn automatic updates off](../admin/workspace-policies.md#turn-automatic-cli-updates-off) for the organization. A Mac that is logged out does not update itself.

### Secrets

The client masks each secret that it finds before any byte leaves your Mac. It writes `*` over the secret, at the same length. It masks the session files, and the host name and checkout table that it sends with them. The checkout table holds the directory and the remote URLs of each checkout. The client removes the user name and password from each remote URL. The warehouse masks each upload again with the same rules. The rules are in `$(brew --prefix)/share/switchbak/mask/rules.json`.

The client and the warehouse mask:

- AWS access keys and AWS secret access keys.
- Google Cloud API keys.
- Private key blocks.
- JSON Web Tokens and bearer tokens.
- HTTP Basic credentials, as in `Authorization: Basic …`.
- GitHub and GitLab tokens.
- npm tokens and live Stripe keys.
- Anthropic and OpenAI API keys.
- Slack tokens and Slack webhook URLs.
- The user name and password in a URL, as in `https://user:password@host` or `postgres://user:password@host/db`. In a URL with a user name and no password, they mask only a long name that holds a letter and a digit, because it can be a token.
- `NAME=value` assignments whose upper-case name contains `SECRET`, `TOKEN`, `PASSWORD`, `PASSWD`, `API_KEY`, `APIKEY`, `PRIVATE_KEY` or `CREDENTIAL`.
- The value of a key or a variable whose name ends in one of those words, in upper or lower case. Examples are `"password": "…"` in JSON, `password: …` in YAML, `db_password=…`, `apiKey = "…"` and the header `x-api-key: …`. A value has eight characters or more. A value without quotes must also hold a letter and a digit, because source code has the same form.

They do not mask:

- Email addresses.
- Names of people.
- A quoted value that holds a space.
- Free text that matches none of the kinds above, for example a password that you type into a prompt as a word.

Masking does not find every secret, so keep secrets out of your sessions.

To turn off one kind of masking on your Mac, name it in `~/.config/switchbak/unmask.conf`. The names are `aws_access_key`, `aws_secret_key`, `gcp_api_key`, `private_key`, `jwt`, `bearer`, `github_token`, `anthropic_key`, `openai_key`, `slack_token`, `slack_webhook`, `gitlab_token`, `npm_token`, `stripe_key`, `url_userinfo`, `basic_auth` and `env_secret`. The name `env_secret` is for each secret that the name beside it shows. `switchbak status` prints an `unmasked` line with the names that you turned off.

### Receipts that an agent reads

An agent can read Receipts through the Switchbak [MCP server](../guides/mcp.md). A Receipt quotes the sessions of other people, and the agent records the answer in its own session file. The warehouse masks the text of each answer before it stores the upload, so an erased session does not stay in the session of an agent that read its Receipt. You cannot turn this mask off.

The mask covers the answer as the MCP server gave it. It does not cover what the agent writes about the answer: a paraphrase, or a quote that the agent copies into a reply or a file, stays in the session.

### What stays on your Mac

| Where                                | What                                                                                                                    |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| `~/.config/switchbak`                | The watch list, the roots, the checkout table, the host name, the last health report and the command records that wait. |
| `~/Library/Logs`                     | The log of the watcher.                                                                                                 |
| The login keychain, item `switchbak` | The refresh token and the id of your installation. The token is replaced at each exchange.                              |

`switchbak teardown` leaves all three. Delete them yourself.

## 2. Where a session goes

### Your sign-in identity

When you log in with GitHub, Switchbak keeps your GitHub user id, your GitHub login, and the primary email of your GitHub account when GitHub verified it. The id identifies you. The login is the name that Switchbak shows, and Switchbak updates it at each login. Switchbak uses the email to suggest a link when you sign in with Google with the same email, and to check the email domain when an invite link of your workspace admits only approved domains. GitHub sign-in also tells Switchbak which installations of the GitHub App you can access. To check that access again, Switchbak keeps the GitHub sign-in token of the App, encrypted. It drops the token when your access ends.

When you log in with Google, Switchbak keeps your Google account id and your verified Google email. The id identifies you. The email is the name that Switchbak shows. Switchbak keeps no Google token.

When you link GitHub and Google, both identities belong to one Switchbak account. Switchbak merges no accounts: it refuses a link to an identity that another account holds.

### Your use of the web app

The web app sends events to Switchbak's own server, and to no other service. Switchbak uses them to see which parts of the product help. Each event holds its name, the time, your user and your workspace. Some events hold more:

- **A page**: the kind of page, for example "a session". Not its address, its title or your search.
- **A Receipt**: its id, the kind of page that linked it, and whether you are its author.
- **A session**: its id, its agent, and the kind of page that you came from.
- **A finding that you open**: its id and the id of its Receipt.
- **A click on a button, link, tab, menu item or switch** (`ui_clicked`): a fixed name for the control, for example "copy link", and the kind of page. Not the text on the control, what you type, or where your pointer is. Switchbak deletes each click after 365 days and keeps daily counts for each workspace, with no user.

Some events come from outside the web app. When an agent calls a Switchbak tool over MCP, the event holds:

- The name of the tool, whether it answered, and a short reason code if it did not.
- How long the call took, how many Receipts the answer has, and the size of the answer.
- The name of the agent from a fixed list, for example Claude Code or Codex, and the version of the Switchbak client.
- Whether your workspace has the repository that the agent asked about. Not the name of the repository.

It does not hold what the agent asked or what it got. When a call cannot reach the server, the client counts it and sends the count later, with one of four codes: not signed in, refused, unreachable or server error. The [client health report](#the-client-health-report) setting of your workspace turns these counts off too. Switchbak deletes the events of MCP after 365 days and keeps the number of calls of each workspace for each day, with no user.

When you sign out of the CLI, the event holds no more than its name, the time, your user and your workspace.

An event holds no prompt, code, title or path from a session.

### The warehouse

The client sends the bytes of each watched file to `sep.switchbak.dev` over TLS on port 443, with the checkout table, your host name, the id of your installation and the client version. The warehouse runs in an AWS account that Switchbak operates. It holds the data of your organization in a Postgres schema and role of its own. A login of another organization cannot read it.

Within your organization, the read policy decides how much of a session each member reads. The server applies it to the web app, the CLI and the API. A person is a member when one of these is true:

- The person made the organization when they logged in with GitHub.
- The person logged in with GitHub, and GitHub gives the person access to an installation of the GitHub App that your organization connected. This includes the outside collaborators of a GitHub organization. Switchbak checks this access again each time the client renews its credentials. When the access ends, the membership ends.
- A Switchbak operator enrolled the person without GitHub, for example an account for CI.

The admins of your organization see each join on the members page. An admin can remove a member, and GitHub access does not add that person again. Choose who can access the installation with that in mind.

### Who reads a session

Each member has one role: Contributor, Admin or Auditor. A new member is a Contributor. An admin changes a role on the Members tab. A session reads in one of these ways. [Sessions](../guides/sessions.md) shows what each one looks like in the app.

- **Full**: the transcript, with its prompts and code, its Audit and its Receipt text.
- **Metadata**: the title, repository, branch, changed files, models, time, cost and pull request. No transcript, Audit finding or Receipt text. The app marks the session Details only, and says "The transcript is hidden".
- **Restricted**: the page says "This Session is restricted", and nothing more.

The organization setting "Let teammates read Sessions" is on by default. Only an admin changes it, on the Org tab of Settings, and each change asks for confirmation. A change applies to the sessions that exist and to new sessions. A session is attributed when a Receipt on a pull request pins it.

| Who reads                                     | Setting on | Setting off |
| --------------------------------------------- | ---------- | ----------- |
| The author of the session                     | Full       | Full        |
| An Auditor                                    | Full       | Full        |
| A member the author shared the session with   | Full       | Full        |
| A Contributor or an Admin, attributed session | Full       | No access   |
| A Contributor or an Admin, other session      | Metadata   | No access   |

- The author of a session can share it with one named member: open Permissions, the lock at the top right of the session page, and use Add people. That member reads it in full. Only the author shares a session: a member it is shared with cannot share it again. The author or an admin can remove a share.
- An admin can mark a session private, with Make private in the Danger zone of Permissions. A private session is restricted for each member except its author and the Auditors. A Receipt that pins it keeps its quotes. The mark removes the shares of the session, and the author cannot share it while it is private. When the admin removes the mark, the shares do not come back.
- An admin can read a session that the policy hides, with Read with a reason. The admin gives a reason, and the read gives full access for that one page. This is break-glass.
- [The security log](#the-security-log) records each break-glass read with its reason, each Auditor read of a transcript, each share and each removal of a share, each private mark and each erase. It also records each change that an admin makes to the organization: roles, member removals, invite links, the name, the address, auto-join, approved email domains, the read policy and the GitHub connection.
- When GitHub removes the GitHub App, the security log records GitHub as the actor, with the GitHub login of the person who removed it.
- Aggregates, such as the cost of the workspace, count every session for every member.

A person who joins a team from an organization of their own moves into the organization of the team. Their sessions of the last 24 hours go to the warehouse of the team, and the members of the team read them under the read policy. The move starts only when the person presses Approve. Their earlier organization is retired. Its other sessions stay in it, and the team cannot read them. Switchbak erases it 7 days after the move. Its Receipt links on pull requests stop opening at the move, because the earlier organization has no members. The backups that hold it expire 30 days after the erase.

### The security log

The security log records each privileged read of a session, and each change that an admin or an integration makes to the workspace. Nobody can change or remove a row. Admins and Auditors read it on the Security log tab of Settings. An Auditor sees only that tab.

Each row has the time, the person and their role, the category, the action and a detail. When GitHub makes a change, such as an owner who uninstalls the App on GitHub, the person is GitHub, with the GitHub login of the owner.

| Category     | Actions                                                                                                                                                                                                           |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Access       | Break-glass read, with its reason. Auditor read of a transcript. Transcript download                                                                                                                              |
| Sharing      | Share, Unshare, Marked private, Unmarked private, Erase                                                                                                                                                           |
| Members      | Role change, Member removed, Invite link made, Invite link revoked, Joined by invite link                                                                                                                         |
| Config       | Read policy change, CLI updates change, Client health change, Workspace renamed, Address changed, Auto-join change, Email domain approved, Email domain removed, and each upload or removal of the workspace icon |
| Integrations | GitHub connected, GitHub disconnected, GitHub installation moved here, GitHub account mismatch kept, and each change of a GitLab group, a Jira site or the read of GitHub issues                                  |

A row of Joined by invite link names the member, the link and its uses, such as `grace · Link 6f1c2a90 · 2 / 50 uses`.

To filter the log, press Filters, and choose a Person, a Category or an Agent. With an agent, type a Session id to see the rows of one session. Each filter shows as a pill above the table: press its × to remove it. Download CSV exports the rows of the filter that you set. [What the security log records](../admin/workspace-policies.md#what-the-security-log-records) shows the tab, and the row of each policy.

### The Audit Service

The warehouse sends each upload to the Audit Service, which reads the session and answers with a verdict and findings. A session that ended more than one day before you first logged in is stored and not sent, until you run `switchbak audit <path>` for it. The exception is up to five of your newest sessions that ended in the 14 days before your first login: the warehouse sends them, so that your workspace shows Audits on the first day.

The Audit Service keeps no copy of a session. It reads the session in memory, answers, and keeps only a log of progress counts and errors for 30 days. To answer, it sends the masked text of the session to TypeSafe, the provider of the Jev decision model. TypeSafe keeps that text under its default terms. Switchbak has no zero data retention agreement with TypeSafe, and an erase does not reach the copy at TypeSafe.

### Features that use Claude

Three features send part of a session to Anthropic, which runs the Claude models. All are off by default. A Switchbak operator turns each one on for a workspace:

- **Work type**: labels each session, for example as a bug fix or a feature. It sends the start of your first three prompts, the paths of the edited files, the branch names and the commit subjects.
- **Session summaries**: writes one or two sentences that help you find a session again. It sends excerpts of your prompts and of the agent's replies, with the session title, the repository, the directory, the edited files, and the tools and skills that the agent used.
- **Audit quality review**: checks how accurate the Audits of your sessions are. Switchbak asks your workspace first, and turns it on only after a written yes. Each week, a Switchbak employee copies up to 60 of your session transcripts, and any that you marked "Not right", to their computer. It sends excerpts of them, with what the Audit said, for a Claude model to check. The employee deletes the copy after the check, and Switchbak keeps only counts. You can stop it at any time.

The warehouse masks secrets in this text before it sends it, with the rules in [Secrets](#secrets). Anthropic keeps the text under its default API terms, and an erase does not reach the copy at Anthropic.

### The GitHub App

After `switchbak connect`, the Switchbak App reads the pull requests of the repositories your organization chose: their commits, changed files, reviews, head and base. It holds read access to repository contents, and uses it for two reads. It reads the files that one commit of a pull request changed, so the Files tab on `app.switchbak.dev` shows the diff of that commit. And it reads the list of file names at the head of a pull request, and keeps only the paths of `AGENTS.md` files, so the Receipt can say when an agent edited a folder without reading its `AGENTS.md`. It doesn't read those files' contents. It writes no repository contents. When a person signs in with GitHub, it can read whether that person is a member of your GitHub organization. For each pull request with a session, it writes one comment: the Receipt, which quotes the sessions behind the change, with citations. Everyone who can see the pull request can see the Receipt. The Intent quote shows only on a private repository: the comment leaves it out when the repository is public, when GitHub does not say if the repository is private, and when "Let teammates read Sessions" is off. If you make a private repository public, the Receipts already on its pull requests keep their Intent quote. The comment links to the Receipt on `app.switchbak.dev`. Only a signed-in member of your organization can open that page, on a public repository too.

The App reads no issue before your GitHub account grants it the `issues: read` permission. An owner of the account grants it on GitHub: in the install, when the App asks for it there, or later, when GitHub asks the owner to approve a new permission. Until then, your Receipts work in the same way. With the permission, Switchbak can read the issues of the repositories you chose. It can't change an issue, and it doesn't ask for your organization's list of issue types.

The warehouse keeps a copy of what it read of each pull request, with the diff, for each version of it. It masks the secrets in that copy before it stores it, with the kinds listed in [Secrets](#secrets). Copies from before this masking started aren't masked. Masking doesn't find every secret, so revoke a secret that reaches a pull request. When an admin erases a session, the copy stays.

### The GitLab connection

When an admin [connects your GitLab group](../admin/integrations/gitlab.md), Switchbak reads the projects of the group and its subgroups where your service account is a Developer. It leaves out archived projects, and projects that another group shares with yours.

For each project, Switchbak reads its path, its default branch, and whether it's private. For each merge request, it reads:

- The title, the description, the author, the state, the branches and the labels.
- The commits, with the name and email of their authors, and the diff of the changed files.
- The approvals, and the CI statuses of the newest commit. GitLab records approvals among the notes, so Switchbak reads the notes to find them, and doesn't keep what people wrote there.

Switchbak doesn't clone your repositories, and it reads no issues. It writes one note on each merge request that has a session: the Receipt. Everyone who can see the merge request can see the Receipt. The Intent quote shows only on a private project: the note leaves it out when the project is internal or public, when GitLab doesn't say, and when "Let teammates read Sessions" is off.

The warehouse keeps a copy of what it read of each merge request, with the diff, for each version of it. It masks the secrets in that copy before it stores it, with the kinds listed in [Secrets](#secrets). Copies from before this masking started aren't masked. Masking doesn't find every secret, so revoke a secret that reaches a merge request. When an admin erases a session, the copy stays.

#### Your GitLab tokens

- **The service account token** is stored encrypted, with AES-256-GCM. The key is held outside the database, so a copy of the database or a backup can't open the token. The app shows only the day the token ends.
- **The one-time personal access token** isn't stored. Switchbak uses it once, to check that its owner can connect the group and to add a webhook to each project, and an admin pastes a new one to add webhooks again. The webhook tells Switchbak when a merge request changes.

Both tokens need GitLab's `api` scope. That scope allows more than Switchbak does: with the service account token, Switchbak writes only its own notes.

When an admin disconnects your group, Switchbak deletes the stored token. The encrypted token stays in the backups until they expire. Revoke the token on GitLab to end it at once.

### The Jira connection

When an admin [connects your Jira Cloud site](../admin/integrations/jira-cloud.md), Switchbak reads the projects and issues that this admin can see in Jira, except the projects and issue types that you leave out. To learn the type of an issue, it reads an issue of a left-out type once, and keeps none of its text. It changes no issue.

For each issue, the warehouse keeps the key, the type, the status, the summary, the first paragraph of the description, the project, the parent, the sprint, the links to other issues, the security level, and the changes of status and key. It masks the secrets in that copy before it stores it, with the kinds listed in [Secrets](#secrets). Masking doesn't find every secret, so revoke a secret that reaches an issue.

It doesn't keep the assignee, the reporter, the comments or any Jira account. A mention of a person in the description becomes `@someone`. A name that a person typed in a summary or a description stays.

Members of your workspace see the issues in the app. For an issue with a Jira security level, the app shows only its key, its status and a link. The warehouse keeps the same copy of it as of any other issue. The Receipt on a pull request names the key of the issue and links to Jira, with no text of the issue. Everyone who can see the pull request can see that key.

Switchbak stores the access that Atlassian gives it encrypted, with a key held outside the database. When an admin disconnects the site, Switchbak deletes the stored access and keeps the stored issues. An admin erases those with [a purge](../admin/integrations/jira-cloud.md#purge-stored-issues). Both stay in the backups until they expire.

### Backups

A dump of the warehouse database is taken each night and kept for 30 days. An erased session stays in the backups until they expire.

## 3. Erase

### Keep a session off the server

Run `switchbak ignore <path>` before the client sends a session. The client keeps the session on your Mac and never sends it. If the server already holds part of the session, `ignore` says so. To remove that part, ask a workspace admin to erase the session.

### Who erases

A workspace admin erases a session from its page in the web app. The security log records the erase. A Switchbak operator can also erase a session. The CLI does not erase.

### What erase removes, and what stays

Erase removes one session: its bytes, its lines, its facts, its audits, its search documents, and each Receipt that quotes it, in one transaction. The server marks each file of the session as erased. A later upload of it is refused.

These stay:

- The record that an upload happened: which file, which byte range, when. The bytes are gone.
- The id of your installation, the time of its first and last upload, and the client version of the last. Switchbak counts installations with them.
- Your user and your organization. A removal by an admin, or a revoke by the operator of your organization, signs you out and keeps the record of you.
- The backups until they expire, and the Receipts already posted on GitHub or GitLab. The link of such a Receipt to `app.switchbak.dev` stops opening.
- The copy that TypeSafe keeps of what the Audit Service sent it. See [The Audit Service](#the-audit-service).
- The copy that Anthropic keeps, if your workspace uses a feature that sends it text. See [Features that use Claude](#features-that-use-claude).
- The security log row of the erase.
