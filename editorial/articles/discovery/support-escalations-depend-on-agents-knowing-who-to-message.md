---
hub: discovery
record_id: DISC-179
slug: support-escalations-depend-on-agents-knowing-who-to-message
title: Escalations that depend on agents knowing who to message
description: When the route to a specialist lives in senior agents' heads and private chats, cases stall and customers go around support. How to map escalations to team queues with time limits.
lead: When the route to a specialist lives in senior agents' heads and private chats, cases stall and customers go around support. How to map escalations to team queues with time limits.
category: Customer Service & Support Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Customer Service & Support Operations
problem_domain: Customer Service & Support Operations
problem_owner: Customer service or support team lead
budget_owner: COO or customer experience director
sources:
  - What are escalation policies? - Jira Service Management Cloud - Atlassian Support | https://support.atlassian.com/jira-service-management-cloud/docs/what-are-escalation-policies/
  - About side conversations | https://support.zendesk.com/hc/en-us/articles/4408844206746-Using-side-conversations-in-tickets-Collaboration-add-on-
related:
  - Support agents keep troubleshooting notes outside the knowledge base | /discovery/support-agents-keep-troubleshooting-notes-outside-the-knowledge-base/
  - Customers have to repeat their problem after every handoff | /discovery/customers-repeat-the-same-problem-after-every-handoff/
  - Service-level timers that do not pause or restart correctly across ticket statuses | /discovery/service-level-timers-pause-and-restart-wrongly-across-ticket-statuses/
summary: When the route to a specialist lives in senior agents' heads and private chats, cases stall and customers go around support. How to map escalations to team queues with time limits.
layout: plain
---
A business software company in Pretoria supports about four hundred customers with a team of nine agents. When a customer reports that their payroll run failed, the agent on duty needs a developer who knows the payroll module. Some agents know to message Pieter directly on WhatsApp. Others post in a general team chat and hope someone answers. A new agent, three weeks into the job, assigns the ticket to the development team's shared mailbox, which nobody reads after hours. The customer, whose staff will not be paid on time, phones the managing director's mobile at seven in the evening. That call is the escalation that finally works.

The support team has an escalation process. It lives in the heads of the agents who have been there longest.

## The problem in plain language

An escalation is the moment a support case needs someone beyond the first agent: a specialist, a supervisor, a developer, a finance approver or a supplier. In many growing businesses, the route for that moment is personal knowledge. Experienced agents know who fixes what and how to reach them. Newer agents, temporary staff and outsourced first-line teams do not. The case either waits while they find out, goes to the wrong person, or is escalated by the customer going around the support team altogether.

The symptoms are cases that stall at the point of escalation, specialists who are interrupted by private messages at all hours, escalations that leave no record on the case, and customers who learn that complaining to a senior person is faster than waiting.

## What support leaders are actually trying to solve

Support managers describe this as "it depends who is on shift" or "only Thandi knows who to call for that". They want any agent, on any shift, to be able to escalate a case to the right team in the same way, with a record on the case and a clear next step if nobody responds.

## How help desk tools support escalation paths

