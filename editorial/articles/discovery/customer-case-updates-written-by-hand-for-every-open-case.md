---
hub: discovery
record_id: DISC-183
slug: customer-case-updates-written-by-hand-for-every-open-case
title: Customer updates are written by hand for every open case
description: When every open case needs a hand-written progress note, update effort grows with the queue. How clearer statuses, shared replies and rules take routine updates off agents.
lead: When every open case needs a hand-written progress note, update effort grows with the queue. How clearer statuses, shared replies and rules take routine updates off agents.
category: Customer Service & Support Operations
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Customer Service & Support Operations
problem_domain: Customer Service & Support Operations
problem_owner: Customer service or support lead
budget_owner: Operations director or managing director
sources:
  - Creating macros for repetitive ticket responses and actions | https://support.zendesk.com/hc/en-us/articles/4408844187034-Creating-macros-for-tickets
  - About Zendesk triggers and how they work | https://support.zendesk.com/hc/en-us/articles/4408822236058-About-triggers-and-how-they-work
related:
  - Support agents keep troubleshooting notes outside the knowledge base | /discovery/support-agents-keep-troubleshooting-notes-outside-the-knowledge-base/
  - Support managers cannot tell a demand spike from a growing backlog | /discovery/support-managers-cannot-tell-a-demand-spike-from-a-growing-backlog/
  - Customers have to repeat their problem after every handoff | /discovery/customers-repeat-the-same-problem-after-every-handoff/
summary: When every open case needs a hand-written progress note, update effort grows with the queue. How clearer statuses, shared replies and rules take routine updates off agents.
layout: plain
---
Late on a Thursday afternoon, the support lead at a Durban software reseller has 63 open cases and a promise to keep: every customer with an open case gets an update before the weekend. She opens each case, reads the history to remember where it stands, writes a few sentences in her own words, checks the spelling of the contact's name, and sends it. By six o'clock she has done 40. The remaining 23 customers hear nothing until Monday, and four of them phone in on Friday morning to ask what is happening.

Nothing in that picture is unusual. Many South African service teams treat the progress update as a personal courtesy, written from scratch each time. It is valued by customers, and it is one of the few parts of the support day that never gets faster.

## The problem in plain language

A customer with an open case wants to know three things: that someone is still working on it, what is happening now, and when they will hear next. In most teams the answer to all three already sits somewhere in the case record. The status field says waiting on the supplier, a note says the replacement part ships on Tuesday, and the next follow-up date is in the agent's diary. Yet the update itself is composed by hand, because nobody has turned those facts into a message the system can send.

The result is that update effort grows in direct line with the number of open cases, not with the number of things that have changed. A case that has been waiting on a supplier for a week costs the same writing time each round as a case that moved forward yesterday.

## What the team is actually trying to solve

Support managers rarely describe this as an automation question. They search for ways to stop customers chasing, to meet the update commitments in their service levels, or to free their senior agents from admin. The underlying need is narrower: customers should receive a consistent, accurate update whenever something meaningful changes, and on a regular rhythm when nothing does, without an agent having to write each one.

## How help desk tools already handle routine updates

Most help desk platforms ship two mechanisms that cover a large share of routine updates, and many teams use neither for this purpose.

The first is the prepared response. Zendesk's guide to [creating macros for repetitive ticket responses](https://support.zendesk.com/hc/en-us/articles/4408844187034-Creating-macros-for-tickets) describes a macro as a prepared response or action that an agent applies by hand when creating or updating a ticket. A single macro can add comment text, change ticket fields, add tags and change the assignee in one click, and it can personalise the message by pulling values such as the customer's name from the ticket. The guide also separates personal macros, which only their creator can use, from shared macros that administrators maintain for the whole team. That distinction matters: a team where every agent keeps private wording has not standardised anything.

The second mechanism is the business rule. Zendesk's article on [how triggers work](https://support.zendesk.com/hc/en-us/articles/4408822236058-About-triggers-and-how-they-work) explains that triggers are rules that run immediately after a ticket is created or updated, pairing conditions with actions, and that trigger actions can send notifications. In practical terms, a change of status to waiting on supplier can send the customer a standard message without anyone writing it.

