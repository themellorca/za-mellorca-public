---
hub: insights
record_id: INS-338
slug: how-to-document-automations-so-they-can-survive-staff-turnover
title: How to Document Automations So They Can Survive Staff Turnover
description: Documentation that survives turnover is short, kept beside the automation and written for a specific reader. A practical format covering purpose, ownership, connections, failure handling and change history.
lead: Documentation that survives turnover is short, kept beside the automation and written for a specific reader. A practical format covering purpose, ownership, connections, failure handling and change history.
category: Automation
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Automation
sources:
  - How-to guides - Diátaxis | https://diataxis.fr/how-to-guides/
  - Change the owner of a cloud flow in Power Automate - Power Automate | https://learn.microsoft.com/en-us/power-automate/change-cloud-flow-owner
  - Power Automate coding guidelines for cloud flows - Power Automate | https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/
related:
  - How to Repair Automations Built by Someone Who Has Left | /insights/how-to-repair-automations-built-by-someone-who-has-left/
  - How to Test a Business Automation Before It Goes Live | /insights/how-to-test-a-business-automation-before-it-goes-live/
  - How to design automations that people can understand | /insights/how-to-design-automations-that-people-can-understand/
summary: Documentation that survives turnover is short, kept beside the automation and written for a specific reader. A practical format covering purpose, ownership, connections, failure handling and change history.
layout: plain
---
Most automation documentation fails in one of two ways. Either it does not exist, because the builder understood the automation and saw no need to write anything down, or it exists as a long document written at launch, stored in someone's personal drive, and never updated. In both cases, the business discovers the gap when the builder leaves and something stops working.

Documentation that survives staff turnover is not longer or more formal. It is written for a specific reader, it lives where that reader will look, and it is maintained as part of changing the automation. This article sets out a practical format and the habits that keep it current.

## Write for the person who arrives after the builder has gone

The reader to keep in mind is a capable person who has never seen this automation, who is under some pressure because something has gone wrong or needs to change, and who cannot ask the original builder. They need to answer four questions quickly: what is this for, what does it touch, what do I do when it breaks, and is it safe to change?

Documentation frameworks make a helpful distinction here. The Diátaxis framework's description of [how-to guides](https://diataxis.fr/how-to-guides/) defines them as goal-oriented directions that help a competent user accomplish a specific task, containing action rather than explanation, and linking to reference material rather than repeating it. For automation, that suggests keeping two things separate: a short reference card describing what the automation is, and a small number of task-focused procedures such as "how to rerun failed items" or "how to change the recipient list".

## The reference card: one page per automation

Each automation should have a one-page card covering:

- **Purpose:** one or two sentences in business language. "Creates the customer in the accounting package and sends the welcome pack when a deal is marked won."
- **Business owner and technical owner:** named roles, not just names, so that the card stays valid when people change.
- **Trigger:** what starts it, and how often it normally runs.
- **Systems touched:** every application it reads from or writes to, and what it does in each.
- **Connections and accounts:** which account each connection uses and where the credentials are managed. Never the credentials themselves.
- **Business rules:** the decisions it makes, written as plain statements, such as "orders above R50,000 go to the financial manager for approval".
- **Outputs relied on:** who depends on what it produces, including other automations and reports.
- **Failure handling:** what counts as failure, who is alerted, and where unprocessed work goes.
- **Location:** the platform, workspace and exact name of the automation, plus where exported versions are stored.

Our article on [why automation documentation matters](/insights/why-automation-documentation-matters/) makes the broader case; this card is the minimum that makes it practical.

## The procedures: only the tasks people actually do

Do not try to document everything. Write procedures only for the tasks that a new person is likely to need: rerunning failed items safely, pausing the automation, updating a common setting such as a recipient or threshold, reconnecting an expired connection, and restoring the previous version. Each should be a short numbered list that someone can follow while looking at the screen. Our guide to [what a system runbook should contain](/insights/what-a-system-runbook-should-contain/) covers the format for operational procedures in more depth.

## Document ownership in a way that outlasts people

Documentation cannot help if nobody can open the automation. Ownership of the automation itself is part of what must be documented and designed. Microsoft's guidance on [changing the owner of a cloud flow](https://learn.microsoft.com/en-us/power-automate/change-cloud-flow-owner) notes that when a flow owner leaves or changes roles, a new owner should be provided to ensure continuity, and describes the option of having a non-human service principal own a flow so that ownership is not tied to a user who could leave the organisation. Whatever platform you use, the documentation should record who owns each automation and how ownership would be transferred, and critical automations should not depend on one person's account.

## Keep the documentation beside the automation

Documentation stored separately from the thing it describes drifts out of date. Practical options include:

- Using the description field that most automation platforms provide for a short summary and a link to the full card.
- Naming steps inside the automation in business language, so the automation partly documents itself. Microsoft's [Power Automate coding guidelines](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/) include naming of actions, variables and connectors among their standards for maintainable flows.
- Storing cards and procedures in one shared, searchable location owned by the business, not in personal drives or chat threads.

## Update documentation as part of every change

The habit that matters most is simple: an automation change is not finished until its card is updated. Add a short change history at the bottom of each card, recording the date, what changed and why. If you already keep a change log for automations, link to it rather than duplicating it. Our article on [keeping SOPs from becoming outdated PDFs](/insights/how-to-keep-sops-from-becoming-outdated-pdfs/) describes ways to keep living documents alive.

## Test the documentation

The real test is whether someone other than the builder can use it. Once or twice a year, choose an important automation and ask a colleague who did not build it to perform one of its procedures, such as rerunning a failed item in a test setting, using only the documentation. Note where they got stuck and fix the document. Do the same thing during every staff handover: before the person leaves, the person taking over walks through each automation using the documentation while the builder watches and corrects. This is far cheaper than discovering the gaps after the builder has gone. Our guide to [designing workflows that survive staff changes](/insights/how-to-design-workflows-that-can-survive-staff-changes/) covers the process side of handovers.

## Practical next actions

1. List your automations and identify which have no documentation or only out-of-date documentation.
2. Create a one-page reference card for each business-critical automation using the headings above.
3. Write short procedures for rerunning failed items, pausing, reconnecting and restoring each critical automation.
4. Record and, where possible, move ownership of critical automations away from individual personal accounts.
5. Make updating the card a required step in every automation change, and test the documentation with a colleague twice a year.
