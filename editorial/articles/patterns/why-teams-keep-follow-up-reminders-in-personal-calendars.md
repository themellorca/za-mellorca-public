---
hub: patterns
record_id: PAT-320
slug: why-teams-keep-follow-up-reminders-in-personal-calendars
title: Why Teams Keep Follow-Up Reminders in Their Personal Calendars
description: Calendar entries saying 'chase supplier' or 'check client replied' show that the workflow cannot see when work is waiting on someone. Follow-up becomes a personal memory task.
lead: Calendar entries saying 'chase supplier' or 'check client replied' show that the workflow cannot see when work is waiting on someone. Follow-up becomes a personal memory task.
category: Approvals, Handoffs & Bottlenecks
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: Approvals, Handoffs & Bottlenecks
pattern_family: Approvals, Handoffs & Bottlenecks
observable_condition: Staff keep calendar entries, flagged emails and notes to remember to chase clients, suppliers and colleagues, and nobody else can see what is waiting.
primary_identification: Missing waiting states: the workflow records work but not dependencies, due replies or escalation rules, so follow-up depends on personal memory.
commercial_value_dimensions: Cycle time, customer response, coordinator capacity and continuity when staff are away
sources:
  - Checking your browser - reCAPTCHA | https://pmc.ncbi.nlm.nih.gov/articles/PMC3809757
  - Known issues - Power Automate | https://learn.microsoft.com/en-us/power-automate/approvals-known-issues
related:
  - When Status Meetings Exist Because the Workflow Is Invisible | /patterns/when-status-meetings-exist-because-the-workflow-is-invisible/
  - When “I Thought You Had It” Becomes an Operating Model | /patterns/when-i-thought-you-had-it-becomes-an-operating-model/
  - How to Recognise a Workflow That Needs Orchestration | /patterns/how-to-recognise-a-workflow-that-needs-orchestration/
summary: Calendar entries saying 'chase supplier' or 'check client replied' show that the workflow cannot see when work is waiting on someone. Follow-up becomes a personal memory task.
layout: plain
---
## Observable condition

A clearing and forwarding agency in Durban runs about forty staff across import, export and transport coordination. Every shipment file depends on things the agency does not control: a commercial invoice from the client, a packing list from a supplier overseas, a release from the authorities, a truck booking confirmed by a haulier. The shipment system records the file, the container and the charges. It has no field for "waiting on the client since Monday".

So the coordinators have built their own system. Open any of their Outlook calendars and you will find dozens of fifteen-minute entries: "Chase Bayside for invoice", "Check haulier confirmed", "Follow up release ref 4471". When a coordinator is on leave, the reminders go on leave too. When a client phones to ask why their goods are still at the port, the answer is often sitting in someone's calendar for Thursday.

## Realisation

The calendar reminders are not a personal habit. They are a symptom. People build follow-up reminders into their own calendars when the business process has no place to record that work is waiting on someone, since when, and what should happen if the wait runs too long. The process tracks the work. It does not track the waits between pieces of work, so each person invents a private way to remember them.

