---
hub: patterns
record_id: PAT-316
slug: when-status-meetings-exist-because-the-workflow-is-invisible
title: When Status Meetings Exist Because the Workflow Is Invisible
description: Recurring update meetings, status spreadsheets and check-in calls often exist only because nobody can see where work stands. The cost is senior time and late blockers.
lead: Recurring update meetings, status spreadsheets and check-in calls often exist only because nobody can see where work stands. The cost is senior time and late blockers.
category: Approvals, Handoffs & Bottlenecks
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: Approvals, Handoffs & Bottlenecks
pattern_family: Approvals, Handoffs & Bottlenecks
observable_condition: The team holds several recurring meetings and circulates update spreadsheets mainly to find out where jobs stand, with little of the time spent on decisions.
primary_identification: Invisible workflow: work status lives in people's heads and private lists, so meetings become the only place status can be seen and blockers surface on the meeting's schedule.
commercial_value_dimensions: Senior staff capacity, execution speed, time to unblock work and customer response
sources:
  - How Work About Work Gets in the Way of Real Work [2026] • Asana | https://asana.com/resources/why-work-about-work-is-bad
  - The Kanban Guide - May 2025 (latest) - Kanban Guides | https://kanbanguides.org/english/
related:
  - Why Teams Keep Follow-Up Reminders in Their Personal Calendars | /patterns/why-teams-keep-follow-up-reminders-in-personal-calendars/
  - Why Work Gets Lost at Team Boundaries | /patterns/why-work-gets-lost-at-team-boundaries/
  - When “I Thought You Had It” Becomes an Operating Model | /patterns/when-i-thought-you-had-it-becomes-an-operating-model/
summary: Recurring update meetings, status spreadsheets and check-in calls often exist only because nobody can see where work stands. The cost is senior time and late blockers.
layout: plain
---
## Observable condition

An engineering consultancy in Gqeberha with forty staff starts every Monday with a ninety-minute meeting. Each project lead walks through their jobs: what was done last week, what is waiting for the client, what is waiting for the drawing office, what is late. On Wednesday there is a shorter version for the directors. On Friday the office manager sends round a spreadsheet asking everyone to update their status column before the weekend.

Ask the project leads what the meetings are for and they will say coordination. Listen to the meetings and most of the time is spent on one question repeated forty ways: where is this, and who has it? Very little of the ninety minutes is spent deciding anything. The meeting is the only place where the state of the work becomes visible, so the business holds it three times a week.

## Realisation

The realisation is that many status meetings are not a management practice; they are a workaround. They exist because the workflow itself does not show where work is, what is blocked and what is late. People have to gather in a room and say it out loud, because there is nowhere else to look.

This kind of activity has a name. Asana's research on [work about work](https://asana.com/resources/why-work-about-work-is-bad) describes it as the activities that take time away from meaningful work, including communicating about tasks and tracking down the status of work. Its Anatomy of Work Index, based on a survey of more than ten thousand knowledge workers, found that 60% of a person's time at work is spent on work about work. Not all of that is status chasing, but status chasing is one of its most familiar forms.

**Realisation prompt:** sit in on your next status meeting and note how many minutes go to reporting where things are, compared with minutes spent making decisions.

## Identification

This is a pattern of status meetings compensating for an invisible workflow. The visible symptom is recurring meetings, update spreadsheets and "quick check-in" calls whose main content is reporting progress. The common assumption is that the team needs better communication or more discipline about updates. The structural cause is that the state of the work lives in people's heads, inboxes and private lists, so the only way to see it is to ask.

It overlaps with [why decision-makers keep asking for status updates](/patterns/why-decision-makers-keep-asking-for-status-updates/), which looks at the same gap from the leader's side. This pattern focuses on the meeting itself: a fixed, recurring cost the whole team pays because the workflow cannot speak for itself.

## Diagnosis

- **Status lives in people.** The only reliable source for where a job stands is the person doing it.
- **Reports are assembled, not read.** Someone compiles a status spreadsheet by asking each person, and it is out of date by the time it is shared.
- **Blockers surface late.** A job that has been waiting on a client for nine days is mentioned only when its turn comes in the meeting.
- **Meetings multiply with layers.** Each level of management holds its own version of the same meeting because it cannot see the work directly.
- **No age or flow measures.** Nobody can say how long items have been in progress, so attention goes to whoever speaks loudest rather than to the oldest or most blocked work.

