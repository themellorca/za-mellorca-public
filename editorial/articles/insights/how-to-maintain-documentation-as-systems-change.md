---
hub: insights
record_id: INS-395
slug: how-to-maintain-documentation-as-systems-change
title: How to Maintain Documentation as Systems Change
description: Documentation goes stale because updating it is a separate job. Tie updates to the change process, keep pages small and owned, and check them on a schedule so the record matches the system.
lead: Documentation goes stale because updating it is a separate job. Tie updates to the change process, keep pages small and owned, and check them on a schedule so the record matches the system.
category: Process Documentation
published_date: 2026-12-27
updated_date: 2026-12-27
eyebrow: Process Documentation
sources:
  - Docs as code | https://www.writethedocs.org/guide/docs-as-code/
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
  - Google SRE - Blameless Postmortem for System Resilience | https://sre.google/sre-book/postmortem-culture/
related:
  - Why Process Documentation Goes Out of Date | /insights/why-process-documentation-goes-out-of-date/
  - How to Document the Reason Behind a System Decision | /insights/how-to-document-the-reason-behind-a-system-decision/
  - What a System Runbook Should Contain | /insights/what-a-system-runbook-should-contain/
summary: Documentation goes stale because updating it is a separate job. Tie updates to the change process, keep pages small and owned, and check them on a schedule so the record matches the system.
layout: plain
---
Most businesses have documentation that was accurate on the day it was written. A process guide for the CRM, a diagram of how orders flow into accounting, a page explaining the month-end automations. Six months later, fields have been added, an automation has been rebuilt, a new branch follows a slightly different process, and the documents describe a business that no longer exists. People stop trusting them, stop reading them, and go back to asking the one person who knows.

The problem is rarely that people are lazy. It is that updating documentation is treated as a separate task that competes with real work. The way to keep documentation current is to make updating it part of how change happens.

## Treat documentation as part of the change

Software teams have a useful idea called docs as code. The [Write the Docs guide](https://www.writethedocs.org/guide/docs-as-code/) describes it as writing documentation with the same tools and workflows used for the software itself, so that writers and developers share ownership. One benefit it highlights is that teams can block a change from being merged until the documentation is updated, so features are documented while they are fresh.

Most small businesses do not use version control for their processes, but the principle translates directly. A change to a system is not finished until the documentation that describes it is updated. If you already keep a change log, add one column: "documentation updated". If the answer is no, the change is still open.

## Know which documents each system has

You cannot update what you cannot find. For each important system, list the documents that describe it: user guides, runbooks, integration notes, process maps, training material, and any pages on the intranet or shared drive. Link them from your application inventory. When a change is logged against a system, the person making it can see at a glance which documents might be affected.

This is also a good moment to remove duplicates. Three versions of the same process guide guarantee that at least two are wrong.

## Keep pages small and specific

Large documents decay fastest because every change touches some part of them and nobody wants to edit a 40-page manual. Smaller, focused pages are easier to keep current:

- One page per process or automation, not one per department.
- Reference information, such as field definitions or contact lists, kept separately from procedures so it can be updated without rewriting steps.
- Screenshots used sparingly, since they go out of date with every interface change. Describe the step in words and add an image only where it truly helps.

Our article on [keeping SOPs from becoming outdated PDFs](/insights/how-to-keep-sops-from-becoming-outdated-pdfs/) covers formats that are easier to maintain.

## Give every page an owner and a date

Each page should show who owns it and when it was last checked. The owner is not necessarily the person who wrote it, but the person who is responsible for its accuracy, usually the process or system owner. A visible "last reviewed" date tells readers how far to trust it and tells owners which pages are due for attention.

Ownership also helps when people leave. Part of any handover should be reassigning the documents they owned.

## Review on a schedule, proportionate to risk

Even with good habits, some changes slip through. A regular review catches them. Tie the frequency to how critical the system is and how often it changes:

- Critical systems and anything involving money, customers or personal information: check quarterly.
- Important internal processes: check twice a year.
- Stable, low-risk reference material: check annually.

A review does not mean rewriting. It means reading the page against the live system and fixing what is wrong. A quick test is to ask someone unfamiliar with the process to follow the document and note where they get stuck.

In South Africa, accurate records of how personal information is handled also support the duty in [section 19 of POPIA](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/) to maintain safeguards and regularly verify that they are effectively implemented. Documentation that matches reality is part of being able to show that.

## Capture the reasons, not just the steps

Steps tell people what to do. Reasons tell them what not to break. When a system is configured a certain way for a reason, such as a validation rule that exists because of a past billing error, record that reason next to the setting. It prevents a future administrator from "simplifying" it away. Our article on [why documentation is part of the business system](/insights/why-documentation-is-part-of-the-business-system-not-an-add-on/) explains why this matters.

## Use incidents as a prompt

Every incident is a chance to check the documentation. If the person fixing a problem had to work something out that was not written down, add it. If they followed the runbook and it was wrong, correct it. Google's chapter on [postmortem culture](https://sre.google/sre-book/postmortem-culture/) treats follow-up actions as a core part of learning from incidents; updating documentation should be one of the standard follow-ups.

## A hypothetical example

Consider a hypothetical Port Elizabeth engineering supplier with a 30-page operations manual written during its last system upgrade. After two years, staff ignored it. The operations manager split it into 18 short pages, assigned each to a named owner, added "last reviewed" dates and linked each page from the relevant system in their inventory. They added a "docs updated?" check to the change log. Within a quarter, the most-used pages were current and new staff were onboarding from the documents rather than from shadowing.

Keeping documentation current is a practical part of [managed digital operations](/services/managed-digital-operations/) and one of the best defences covered in our [resilience and key-person risk](/topics/resilience-and-key-person-risk/) topic.

## Practical next actions

1. Add a "documentation updated" check to your change process, and treat changes as open until it is done.
2. List the documents that describe each important system and link them from your application inventory.
3. Split large manuals into small, focused pages and remove duplicate versions.
4. Give every page a named owner and a visible last-reviewed date.
5. Set review frequencies by risk, and test pages by having someone unfamiliar follow them.
6. Make documentation updates a standard follow-up after every incident.

## Common questions

### What tool should we use for documentation?

Use whatever your team already opens daily, such as a shared drive, intranet or wiki. Consistency and ownership matter more than the tool.

### How detailed should system documentation be?

Detailed enough that a capable person who did not build the system could operate and troubleshoot it. Record reasons for unusual settings as well as the steps.

### Who should update documentation after a change?

The person who made the change should update it, and the page owner should check it. Making it part of the change avoids it becoming a separate chore.
