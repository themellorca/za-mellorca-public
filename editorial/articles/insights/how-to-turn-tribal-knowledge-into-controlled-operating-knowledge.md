---
hub: insights
record_id: INS-347
slug: how-to-turn-tribal-knowledge-into-controlled-operating-knowledge
title: How to Turn Tribal Knowledge Into Controlled Operating Knowledge
description: Writing knowledge down is only half the job. Learn how to give captured know-how an owner, a status, a single home and a review cycle so people can trust and act on it.
lead: Writing knowledge down is only half the job. Learn how to give captured know-how an owner, a status, a single home and a review cycle so people can trust and act on it.
category: Process Documentation
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: Process Documentation
sources:
  - Technique 5.2: KCS Article State | https://library.serviceinnovation.org/KCS/Knowledge-Centered_Success_Practices_Guide/301-Evolve_Loop/Practice_5_Content_Health/Technique_5.2
  - Google SRE Onboarding Guide with a Suggested Learning Path | https://sre.google/sre-book/accelerating-sre-on-call/
related:
  - How to Keep SOPs From Becoming Outdated PDFs | /insights/how-to-keep-sops-from-becoming-outdated-pdfs/
  - How to Document Exceptions, Not Just the Happy Path | /insights/how-to-document-exceptions-not-just-the-happy-path/
  - When a Checklist Is Better Than an SOP | /insights/when-a-checklist-is-better-than-an-sop-for-routine-business-tasks/
summary: Writing knowledge down is only half the job. Learn how to give captured know-how an owner, a status, a single home and a review cycle so people can trust and act on it.
layout: plain
---
Tribal knowledge becomes controlled operating knowledge when every piece of it has four things: one agreed home, a named owner, a visible status that tells the reader how far to trust it, and a rule for how it changes. Capturing know-how in writing is the first step, but uncontrolled notes soon become a second kind of tribal knowledge, where only the people who wrote them know which ones are still right.

Most businesses that have tried to document their work will recognise the result. There is a shared folder with three versions of the month-end checklist, a WhatsApp group where someone posted the new courier cut-off times, a notebook on the dispatch desk, and a wiki page last edited by someone who left in 2023. The knowledge exists. Nobody can tell which version to follow.

## What "controlled" means in plain terms

Control does not mean bureaucracy. It means that a person reading a procedure can answer five questions in seconds: is this the current version, who is responsible for it, has it been checked, who is allowed to change it, and when was it last confirmed? Without those answers, people fall back on asking the expert, and the business is back where it started.