## Commercial impact

The commercial value at stake is capacity and execution speed. A ninety-minute weekly meeting for twelve senior people is eighteen hours of expensive time every week. Add the director meeting, the spreadsheet and the ad hoc check-in calls, and a consultancy can easily spend the equivalent of a full-time senior salary on reporting status to itself.

Speed suffers because problems are found on the meeting's schedule, not the work's. A blocker that arises on Tuesday waits until Monday to be raised. Over a project with dozens of dependencies, those delays add up to weeks.

Customer response suffers as well. When a client asks for an update between meetings, the answer requires a round of calls, and the client hears "let me find out and come back to you" instead of a confident reply.

## Common misidentification

The first misreading is that the meetings are simply too long, so the answer is a stricter agenda or a timer. A shorter meeting that serves the same purpose still exists for the wrong reason.

The second is to cancel the meetings outright. If the workflow is still invisible, status chasing moves into chat messages and corridor conversations, where it is harder to see and costs more.

The third is to buy a project tool and expect visibility to follow. A board that people update only before the meeting is just the status spreadsheet in a different place.

## Possibility

The possibility is a workflow that shows its own status. If every job is a visible item that moves through defined stages, carries its owner and shows how long it has been there, anyone can see where things stand without asking. Meetings can then be reserved for the things a board cannot do: deciding, unblocking and prioritising.

The [Kanban Guide](https://kanbanguides.org/english/) offers a compact model for this. It describes a visual board of the workflow, explicit limits on work in progress, and flow measures such as work in progress, cycle time, throughput and work item age, the time an item has been in progress. A team that can see the age of every open item knows which ones need attention before anyone convenes a meeting.

## Intervention

Start by listing what the existing status meetings are used for. Separate reporting (where things are) from deciding (what to do about it). Reporting is the part to replace.

Define the stages each piece of work passes through, from request to delivery, including waiting states like "with client" and "with drawing office". Put every live job on a shared board using those stages, with an owner on each.

Make updating the board part of doing the work, not part of preparing for the meeting. Where a system already knows the status, such as an invoice raised or a drawing approved, have it update the board automatically.

Then change the meeting. Start it from the board, look only at items that are blocked or older than an agreed age, decide what to do and finish. Many teams find a weekly ninety-minute meeting shrinks to twenty minutes, or can be replaced with a short daily review.

## Practical next actions

1. Time your next status meeting and record how much is reporting and how much is deciding.
2. Define the stages every job passes through, including waiting states.
3. Put every live job on one shared board with an owner and the date it entered its current stage.
4. Ask people to move items as the work happens, and automate updates where a system already knows the status.
5. Restructure the meeting to review only blocked and ageing items.
6. After a month, compare total meeting hours and time to raise blockers with the starting point.

## Common questions

### Are all status meetings a sign of an invisible workflow?

No. Some meetings exist to make decisions, align priorities or build relationships, and those are worth keeping. The warning sign is a meeting where most of the time goes to people reporting where things are.

### Will people actually keep a shared board up to date?

They will if the board is the place where work is assigned and reviewed, and if updating it takes seconds. Boards fail when they are an extra reporting task alongside the real system of work.

### What should a status meeting look like once the workflow is visible?

It should begin with the board and focus on exceptions: items that are blocked, older than expected or competing for the same people. Everything else can be read on the board without discussion.

## Diagnostic questions

- How many hours a week do your senior people spend in meetings that mainly report status?
- Could a new manager see where every job stands without asking anyone?
- How long does a blocker usually wait before it is raised?
- Does each layer of management hold its own version of the same update meeting?
- Can you say which open jobs have been waiting the longest?

## Bottom line

Status meetings often exist because the workflow is invisible, not because the team needs to talk. Make the work show its own status, with stages, owners and age, and meetings can shrink to the decisions only people can make. The time recovered goes back into the work itself.

## Article summary

If your team meets several times a week mainly to find out where things are, you are paying for an invisible workflow in senior time and slower responses. A visible, self-updating workflow changes that. Read more on [data, reporting and visibility](/topics/data-reporting-and-visibility/), see how waiting hides between people in [why waiting between people takes longer than the work](/patterns/why-waiting-between-people-takes-longer-than-the-work/), or see how our [digital operations improvement](/services/digital-operations-improvement/) work makes workflows visible. If this sounds familiar, [start a conversation](/contact/) about the meetings you would rather not hold.
