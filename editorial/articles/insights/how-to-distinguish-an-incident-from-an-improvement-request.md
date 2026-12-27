---
hub: insights
record_id: INS-389
slug: how-to-distinguish-an-incident-from-an-improvement-request
title: How to Distinguish an Incident From an Improvement Request
description: Mixing broken things with wanted things in one queue slows both. Clear definitions, a short triage test and separate handling paths keep urgent failures fast and good ideas from being lost.
lead: Mixing broken things with wanted things in one queue slows both. Clear definitions, a short triage test and separate handling paths keep urgent failures fast and good ideas from being lost.
category: Digital Operations
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Digital Operations
sources:
  - What is an Incident? - PagerDuty Docs | https://docs.pagerduty.com/ops-guides/incident-response-guide/what-is-an-incident
  - Severity Levels - PagerDuty Docs | https://docs.pagerduty.com/ops-guides/incident-response-guide/severity-levels
  - Google SRE - Incident Management: Key to Restore Operations | https://sre.google/sre-book/managing-incidents/
related:
  - What should a CEO understand about digital operations? | /insights/what-should-a-ceo-understand-about-digital-operations/
  - What happens when the only person who understands the system leaves? | /insights/what-happens-when-the-only-person-who-understands-the-system-leaves/
  - What process mining can reveal that workshops cannot | /insights/what-process-mining-can-reveal-that-workshops-cannot/
summary: Mixing broken things with wanted things in one queue slows both. Clear definitions, a short triage test and separate handling paths keep urgent failures fast and good ideas from being lost.
layout: plain
---
Walk into almost any growing business and look at the list of "IT issues" or "system requests". You will find a mix: the CRM is not sending quotes, someone wants a new field on the client form, the stock sync has been wrong since Tuesday, the sales manager would like a better report, an automation keeps emailing the wrong branch. All of it lands in one inbox or one WhatsApp group, and all of it is handled by the same few people in roughly the order it arrived, or in the order of whoever shouts loudest.

That mix is expensive. Genuine failures wait behind wish lists, and genuine improvements are either rushed through as "fixes" without proper thought or forgotten because they never feel urgent. The fix starts with a distinction every operations function needs: the difference between an incident and an improvement request.

## Two clear definitions

An **incident** is an unplanned interruption to, or degradation of, something that was working and that the business relies on. PagerDuty's public [incident response guide](https://docs.pagerduty.com/ops-guides/incident-response-guide/what-is-an-incident) uses essentially this framing: an incident is an unplanned disruption or degradation of service that affects customers' ability to use it. The key words are *unplanned* and *was working*. Something has broken, or is behaving differently from the agreed design, and someone is affected.

An **improvement request** asks for something to work differently from how it was designed. A new field, a new report, an extra automation step, a change to who gets notified. The current system may be clumsy or incomplete, but it is doing what it was built to do. The request is about value, not restoration.

A useful third category sits between them: the **problem**, meaning the underlying cause of repeated incidents. If the same integration fails every month-end, each failure is an incident, but the pattern is a problem that needs investigation and probably an improvement to fix for good.

## A short triage test

When a request arrives, ask three questions in order:

1. **Did this work before, as designed?** If yes, and it no longer does, it is probably an incident. If it never did this, it is an improvement request.
2. **Is someone blocked or is data being harmed right now?** Customers not receiving invoices, payments not recorded, personal information sent to the wrong person: these are incidents regardless of how the request was worded.
3. **Would doing nothing for a week cause real damage?** If not, it can go into the improvement queue even if the requester is frustrated.

The test is deliberately simple so that whoever receives the request can apply it in a minute. Where there is genuine doubt, PagerDuty's guidance on [severity levels](https://docs.pagerduty.com/ops-guides/incident-response-guide/severity-levels) offers a sensible default: treat it as the more serious category and correct the classification later, rather than debating it while the problem continues.