Capturing the knowledge in the first place, through shadowing, walkthroughs and handover sessions, is covered in [how to move operational knowledge out of people's heads](/insights/how-to-move-operational-knowledge-out-of-peoples-heads/). This article is about what happens next.

## 1. Give knowledge a status, not just a location

The most useful control is a status on every document that tells the reader how much to trust it. The Knowledge-Centered Service practices published by the Consortium for Service Innovation describe this as [article state](https://library.serviceinnovation.org/KCS/Knowledge-Centered_Success_Practices_Guide/301-Evolve_Loop/Practice_5_Content_Health/Technique_5.2). An article's confidence can be Work in Progress, Not Validated, Validated or Archived. Validated means it is considered complete and reusable; Archived removes it from search without deleting it. The same guidance separates audience (who can see it) from governance (who can change it).

A small business can borrow this directly with three or four labels:

- **Draft:** captured but not yet checked by anyone who does the work. Useful as a hint, not an instruction.
- **Checked:** a person who does the task has followed it and confirmed it works.
- **Controlled:** checked, and also signed off by the owner because it covers money, personal information, safety or a legal obligation.
- **Retired:** no longer current, kept for reference, and clearly marked so nobody follows it by accident.

The status goes at the top of the page, with the owner and the date it was last confirmed. That single line removes most of the guesswork.

## 2. Decide which knowledge needs tight control

Not all knowledge needs the same handling. KCS distinguishes experience-based governance, where many people can create and improve articles, from compliance-based governance, where only designated people can change content covering policy, regulatory or legal matters. That split works well outside service desks too.

Keep most operating knowledge open. Anyone who does the work should be able to correct the courier cut-off times or add a screenshot. Reserve tight control for a short list: payment and bank detail changes, payroll steps, tax submissions and SARS-related record keeping, handling of personal information under POPIA, health and safety steps, and anything a customer contract depends on. For those, changes go through the owner, and the previous version is kept.

## 3. Put everything in one home

Controlled knowledge has one authoritative location. It can be a wiki, a shared drive with a clear folder structure, or the help section of the system the team already uses. What matters is that there is only one place, and that copies elsewhere point back to it rather than duplicating it.

This means making some deliberate rules. Chat groups are for notices, not for the procedure itself: "Courier cut-off has changed, procedure updated, see link." Printed copies on the warehouse wall carry the date and status, and the owner replaces them when the source changes. Personal notebooks are fine for learning, but not as the reference anyone else relies on.

## 4. Name an owner for each area, not each document

Ownership works best when it follows areas of work. One person owns everything about debtors, another owns dispatch, another owns the website. The owner does not have to write every page. Their job is to decide disputes about what is correct, approve changes to controlled pages, and make sure reviews happen. Where owners are missing or have left, the knowledge risk is exactly the one described in [key-person dependency is a systems problem](/insights/key-person-dependency-is-a-systems-problem/).

## 5. Make change part of the work

Knowledge goes out of date quietly. Google's site reliability engineering book, in its chapter on [bringing new engineers on call](https://sre.google/sre-book/accelerating-sre-on-call/), notes that in a rapidly changing environment documentation falls out of date quickly. It also observes that experienced staff keep the current state of things in their heads, so stale documents hurt newer people most. One approach it describes is giving newcomers the job of overhauling the most outdated sections, with each revision peer-reviewed by named senior experts.

That pattern suits small teams well. New staff follow the procedures most literally, so they find the errors. Make it normal for them to flag or correct what does not work, and have the area owner confirm the change. Two simple triggers keep things current:

- **Change in the work:** when a system, supplier, form or rule changes, the person making the change updates the knowledge or tells the owner the same day.
- **Use:** when someone follows a page and it is wrong, they fix it (if open) or flag it (if controlled). A page that worked is reconfirmed by that use.

A light scheduled review, quarterly for controlled pages and yearly for the rest, catches what the triggers miss.

## A hypothetical example

Consider a hypothetical Pretoria engineering supplies firm whose stores manager of 18 years is retiring. Over two months the team captures how goods received are checked, how back orders are handled and how the annual stock count is run. At first, the result is 40 documents in a shared folder. Within weeks, people are asking which one is current.

The firm then applies controls. Each area gets an owner. Every page gets a status line at the top. The annual stock count and the supplier credit note process are marked Controlled, because they affect the financial statements, and only the finance manager can approve changes. Everything else is open to the stores team. A new stores clerk, following the goods-received page in her second week, finds that it still mentions a scanner that was replaced; she corrects it, and the owner confirms the change. Six months after the retirement, the team rarely needs to phone the former manager.

For a wider view of how this fits into operating resilience, see our [resilience and key-person risk](/topics/resilience-and-key-person-risk/) topic, or our [digital operations improvement service](/services/digital-operations-improvement/) if you want help setting it up.

## Practical next actions

1. List the areas of work your business depends on and name one owner for each.
2. Choose one home for operating knowledge and move or link every existing procedure there, retiring duplicates.
3. Add a status line to every page: status, owner and date last confirmed.
4. Mark the short list of pages that need tight control, such as payments, payroll, personal information and tax records, and restrict who can change them.
5. Agree the two change triggers, a change in the work and an error found in use, and tell staff how to fix or flag a page.
6. Set review dates: quarterly for controlled pages and yearly for everything else.

## Common questions

### Is this the same as ISO-style document control?

It borrows the same ideas, such as status, ownership and controlled changes, but applies them lightly. Most operating knowledge stays open for anyone to improve, and only a short list of high-risk pages is tightly controlled.

### Who should be allowed to edit procedures?

For most pages, anyone who does the work, because they find the errors first. For pages covering money, personal information, legal obligations or safety, limit changes to the area owner and keep the previous version.

### How do we stop chat groups becoming the real manual?

Use chat for notices that point to the updated page, not for the procedure itself. When someone posts a new rule in chat, the area owner moves it into the controlled page and replies with the link.