Neither mechanism writes a thoughtful explanation of a complicated fault. What they do is remove the routine updates so that agents spend their writing time on the cases that need judgement.

## Why this becomes urgent

The trigger is usually a service level breach. A business signs a support agreement promising an update every two working days on priority cases, then discovers the commitment is being missed not because the work is slow but because the updates are. Other triggers include a support lead resigning and taking the update habit with them, a jump in open cases after a product release, and complaints from a large customer that they only hear from support when they phone first.

## The economic consequence

The cost shows up in three places. Agent time goes into writing that does not move cases forward. Inbound contact rises because customers who hear nothing call or email to ask, and each of those contacts must be answered and logged. And where service agreements carry penalties or credits, missed update commitments can cost real money even when the underlying fault is being handled well.

## The root cause

The symptom is manual writing. The cause is usually that the case record does not carry the information an update needs in a structured form. If the next step and the expected date live in a free-text note, no rule can use them. If statuses are vague, such as a single in progress state covering everything from first diagnosis to waiting for a courier, a status change tells the customer nothing. Teams that try to automate updates on top of vague statuses end up sending messages that sound robotic and say little, then abandon automation and go back to writing by hand.

## A practical intervention

Start with the status list. Split the catch-all statuses into states a customer would recognise: being diagnosed, waiting on you, waiting on a supplier, fix scheduled, fix applied and awaiting your confirmation. Each of these has a natural standard message.

Next, add two structured fields to every case: the next action in a short phrase, and the date of the next customer update. Agents fill these in as part of moving a case forward, which takes seconds and replaces the diary.

Then build the messages. Write one shared prepared response per status, using the structured fields to fill in specifics. Set rules so that the message goes out automatically when the status changes, and a reminder rule so that any case whose next update date has passed lands in a small list for a person to handle. Keep the free-form update for complex or sensitive cases, and make it explicit which cases those are.

Several connected problems tend to surface at the same time. If agents cannot see orders, billing or service changes, the update will still be incomplete; see [support agents who cannot see recent orders, billing or service changes](/discovery/support-agents-cannot-see-recent-orders-billing-or-service-changes/). If tickets still need a person to send them to the right team before any update can be written, the routing problem described in [removing manual routing from routine work](/insights/how-to-remove-manual-routing-from-routine-work/) comes first. And as the customer base grows, [support volume tends to grow faster than the customer count](/patterns/why-support-volume-grows-faster-than-the-customer-base/), which makes hand-written updates the first thing to break.

## Diagnostic questions

- How many of last week's customer updates could have been written from information already in the case record?
- Does each status in your help desk tell the customer something useful on its own?
- Is the date of the next update recorded on the case, or in an agent's head or diary?
- How many inbound contacts last month were customers asking for a status on an open case?

## What good looks like

Customers receive an update when something changes and on a predictable rhythm when it does not. Most of those messages are sent by rules from accurate case data. Agents write personally only where judgement or empathy is needed, and the team can show which update commitments were met without assembling evidence by hand.

## Where Mellorca fits

Mellorca helps service teams redesign case statuses and fields, set up shared responses and update rules in the help desk they already own, and connect the case record to the order and billing information that updates depend on. Where the help desk itself is the constraint, we help assess and implement a better fit.

## Practical next actions

1. Pull last month's outbound case updates and mark which ones contained only information already in the case record.
2. Rewrite your status list so that each status describes a stage a customer would recognise.
3. Add a next action field and a next update date field to every open case, and make them required when the status changes.
4. Write one shared prepared response per status and retire personal versions of the same wording.
5. Create a rule that sends the standard update on status change, and a list of cases whose next update date has passed.
6. Track inbound chasing contacts for six weeks before and after the change, and adjust wording where customers reply with questions.

*Method note: this article draws on vendor documentation for one widely used help desk to show the mechanisms; similar features exist in most support platforms. It does not quote figures on time saved, because those depend on case mix and current practice.*
