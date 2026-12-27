---
hub: insights
record_id: INS-375
slug: what-a-successful-systems-handover-looks-like
title: What a Successful Systems Handover Looks Like
description: Eight signs that a system has truly changed hands, with a test for each, plus warning signs that the old owner is still quietly holding things together.
lead: Eight signs that a system has truly changed hands, with a test for each, plus warning signs that the old owner is still quietly holding things together.
category: Systems Implementation
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Systems Implementation
sources:
  - OPS07-BP02 Ensure a consistent review of operational readiness - Operational Excellence Pillar | https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_ready_to_support_const_orr.html
  - OPS07-BP01 Ensure personnel capability - Operational Excellence Pillar | https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_ready_to_support_personnel_capability.html
  - How the live phase works | https://www.gov.uk/service-manual/agile-delivery/how-the-live-phase-works
related:
  - How to Handover a Business System Properly | /insights/how-to-handover-a-business-system-properly/
  - How to Measure System Adoption | /insights/how-to-measure-system-adoption/
  - How to Measure Whether a New System Is Actually Adopted | /insights/how-to-measure-whether-a-new-system-is-actually-adopted/
summary: Eight signs that a system has truly changed hands, with a test for each, plus warning signs that the old owner is still quietly holding things together.
layout: plain
---
A successful systems handover looks like this: a named owner has accepted accountability in writing, the people now running the system have already operated it through a full business cycle without the builder's help, they can recover from the most likely failures on their own, there is enough trained cover for leave and illness, every account belongs to the business, and the remaining issues are listed with owners. If any of those is missing, the system has been delivered, but it has not been handed over.

The difference matters because many businesses declare a handover complete when the implementation partner sends a final invoice, or when a departing employee clears their desk. The real test comes later, usually at month-end or during the first outage, and by then the people who could have helped have moved on. This article sets out what the end state should look like and how to check it, so you can say with evidence whether a handover has succeeded.

## Why you need acceptance criteria for a handover

Most system projects have acceptance criteria for functionality: the invoice prints correctly, the integration posts orders. Far fewer have criteria for operability: can the business run, support and recover this system without the people who built it? AWS's operational guidance treats this as a separate question. Its best practice on [operational readiness reviews](https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_ready_to_support_const_orr.html) uses a checklist to validate that a team can safely operate a workload, and lists among the common anti-patterns launching a workload without knowing whether you can operate it, and launching without the required procedures in place.

The same idea applies to a handover. Agree the criteria before the handover starts, so that both sides know what "done" means and the receiving side has the standing to say "not yet".

## Sign 1: Accountability has visibly changed hands

There is a named person who owns the system from a specific date, and they have agreed to it. Their name appears in the system documentation, on supplier records as the authorised contact, and in the business's list of systems and owners. Colleagues know to go to them, not to the previous owner. A useful test is to ask three regular users who they would contact if the system stopped working. If any of them names the old owner, the handover is incomplete.

## Sign 2: The receiver has run a full cycle alone

The new owner has completed every recurring task at least once without the giver's hands on the keyboard: the daily checks, the weekly exports, the month-end run, the user additions and removals. For systems with a quarterly or annual process, such as a VAT period close or a year-end roll-over, the procedure for that event has at least been walked through and documented, with a date in the diary for the first real run.

Evidence for this sign is simple: a list of recurring tasks with the date each was last done by the new owner.

## Sign 3: The likely failures can be handled without the builder

The receiving side can recover from the three or four most likely problems, such as a failed integration, a locked account, a stuck scheduled job or a supplier outage, using written procedures. Ideally, at least one of these has been rehearsed. If the only recovery plan is "call the developer", the business has a support arrangement, not a handover. That can be a deliberate choice, but it should be written down as such, with response times agreed.

## Sign 4: There is enough trained cover