## Why the wording of requests misleads

People rarely label their requests accurately. "Urgent: please add a delivery date field" is an improvement request dressed as an incident, often because the requester has learned that only urgent things get attention. "Small thing, the order emails look a bit odd" might be an incident, if "odd" means customers are receiving someone else's order details.

That is why triage should look at impact, not tone. It also explains why the distinction is partly cultural. If improvement requests are routinely ignored, people will escalate them as incidents. A healthy system gives improvements a visible, predictable path so that nobody needs to fake urgency. Our article on [why continuous improvement needs a backlog](/insights/why-continuous-improvement-needs-a-backlog/) explains how to build that path.

## Two different handling paths

Once classified, the two types should be handled differently.

### Incidents

- Restore first, investigate later. A manual workaround that gets invoices out today is better than an elegant fix next week.
- Assign one person to coordinate and keep the affected people informed. Google's chapter on [managing incidents](https://sre.google/sre-book/managing-incidents/) recommends declaring an incident early, having a clear lead, and sending regular updates so that others do not interrupt the people fixing it.
- Record what happened, when it was detected, how it was restored and what caused it. Even two paragraphs build useful history.
- Prioritise by impact, using the tiers you have agreed for your systems.

### Improvement requests

- Capture the request with the business reason, not just the solution the requester suggests. "Add a field" is a solution; "dispatch keeps phoning sales to ask for delivery dates" is the reason.
- Group similar requests. Five people asking for slightly different reports often have one underlying need.
- Review and prioritise on a regular rhythm, such as fortnightly or monthly, with someone who can make decisions.
- Treat approved improvements as changes, with testing and a record of what was altered.

## Where incidents turn into improvements

The two paths meet in one important place. After an incident is restored, the review often uncovers a needed improvement: better monitoring, a validation rule, a clearer handoff. Those follow-up actions should be logged in the improvement queue and prioritised like any other request, but flagged as risk reduction. Otherwise the same incident returns, the team fixes it again, and nobody notices that the business is paying for the same failure every month. Our guide on [prioritising automation incidents](/insights/how-to-prioritise-automation-incidents/) covers how to rank them once they are separated.

## A hypothetical example

Consider a hypothetical Durban distribution business with one operations administrator who looks after its order platform and accounting integration. Every request came in through a shared mailbox. After a month of logging, they found that a third of the items were genuine incidents, half were improvement requests, and the rest were questions about how to use the system. Splitting them meant incidents were picked up within the hour, improvements were reviewed every second Friday with the operations manager, and the "how do I" questions became a short internal guide. The administrator reported fewer interruptions, and the repeated month-end sync failure finally got a proper fix because it was visible as a pattern rather than a series of emergencies.

This kind of separation is a core part of [managed digital operations](/services/managed-digital-operations/), whether the work is done in-house or by a provider. It also connects to wider questions about [systems strategy and growth](/topics/systems-strategy-and-growth/), because improvement requests are often the earliest signal of where the business is outgrowing its tools.

## Practical next actions

1. Write one-sentence definitions of incident, improvement request and problem, and share them with everyone who raises or handles requests.
2. Adopt the three-question triage test and apply it to every new request for a month.
3. Create separate queues or labels so that incidents and improvements are visibly different.
4. Set a regular improvement review with a decision-maker present, and tell requesters when it happens.
5. After each significant incident, log any follow-up improvements and flag them as risk reduction.
6. Review the month's log to spot repeated incidents that point to an underlying problem.

## Common questions

### What if a request is both broken and in need of improvement?

Restore the broken part as an incident first, then log the improvement separately. Combining them usually delays the restoration.

### Who should do the triage?

Whoever first receives requests, using the agreed test. A named person should be able to overrule the classification if they see more impact than the requester described.

### Will separating requests make improvements slower?

Usually the opposite. When improvements have a regular review slot, they get considered properly instead of waiting until nothing is on fire.
