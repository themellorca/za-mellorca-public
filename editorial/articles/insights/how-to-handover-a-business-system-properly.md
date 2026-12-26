---
hub: insights
record_id: INS-342
slug: how-to-handover-a-business-system-properly
title: How to Handover a Business System Properly
description: An eight-step sequence for passing a business system from one owner to another: inventory, access, written know-how, side-by-side work, role reversal, supported running and formal close.
lead: An eight-step sequence for passing a business system from one owner to another: inventory, access, written know-how, side-by-side work, role reversal, supported running and formal close.
category: Systems Implementation
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: Systems Implementation
sources:
  - Knowledge and Skills: Generation, Transfer and Sharing - Guidance Note (HTML) | https://www.gov.uk/government/publications/the-consultancy-playbook/knowledge-and-skills-generation-transfer-and-sharing-guidance-note-html
  - OPS11-BP04 Perform knowledge management - Operational Excellence Pillar | https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_evolve_ops_knowledge_management.html
related:
  - How to Migrate Systems in Stages | /insights/how-to-migrate-systems-in-stages/
  - Why Big-Bang System Replacements Are Risky | /insights/why-big-bang-system-replacements-are-risky/
  - How to scope a systems implementation properly | /insights/how-to-scope-a-systems-implementation-properly-before-you-sign/
summary: An eight-step sequence for passing a business system from one owner to another: inventory, access, written know-how, side-by-side work, role reversal, supported running and formal close.
layout: plain
---
To hand over a business system properly, treat it as a short project with a start date, a named receiver and a planned sequence: inventory what is being handed over, transfer access, write down the explicit knowledge, transfer the tacit knowledge by working side by side, let the receiver run the system while the giver watches, then close the handover formally with a list of open issues. Done this way, a handover takes weeks rather than a farewell afternoon, and the new owner can run the system without calling the old one.

Handovers happen more often than most businesses plan for. A project team finishes an implementation and passes the system to operations. A contractor's engagement ends. The staff member who looked after the CRM resigns, or moves to another role. In each case the risk is the same: the person leaving knows things the person staying does not, and the gap only shows up weeks later when something unusual happens.

## Step 1: Decide who receives the system, and when

A handover needs a named receiver, not a team or a department. That person will own the system after the handover date, so they must have the time and authority to do it. Agree the handover period and the date on which responsibility formally changes. If the person handing over is leaving the business, work backwards from their last day and start as early as possible; the final week is the worst time to learn anything.

Agree, too, how long the giver will remain available for questions after the handover date, and in what form: a fixed number of hours, a weekly check-in, or email only.

## Step 2: Inventory everything that is moving

Before transferring knowledge, list what is actually being handed over. For most business systems this includes:

- The system itself, its modules, add-ons and any connected tools or integrations.
- Scheduled tasks, automations, reports and exports that run on their own.
- Administrator and service accounts, licences and renewal dates.
- Supplier and support contacts, contract references and escalation routes.
- Recurring duties, such as month-end processes, user access reviews and data clean-ups.
- Known problems, workarounds and pending changes.

The inventory is often the most revealing part of the exercise. Givers regularly discover duties they perform from habit and never thought of as part of the role. Our guide to [identifying the systems your business actually depends on](/insights/how-to-identify-the-systems-your-business-actually-depends-on/) helps if the list is hard to pin down.

## Step 3: Move access first

Transfer administrator access, credentials and supplier relationships early, not on the last day. The receiver should log in with their own accounts, update recovery email addresses and phone numbers, and confirm with each supplier that they are now an authorised contact. Store shared credentials in the business's password manager. Leave the giver's access in place until the handover closes, then remove or reduce it as part of the final step.

## Step 4: Write down the explicit knowledge

The UK government's guidance on [knowledge and skills transfer](https://www.gov.uk/government/publications/the-consultancy-playbook/knowledge-and-skills-generation-transfer-and-sharing-guidance-note-html) distinguishes codified knowledge, such as documents, manuals, process maps and handover notes, from skills that are learnt from others through mentoring, shadowing and on-the-job learning. Both are needed, and the codified part comes first because it gives the side-by-side sessions something to work from.