Psychologists call the ability to remember to do something later prospective memory, and it is fragile. In [research on prospective memory published in Cognitive Psychology](https://pmc.ncbi.nlm.nih.gov/articles/PMC3809757), Scullin, McDaniel and Shelton describe how keeping an intention in mind matters most when it cannot be carried out immediately, for example when a phone call delays a message you meant to pass on. A follow-up is exactly that kind of delayed intention, and a busy coordinator handles dozens of them at once.

**Realisation prompt:** ask three people who coordinate work how they remember to chase things. Count how many answers involve a calendar, a notebook, a flagged email or a sticky note.

## Identification

This is a pattern of missing waiting states. The visible symptom is private reminder systems: calendar entries, flagged emails, notebooks and phone alarms that carry the real follow-up logic of the business. The common assumption is that these are signs of a conscientious team. The structural cause is that the workflow has no designed state for "blocked on someone else", no due date on the dependency and no rule for what happens when it is late, so the responsibility for remembering falls to individuals.

It differs from [the process that only works because someone remembers](/patterns/the-business-process-that-only-works-because-someone-remembers/), which is about whole procedures carried in people's heads. Here the procedure may be well documented. What is missing is the system's memory of open dependencies, the in-between moments when the next move belongs to a client, a supplier or another team.

## Diagnosis

- **No status for waiting.** Records show "open" or "closed", but not who the work is waiting on, so blocked items look the same as items nobody has started.
- **Dependencies without dates.** Requests to clients, suppliers or colleagues are sent by email with no expected reply date stored anywhere the team can see.
- **Follow-up owned by a person, not a role.** The coordinator who sent the request is the only one who knows it is outstanding.
- **Escalation by instinct.** When to escalate a late reply depends on how worried the individual feels, not on an agreed rule.
- **Managers cannot see the backlog of waits.** There is no view of everything currently stuck and why, so the first sign of trouble is a customer complaint.

## Commercial impact

The commercial value at stake is cycle time, customer response and capacity. Every missed or late follow-up adds days to a job. In logistics that can mean storage charges and demurrage; in professional services it can mean a deadline missed because a client document never arrived and nobody chased it in time.

Customer response suffers because the answer to "where is my order?" lives in a private calendar. Whoever takes the call has to find the right coordinator, who then has to look up their own reminders. That is slow, and it is impossible when the coordinator is away.

Capacity is quietly consumed. Coordinators spend a share of every day creating, moving and acting on reminders, and they carry the mental load of open loops. That is skilled time spent being the business's memory rather than solving problems. When someone resigns, their reminders leave with them, and the gaps surface weeks later as late jobs and unhappy clients.

## Common misidentification

The first misreading is that the team just needs better personal organisation or a shared task app. A shared list helps visibility but still relies on someone manually creating and closing each reminder.

The second is to praise the coordinators who never drop a follow-up and treat their method as best practice. Their reliability is real, but it is personal and does not transfer.

The third is to blame clients and suppliers for slow replies. External parties will always be slow sometimes. The question is whether the business notices and acts on the delay on time, every time.

## Possibility

The possibility is to move follow-up logic out of individual calendars and into the workflow itself. When a request goes out, the record changes to a waiting state that names who it is waiting on and when a reply is due. The system, not a person, raises the reminder, sends a polite chase to the external party where appropriate, and escalates when an agreed limit passes.

This needs design, not just a tool. Workflow software has its own limits on waiting. Microsoft's documentation on [known issues with approvals in Power Automate](https://learn.microsoft.com/en-us/power-automate/approvals-known-issues) notes that an approval flow can wait for 28 days before the flow fails, and that the approval can then sit abandoned in the action centre with no flow waiting on it. Waits need explicit timeouts, reminders and escalation paths, decided by the business, or the automated version will drop follow-ups just as quietly as a forgotten calendar entry.

## Intervention

Collect the reminders. Ask coordinators to export or list a fortnight of follow-up entries from their calendars and inboxes. Group them by what is being waited on: client documents, supplier confirmations, internal approvals, third-party releases.

For each group, define a waiting state in the main system, the expected response time, the first reminder, the second reminder and the point of escalation. Decide which chases can be sent automatically and which need a person.

Build a shared view that shows every open wait, its age and its owner role. Review it in daily stand-ups instead of asking each person what they are chasing.

Then retire the private reminders for those cases and check after a month whether follow-ups are being missed. Keep refining the response times until escalations are rare and meaningful.

## Practical next actions

1. Ask each coordinator to list the follow-up reminders they currently keep outside the main system.
2. Group the reminders by type of dependency and count how many are open at any time.
3. Add a waiting status, a "waiting on" field and an expected reply date to the records that need them.
4. Agree reminder and escalation timings for each type of wait, including who receives the escalation.
5. Automate the routine chases to external parties and route late items to a role, not a named person.
6. Build a daily view of all open waits by age and review it as a team.

## Common questions

### Is it a problem if staff use calendar reminders?

Not in itself. It becomes a problem when those reminders are the only record that work is waiting, because nobody else can see them and they disappear when that person is away.

### Will automated chasing annoy clients and suppliers?

It does not have to. Well-timed, polite reminders with clear references are often welcomed, and the business decides which waits get an automatic chase and which need a personal call.

### Do we need new software to fix this?

Often not. Many CRM, ticketing and job systems already support statuses, due dates and scheduled reminders. The work is mainly agreeing the waiting states and rules, then configuring what you already own.

## Diagnostic questions

- Where is the record that a client, supplier or colleague owes you something, and who can see it?
- What happens to open follow-ups when a coordinator goes on leave?
- How long does it take to list every job currently waiting on someone outside the team?
- Is there an agreed point at which a late reply is escalated, and to whom?
- How many customer complaints start with a follow-up that was not made?

## Bottom line

When teams build follow-up reminders into personal calendars, the business has outsourced its memory to individuals. Give waits a status, a due date and an escalation rule inside the workflow, and follow-ups stop depending on whose calendar they happen to sit in.

## Article summary

Private reminder systems show where a workflow cannot see that work is waiting. Designing waiting states, timed reminders and escalation into the process shortens cycle times, improves answers to customers and frees coordinators from carrying every open loop in their heads. Read more on [manual work and admin](/topics/manual-work-and-admin/), or see how our [business automation](/services/business-automation/) work builds reminders and escalations into everyday processes. If this sounds familiar, [start a conversation](/contact/) about the follow-ups your team carries today.
