---
hub: insights
record_id: INS-392
slug: how-to-manage-automation-dependencies
title: How to Manage Automation Dependencies
description: Every automation leans on accounts, connections, data formats and other automations. How to list those dependencies, rank them by strength, and stop one quiet change from breaking several workflows at once.
lead: Every automation leans on accounts, connections, data formats and other automations. How to list those dependencies, rank them by strength, and stop one quiet change from breaking several workflows at once.
category: Automation
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Automation
sources:
  - Architecture strategies for performing failure mode analysis - Microsoft Azure Well-Architected Framework | https://learn.microsoft.com/en-us/azure/well-architected/reliability/failure-mode-analysis
  - The Twelve-Factor App | https://12factor.net/config
related:
  - When to Retire an Automation | /insights/when-to-retire-an-automation/
  - How to Document Automations So They Can Survive Staff Turnover | /insights/how-to-document-automations-so-they-can-survive-staff-turnover/
  - Why automation projects fail after the demo | /insights/why-automations-that-worked-in-the-demo-stop-working-in-production/
summary: Every automation leans on accounts, connections, data formats and other automations. How to list those dependencies, rank them by strength, and stop one quiet change from breaking several workflows at once.
layout: plain
---
An automation looks self-contained on the screen: a trigger, a few steps, an outcome. In reality it depends on a surprising number of things it does not control. A user account whose credentials authorise the connection. An API that accepts its requests. A spreadsheet column that must keep the same name. Another automation that runs first and prepares the data. A mailbox, a webhook address, a pricing tier that allows enough runs per month.

When any of those change, the automation can fail, or worse, keep running and produce the wrong result. Managing automation dependencies means knowing what each workflow relies on, which of those reliances are fragile, and who will notice when one of them moves.

## The kinds of dependency to look for

Most automation dependencies fall into a handful of groups:

- **Identity dependencies.** The account or token that the automation uses to connect. If it belongs to a person, the automation can stop the day that person leaves or changes their password.
- **Platform dependencies.** The applications at each end and the automation tool itself, including their API versions, rate limits and plan limits.
- **Data dependencies.** Field names, formats, picklist values, folder paths and spreadsheet layouts that the automation expects.
- **Sequence dependencies.** Other automations, scheduled jobs or manual steps that must happen first.
- **Infrastructure dependencies.** Domains, email sending services, webhook endpoints and, for anything hosted locally, power and connectivity.
- **People dependencies.** The person who knows how it works and who receives its error emails.

## Strong and weak dependencies

Microsoft's Azure Well-Architected guidance on [failure mode analysis](https://learn.microsoft.com/en-us/azure/well-architected/reliability/failure-mode-analysis) offers a helpful distinction. A strong dependency is one the workflow cannot function without; if it fails, the workflow fails. A weak dependency only affects a specific feature, so the main flow can continue in a degraded state. The same guidance advises classifying dependencies this way and aligning the availability targets of strong dependencies with the targets of the workflow itself.

For a small business, this becomes a practical question per automation: if this thing breaks, does the whole workflow stop, or do we lose a nice-to-have? An order-to-invoice automation has a strong dependency on the accounting system's API. Its dependency on the Slack notification at the end is weak. You should know which is which, because they deserve different levels of attention.

## Build a dependency register

You do not need specialist software. Extend your automation inventory, or start one, with a few columns per automation:

- Systems it reads from and writes to.
- The account or credential each connection uses, and who owns that account.
- Fields, files or formats it relies on.
- Other automations or jobs that must run before or after it.
- Which dependencies are strong and which are weak.
- Where errors are reported and who reads them.

Once you have this for your important automations, sort by dependency rather than by automation. You will often find that one personal account authorises eight workflows, or that one spreadsheet is read by five automations owned by three different people. Those are your concentration risks. Our article on [connecting systems without creating a fragile web of dependencies](/insights/how-to-connect-systems-without-creating-a-fragile-web-of-dependencies/) covers the design side of this problem.

## Reduce the fragile dependencies

With the register in hand, a few changes remove most of the risk:

- **Move connections to service accounts.** Use a dedicated, business-owned account for integrations rather than an individual's login, with only the permissions it needs.
- **Protect the fields automations use.** Mark them clearly in the system, restrict who can rename or delete them, and note in their description which automations depend on them.
- **Replace spreadsheet hand-offs where they carry critical data.** A spreadsheet in the middle of an automated chain is easy to edit by accident. Our piece on [when a spreadsheet becomes infrastructure](/insights/when-a-spreadsheet-is-a-useful-tool-and-when-it-becomes-infrastructure/) covers how to tell when to move on.
- **Make sequence explicit.** If automation B needs automation A to have run, have A trigger B, or have B check that A's output exists, rather than relying on schedules that happen to line up.
- **Keep configuration separate from logic.** The [twelve-factor guidance on configuration](https://12factor.net/config), written for software teams, makes a point that applies to automation builders too: values that vary, such as credentials and endpoint addresses, should be held separately from the logic so they can be changed without rebuilding the workflow.

## Watch the dependencies, not just the automations

Most businesses monitor automations by waiting for error emails. That catches some failures, but not the ones where a dependency changes and the automation keeps running on bad assumptions. Add checks on the dependencies themselves:

- A monthly check that every connection is still authorised by the intended account.
- Alerts on plan or usage limits before they are reached.
- A note in the change process: before renaming a field, deleting a folder or changing a picklist, check the register for automations that use it.
- Vendor change notices for each platform, read by a named person.

Our guide to [knowing whether an automation actually ran](/insights/how-to-know-whether-an-automation-actually-ran/) covers the run-level monitoring that complements these dependency checks.

## A hypothetical example

Imagine a hypothetical Johannesburg property management firm with a dozen automations built over three years by two staff members and a contractor. When the contractor's engagement ended, their account was deactivated as part of normal offboarding. The next morning, rent reminders, maintenance ticket routing and the owner statement export all stopped. None of the three workflows looked related, but all were authorised through the contractor's account. A dependency register would have flagged that single point of failure in an afternoon.

Managing these dependencies is part of running [business automation](/services/business-automation/) responsibly. For broader context, see our [AI and automation](/topics/ai-and-automation/) topic.

## Practical next actions

1. List your important automations and, for each, record the systems, accounts, fields and other automations it depends on.
2. Mark each dependency as strong or weak.
3. Sort the register by dependency to find accounts, files or fields shared by many automations.
4. Move critical connections from personal accounts to business-owned service accounts with limited permissions.
5. Add a check to your change process so that fields, folders and picklists used by automations are not altered without review.
6. Schedule a monthly review of connection ownership, usage limits and vendor change notices.

## Common questions

### How many automations need a dependency register?

Start with any automation that touches money, customers or compliance. Routine convenience automations can be added later or recorded more briefly.

### What is a service account?

It is an account created for a system rather than a person, owned by the business and used only for integrations. It does not leave when an employee does.

### Can the automation platform track dependencies for us?

Some show which connections each workflow uses, which helps. They rarely show business context such as which fields matter or which automations depend on each other, so a simple register is still useful.