Ask the giver to produce, or update, short documents covering what the system does and for whom, how data flows in and out, the routine tasks with their steps, what to do when the most likely failures happen, and the reasons behind any unusual settings. Do not ask for a comprehensive manual. Ask for what a competent colleague would need in their first month.

Put everything in the business's central knowledge store. AWS's guidance on [knowledge management](https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_evolve_ops_knowledge_management.html) names personal notes kept on individual machines as a common anti-pattern, and recommends a central, searchable repository with clear ways to add, update and archive information. A handover is the moment to move knowledge out of private folders and inboxes for good.

## Step 5: Transfer the tacit knowledge by working together

Documents do not capture judgement: which warnings can be ignored, which customers need special handling, how long a supplier usually takes to respond. That kind of knowledge transfers through shared work. Schedule sessions in which the giver performs real tasks while the receiver watches and asks questions. Time these to coincide with genuine events where possible, such as a month-end run, a supplier update or a user request, rather than demonstrations on quiet days.

The government guidance also stresses that transfer should happen throughout an engagement, not only at the end. In a handover, that means spreading sessions across the whole period, with time for the receiver to try things alone in between.

## Step 6: Reverse the roles

Midway through the handover period, swap places. The receiver performs the tasks, using the documentation, while the giver watches without stepping in unless something is about to go wrong. Every time the receiver hesitates or asks a question, note it: each one marks a gap in the documentation or the training. Update the documents straight away, while both people are in the room.

This step is the one most often skipped, and the one that most reliably exposes what has not been transferred.

## Step 7: Run a supported period

After the receiver has taken over day-to-day operation, keep the giver available for an agreed support period. The receiver handles everything first and only escalates when they are stuck. Keep a simple log of escalations and what they were about, because it tells you which areas still need documenting or training.

## Step 8: Close the handover formally

End with a short meeting and a written note that records the date accountability changed, confirms that access and supplier contacts have moved, lists any open issues and who owns them, and states what support the giver will still provide. Then remove or reduce the giver's access. A handover that never formally closes tends to drift, with the old owner still receiving calls months later.

What "done" should look like, and how to test it, is a separate question from how to get there; it deserves its own acceptance criteria. Handover after a new implementation also overlaps with the risks described in [why technology implementations fail after go-live](/insights/why-technology-implementations-fail-after-go-live/). If you are bringing in a new system and want the transfer to operations planned from the start, our [systems implementation and integration](/services/systems-implementation-integration/) service builds it into the project. Wider reading on continuity is on the [resilience and key-person risk](/topics/resilience-and-key-person-risk/) topic page.

## Practical next actions

1. Name the receiver, agree the handover period and set the date on which responsibility formally changes.
2. Build the inventory of systems, accounts, scheduled jobs, suppliers, recurring duties and known issues being handed over.
3. Transfer administrator access and supplier contacts in the first week, using the business's password manager.
4. Have the giver write short documents for routine tasks, likely failures and unusual settings, stored in the central knowledge store.
5. Schedule side-by-side sessions on real tasks, then reverse roles and fix every gap the receiver finds.
6. Close with a written handover note, an open-issues list and a reduction of the giver's access.

## Common questions

### How long should a system handover take?

Long enough for the receiver to perform the main recurring tasks at least once with the giver watching. For many business systems that means covering a full monthly cycle, so plan for several weeks rather than days.

### What if the person leaving has only a few days left?

Prioritise access transfer and a written list of recurring duties, known problems and supplier contacts. Then agree paid availability for questions after they leave, because side-by-side learning cannot be compressed into a few days.

### Who should write the handover documentation?

The person handing over, because they hold the knowledge, but the receiver should test and correct it. Documentation that has been used by the receiver is far more reliable than documentation that has only been read.