Service management tools separate the decision about who to notify from the individual agent's memory. Atlassian's guide to [escalation policies](https://support.atlassian.com/jira-service-management-cloud/docs/what-are-escalation-policies/) describes policies that notify responders in a given order rather than alerting everyone at once. Notifications go first to whoever is on call according to the team's schedule; if the alert is still unacknowledged or open after a set time, the policy moves to the next step and notifies the next person. Routing rules decide which escalation applies when work is assigned to a team. The page also notes that some of these options, such as notifying the next person in a schedule, are only available on higher plans.

The other half of the problem is where the conversation with the specialist happens. Zendesk's article on [using side conversations in tickets](https://support.zendesk.com/hc/en-us/articles/4408844206746-Using-side-conversations-in-tickets-Collaboration-add-on-) describes spaces within a ticket where agents can talk to a specific group of people, by email, Slack, Microsoft Teams or a child ticket, to get outside help without pulling others into the main ticket. It recommends that the ticket's assignee creates these side conversations. The practical effect is that the escalation and its answers stay attached to the case, instead of disappearing into someone's private chat history.

## Why this becomes urgent

Customer churn is the trigger that brings this to the board. A key customer leaves and, in the exit conversation, describes waiting two days for someone to take their problem seriously. Looking back, the case reached the support team quickly, but the escalation went to the wrong place. Other triggers are the departure of a long-serving agent who was the informal switchboard, the introduction of an after-hours or outsourced support service, and a growing product range where no single person knows every specialist.

## The economic consequence

The most visible cost is lost customers, and lost customers in business-to-business support are usually expensive ones. There is also a labour cost: specialists are interrupted by unstructured messages, often for problems another colleague could solve, and agents spend time hunting for the right person. Senior managers become the escalation route of last resort, which takes their time and teaches customers to bypass the support team. And because escalations happen in private messages, nobody can measure how often they happen, how long they take or which product areas generate them.

## The root cause

The root cause is that escalation was never designed as part of the support process. When the team was small, everyone knew everyone, and a direct message was the fastest route. As the team grew, nobody wrote down which kinds of cases go to which team, who is responsible for answering, how quickly, and what happens when they do not. The escalation map stayed tacit, held by a few long-serving people, which makes it a key-person risk as much as a process gap. A related pattern, where senior people absorb routine escalations because there is no defined path, is described in [why executives become escalation points for routine problems](/patterns/why-executives-become-escalation-points-for-routine-problems/).

## A practical intervention

Build an escalation map. List the reasons cases are escalated today, using a sample of recent cases and interviews with senior agents. For each reason, name the receiving team, not an individual, and the response expected from them. Keep the list to the reasons that actually occur.

Give each receiving team a front door. Every team that accepts escalations needs one place to receive them: a group or queue in the help desk, a child ticket, or an on-call rotation for urgent issues. Retire private messages as an escalation route.

Add a time limit and a next step. Agree how long an escalation can wait without acknowledgement before it moves to a named backup or team lead. For urgent categories outside office hours, use an on-call schedule rather than a person's personal mobile number.

Keep the conversation on the case. Use side conversations, linked tickets or internal notes so the question, the answer and the decision are visible to the next agent who opens the case.

Review escalations monthly. Report on escalations by reason, receiving team and time to acknowledgement. Reasons that come up often may need a knowledge article or a change in first-line permissions rather than more escalations. The broader approach to designing these routes is set out in [how to design better escalation paths for business systems](/insights/how-to-design-better-escalation-paths-for-business-systems/).

## Diagnostic questions

- Could a new agent, on their first day, escalate a failed payroll run to the right team without asking a colleague?
- How many escalations last month happened in private chat rather than in the help desk?
- What happens when an escalation is not acknowledged within an hour?
- Which customers have contacted a senior manager directly because support was too slow?
- If your most experienced agent left tomorrow, which escalation routes would leave with them?

## What good looks like

Every agent escalates the same way, using a short map of reasons and receiving teams. Escalations arrive in each team's queue or on-call rotation, not in personal messages. Each escalation has an acknowledgement target and a backup, and the conversation stays on the case. Monthly reporting shows which reasons drive escalations, and the most common ones are gradually removed through better knowledge or permissions. Customers stop needing to phone the managing director.

## Where Mellorca fits

Mellorca helps support teams map escalation reasons, set up team queues, on-call rotations and acknowledgement rules in their help desk, and build the reporting that shows where escalations come from, through [digital operations improvement](/services/digital-operations-improvement/). Related reading on reducing dependence on individual people sits under our [resilience and key-person risk](/topics/resilience-and-key-person-risk/) topic.

## Practical next actions

1. Sample thirty recent escalated cases and note the reason, who was contacted and how.
2. Interview your two longest-serving agents and write down every escalation route they use.
3. Draft an escalation map that names a receiving team and response expectation for each reason.
4. Set up a queue, group or on-call rotation for each receiving team and stop using private messages.
5. Agree acknowledgement time limits and a named backup for each team.
6. Start a monthly report on escalations by reason, team and time to acknowledgement.

## Common questions

### Do small support teams really need formal escalation paths?

Once there are more than a handful of agents or any after-hours cover, yes. The map can be a single page; what matters is that it does not depend on memory.

### Should escalations go to named people or to teams?

To teams, with a rotation or lead who decides who takes each one. Named individuals go on leave, change roles and leave the business.

### Is an on-call rotation only for IT outages?

No. Any case type that cannot wait until the next working day, such as payroll or payment failures, can use a rotation with clear rules on what qualifies.

*Method note: this article uses Atlassian and Zendesk documentation to illustrate escalation policies and in-ticket collaboration. Other service management tools offer similar features, and some depend on the plan you are on, so check the documentation for the system you use. The scenario is illustrative.*
