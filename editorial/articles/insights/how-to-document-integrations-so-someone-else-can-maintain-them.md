---
hub: insights
record_id: INS-337
slug: how-to-document-integrations-so-someone-else-can-maintain-them
title: How to Document Integrations So Someone Else Can Maintain Them
description: Most integrations are understood by one person until that person leaves. What to write down about each connection so a new developer, supplier or operations lead can keep it running.
lead: Most integrations are understood by one person until that person leaves. What to write down about each connection so a new developer, supplier or operations lead can keep it running.
category: Process Documentation
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Process Documentation
sources:
  - OPS07-BP03 Use runbooks to perform procedures - Operational Excellence Pillar | https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_ready_to_support_use_runbooks.html
  - OpenAPI Specification v3.1.0 | https://spec.openapis.org/oas/v3.1.0
  - Documentation Best Practices | https://google.github.io/styleguide/docguide/best_practices.html
related:
  - How to Keep SOPs From Becoming Outdated PDFs | /insights/how-to-keep-sops-from-becoming-outdated-pdfs/
  - When a Checklist Is Better Than an SOP | /insights/when-a-checklist-is-better-than-an-sop-for-routine-business-tasks/
  - How to Document a Workflow People Will Actually Follow | /insights/writing-down-a-workflow-so-that-it-gets-used/
summary: Most integrations are understood by one person until that person leaves. What to write down about each connection so a new developer, supplier or operations lead can keep it running.
layout: plain
---
A Pietermaritzburg agricultural supplier had six integrations connecting its online ordering portal, its accounting package, its warehouse system and two supplier price feeds. A freelance developer had built them over three years. When he took a full-time job overseas, the business hired a new firm to take over. The new firm spent the first five weeks working out what existed: which scripts ran where, which credentials they used, what each one did when something failed, and why one price feed ran at 2am while the other ran every fifteen minutes. During those weeks, two integrations broke and nobody could fix them quickly.

The integrations themselves were sound. What was missing was the information needed for someone else to look after them. Documentation is what turns an integration from a personal creation into a business asset.

## Who the documentation is for

Integration documentation has three audiences, and good documentation serves all three:

- **The operations owner** needs to know what the integration does for the business, what it looks like when it fails, and who to call.
- **The person on support** needs to know how to check whether it is working, how to restart it and how to recover failed work.
- **The next developer** needs to know how it is built, where the code and configuration live, and why it was built that way.

Write the first two parts in plain language. Only the third needs technical detail.

## The one-page integration summary

Every integration should have a short summary page that a non-technical manager can read. It should cover:

- **Purpose:** what business job the integration does, in one or two sentences.
- **Systems connected:** which systems it reads from and writes to, and which is the source of truth for each kind of data.
- **Trigger and timing:** what starts it (a schedule, an event, a user action) and how often.
- **Data moved:** the main records and fields, with a note of any personal information.
- **Business owner:** the person accountable for the integration doing its job.
- **Technical owner:** the person or supplier who maintains it, with contact details.
- **Impact if it stops:** what goes wrong, for whom, and how quickly it matters.

Our article on [why every important integration needs an owner](/insights/why-every-important-integration-needs-an-owner/) explains why the two owner fields matter most.

## The runbook: how to keep it running

The second part is a runbook. AWS's operational guidance defines a [runbook](https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_ready_to_support_use_runbooks.html) as a documented process to achieve a specific outcome, consisting of steps someone follows. It recommends that runbooks state the desired outcome, the tools and permissions required, error handling and escalation, list an owner, live in a central location and be validated by having someone else follow them. It lists as anti-patterns relying on memory, team members doing the same process differently, and letting runbooks drift out of sync with the system.

For an integration, the runbook should answer:

- How do I check that it is working? Where are the logs, dashboards or status indicators?
- What are the common failures, what do they look like, and what is the fix for each?
- How do I find and reprocess records that failed?
- How do I safely stop and restart it?
- Which credentials or certificates expire, when, and how are they renewed?
- When should I escalate, and to whom?

Our guide to [what a system runbook should contain](/insights/what-a-system-runbook-should-contain/) provides a fuller template.

## The technical record: how it is built

For the developer who comes next, record:

- Where the code, workflow definitions or configuration live, and who has access.
- Where it runs: which server, platform or integration service, and under which account.
- Which API versions it uses, and links to the external systems' API documentation.
- Field mappings between systems, including any transformations or lookups.
- Error handling: retries, timeouts, how duplicates are prevented, and where failed records go.
- Design decisions and the reasons for them, especially anything unusual.

Where an integration exposes or consumes an HTTP API, a machine-readable description helps a great deal. The [OpenAPI Specification](https://spec.openapis.org/oas/v3.1.0) exists precisely so that people and software can understand a service's capabilities without access to its source code or additional documentation. If your developer builds an API, ask for an OpenAPI description as part of the deliverable.

## Record the reasons, not only the facts

The most valuable and most often missing documentation is the reasoning. Why does the price feed run at 2am? Perhaps because the supplier's system is slow during the day, or because prices must not change while orders are being picked. Without that note, a future developer will "improve" it to run every fifteen minutes and break something. A short decisions log, with the date, the decision and the reason, prevents a great deal of accidental damage.

## Keep it current

Documentation that is wrong is worse than none, because people trust it. Google's documentation [best practices](https://google.github.io/styleguide/docguide/best_practices.html) recommend keeping a minimum viable set of fresh, accurate documents, changing documentation in the same change as the code it describes, and deleting documentation that is dead. For integrations, make updating the summary and runbook part of the definition of done for any change. If a supplier changes the integration and does not update the documentation, the change is not finished.

Our article on [why process documentation goes out of date](/insights/why-process-documentation-goes-out-of-date/) explains the common causes and how to counter them.

## Store it where the business can reach it

Documentation in a contractor's personal drive or an email attachment is not documentation the business owns. Keep it in a shared, access-controlled location that belongs to the business, alongside an inventory of all integrations. Make sure at least two people inside the business know where it is and can open it.

## Test it on someone new

The real test of integration documentation is whether someone who did not build the integration can use it. Ask a colleague or a second supplier to follow the runbook to check the integration's health and reprocess a failed record in a test environment. Every question they ask is a gap to fill.

## What the agricultural supplier changed

With the new firm, the supplier created a one-page summary and runbook for each of the six integrations, plus a shared integration inventory. Each change since has included a documentation update, checked before the invoice is paid. When a price feed failed six months later, the operations manager used the runbook to identify an expired supplier password and had it renewed the same morning, without calling anyone.

## Practical next actions

1. List every integration your business depends on and confirm who built it and who maintains it today.
2. Write a one-page summary for each, covering purpose, systems, timing, data, owners and impact if it stops.
3. Create a runbook for each critical integration covering health checks, common failures, reprocessing, restart and credential renewal.
4. Ask your developer or supplier for a technical record, including field mappings, error handling and a log of design decisions.
5. Store all integration documentation in a business-owned shared location and make documentation updates part of every change.
6. Have someone who did not build an integration follow its runbook in a test environment and fix every gap they find.