One trained person is a single point of failure. AWS's best practice on [personnel capability](https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_ready_to_support_personnel_capability.html) asks for enough trained people to support normal operation and troubleshoot incidents, with enough depth to cover on-call duties and time off. Its anti-patterns include deploying a workload without team members trained to operate it, and not having enough people to cover leave.

In a small business, "enough" may simply mean a second person who can perform the critical tasks from the documentation, and who has done so at least once. Check that the backup is real, not nominal.

## Sign 5: The business owns everything it needs

Every subscription, domain, administrator account, code repository and integration platform is registered to the business, with recovery details pointing to people who still work there. Credentials are in the business's password manager. The departing person's or contractor's access has been removed or reduced to what is still agreed. Licence renewal dates sit in someone's calendar.

## Sign 6: The documentation has been used, not just written

Documentation exists for what the system does, how data flows, routine tasks, likely failures and the reasons behind unusual settings. More importantly, the receiver has used it to do real work and corrected it where it was wrong. It lives in the business's central knowledge store, not in a project folder that will be archived. Our article on [why documentation is part of the business system](/insights/why-documentation-is-part-of-the-business-system-not-an-add-on/) explains why untested documents cannot carry this weight.

## Sign 7: Open issues are listed and owned

No handover is perfect. A successful one ends with a short written list of known defects, pending changes and risks, each with an owner and an agreed next step. Problems that are known and owned are manageable. Problems that only the departing person knew about are not.

## Sign 8: Ongoing improvement has a home

Systems keep changing after handover: new users, supplier updates, new reports. GOV.UK's guidance on [how the live phase works](https://www.gov.uk/service-manual/agile-delivery/how-the-live-phase-works) notes that running a service does not necessarily mean keeping a full delivery team on it all the time, but that someone must continue to improve it, monitor it and keep supporting staff trained. A successful handover makes explicit who will make changes after the handover, how they are requested and approved, and what budget or time is set aside.

## Warning signs that a handover has not happened

- The previous owner or contractor still receives routine questions weeks later.
- Users have quietly started workarounds because "nobody knows how that part works any more".
- A recurring task was missed in the first cycle after the handover.
- Nobody can say who approves changes to the system.
- The new owner is reluctant to change anything because they do not understand the consequences.

Any one of these suggests the receiving side has custody of the system but not control of it. The fix is usually a short, targeted period of further transfer on the specific gap, not a full restart.

## Using the criteria

Turn the eight signs into a one-page checklist and agree it with both parties at the start of the handover. Review it at the midpoint and at the planned end date. Sign off only when each item is met or consciously accepted as a risk with an owner. If a system was [one your business actually depends on](/insights/how-to-identify-the-systems-your-business-actually-depends-on/), a handover that has not met these criteria should be treated as an open risk. Our [systems implementation and integration](/services/systems-implementation-integration/) work includes these acceptance criteria as part of closing a project, and more on continuity is on the [resilience and key-person risk](/topics/resilience-and-key-person-risk/) topic page.

## Practical next actions

1. Write the eight signs as a one-page acceptance checklist and agree it with the giver and receiver before any handover begins.
2. For systems handed over in the past year, ask three regular users who they would call if the system failed, and follow up on any old names.
3. Check that a second trained person has performed each critical task from the documentation at least once.
4. Confirm that every account, subscription and domain for the system belongs to the business, and remove leftover access.
5. Record open issues, pending changes and the route for future changes, each with a named owner.

## Common questions

### Can a handover succeed if the builder stays on as support?

Yes, if the support arrangement is a deliberate, written choice with agreed scope and response times. What should not happen is an informal dependency where the business cannot operate the system without calling them.

### Who decides whether the handover is complete?

The receiving owner, against criteria agreed in advance. The giver can confirm their tasks are done, but only the receiver can confirm they are able to run the system.

### What if we cannot meet every sign before the person leaves?

Record each unmet item as an open risk with an owner and a plan, such as paid follow-up time or extra documentation. A known gap with a plan is far safer than an assumed handover.
