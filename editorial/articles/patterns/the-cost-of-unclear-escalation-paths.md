---
hub: patterns
record_id: PAT-314
slug: the-cost-of-unclear-escalation-paths
title: The Cost of Unclear Escalation Paths
description: When nobody has defined when a problem moves up, to whom and how fast, urgent issues wander between people and the unhappiest customers wait longest.
lead: When nobody has defined when a problem moves up, to whom and how fast, urgent issues wander between people and the unhappiest customers wait longest.
category: Approvals, Handoffs & Bottlenecks
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Approvals, Handoffs & Bottlenecks
pattern_family: Approvals, Handoffs & Bottlenecks
observable_condition: Serious problems reach decision-makers by different routes depending on who picked them up, and nobody can say who owns an escalated issue or how long it has waited.
primary_identification: Undefined escalation path: no triggers, levels, time limits or ownership transfer, so urgent problems are routed by habit and persistence rather than by rule.
commercial_value_dimensions: Customer response time, retention, cycle time, staff capacity and management attention
sources:
  - 2016 Letter to Shareholders | https://www.aboutamazon.com/news/company-news/2016-letter-to-shareholders
  - Configure service-level agreements in Dynamics 365 Customer Service | https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/define-service-level-agreements
  - Set up approval users - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-set-up-approval-users
related:
  - Why Work Gets Lost at Team Boundaries | /patterns/why-work-gets-lost-at-team-boundaries/
  - When waiting for approval costs more than the approval protects | /patterns/when-waiting-for-approval-costs-more-than-the-approval-protects/
  - When “I Thought You Had It” Becomes an Operating Model | /patterns/when-i-thought-you-had-it-becomes-an-operating-model/
summary: When nobody has defined when a problem moves up, to whom and how fast, urgent issues wander between people and the unhappiest customers wait longest.
layout: plain
---
## Observable condition

A logistics broker in Durban runs a customer service desk of eight people handling shipment queries for importers. When a container is held at the port, a customer is overcharged, or a driver fails to arrive, the agent who takes the call has to decide what to do with it. Some agents walk over to the operations manager. Some email the account manager. Some post in a WhatsApp group that includes the directors. A few simply keep the problem themselves, ringing the depot every hour, because they are not sure who else should have it.

Two weeks ago a customer whose consignment of perishable goods was stuck for three days discovered that the issue had been "escalated" four times, to four different people, none of whom believed they owned it. The customer escalated it themselves, straight to the managing director, and moved their next six shipments to a competitor.

## Realisation

The realisation is that an escalation is not a cry for help; it is a handoff with a deadline. When the business has not defined when a problem should move upward, to whom, and what that person is expected to do with it, every serious problem follows a different route. The route depends on who took the call, who was in the office and who seemed approachable that morning. Most of the elapsed time on a serious problem is spent working out where it should go, not fixing it.

Amazon's founder made a related point about disagreements inside large organisations. In his [2016 letter to shareholders](https://www.aboutamazon.com/news/company-news/2016-letter-to-shareholders) he argued that real misalignment should be escalated to the right people quickly, because otherwise the default way disputes get settled is exhaustion: whoever has more stamina wins. The same logic applies to operational problems. Without a defined path, problems are resolved by persistence, not by design.

**Realisation prompt:** take the last five serious customer problems and trace who each one went to, in what order, and how long it sat before someone with authority acted.

## Identification

This is a pattern of unclear escalation paths. The visible symptom is inconsistency: similar problems are handled in very different ways and at very different speeds, and the outcome depends on which staff member happened to be involved. The common assumption is that the team needs more experience or more initiative. The structural cause is that the business has never written down the triggers for escalation, the levels a problem passes through, or what each level is expected to decide.

It differs from [executives becoming escalation points for routine problems](/patterns/why-executives-become-escalation-points-for-routine-problems/). That pattern is about too much travelling upward. Unclear escalation paths are about the opposite risk as much as the excess: serious problems that never reach anyone who can act, or that reach several people at once and are owned by none of them.

## Diagnosis

- **No triggers.** Nothing says when a problem must be escalated, so front-line staff hold on too long or pass everything up immediately.
- **Multiple informal routes.** Email, chat groups, corridor conversations and phone calls all serve as escalation channels, and none of them records who has the problem now.
- **Escalation without transfer.** Telling a manager about a problem is treated as escalating it, but nobody agrees that ownership has moved.
- **No time limits.** There is no expectation of how long a problem may sit at one level before it moves to the next.
- **No feedback loop.** The person who escalated rarely hears what happened, so they cannot tell the customer, and they learn nothing about how to handle the next one.

## Commercial impact

The commercial value at stake is customer response, cycle time and retention. The most expensive problems in any business are the ones that need someone senior to make a call: a credit, a priority change, a costly fix. When those problems wander between people, the delay lands on exactly the customers who are already unhappy, and they are the customers most likely to leave.

Capacity is lost too. Several people spend time on the same issue without knowing others are involved. Staff who keep problems they should have passed on spend hours chasing what a manager could solve in a single decision.

Management time suffers in a less visible way. Senior people are interrupted unpredictably, through whichever channel someone chose, and they receive problems late, with no history, when the options are fewer and more expensive.

## Common misidentification

The first misreading is that front-line staff lack judgement. Most staff escalate badly because nobody has told them what good escalation looks like. Judgement improves quickly once the rules are clear.

The second is to solve the problem by sending everything to one senior person. That creates a single queue and a single point of failure, and it pushes routine matters upward that front-line staff could have handled.

The third is to buy a ticketing tool and assume the path now exists. A tool can enforce a path, but somebody still has to decide what the levels, triggers and time limits are.

## Possibility

The possibility is an escalation path that is defined, visible and time-bound. Each level knows what it may decide, what it must pass on, and how long it has. Problems move because a rule says so, not because somebody got frustrated.

Service tools already support this. Microsoft's guidance on [configuring service-level agreements in Dynamics 365 Customer Service](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/define-service-level-agreements) describes setting warning and failure durations on a case and attaching actions to the "nearing non-compliance" and "non-compliant" states, so a reminder or notification fires automatically when time is running out. Approval tools have similar features: [Business Central's approval user setup](https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-set-up-approval-users) lets a business name substitute approvers and an approval administrator who can unblock or delegate overdue requests. The mechanics exist; what is usually missing is the agreed path for them to follow.

## Intervention

Start with the problems that cost the most when they are handled slowly. For a logistics business that might be held cargo, billing disputes and missed collections. For each, agree the triggers that make it an escalation, such as value, customer tier or time already elapsed.

Define no more than three levels and say what each can decide on its own. Name a role, not a person, at each level, with a deputy for when that person is away.

Put a time limit on each level. If a problem has not been resolved or moved within that time, it goes up automatically. Make ownership explicit: an escalation is complete only when the receiver accepts it.

Use one channel for escalations so their status is visible, and close the loop by telling the person who raised it what was decided. Review a sample each month to see which triggers fired too early or too late.

## Practical next actions

1. List the five problem types that cost the most when they are handled slowly.
2. Write down the triggers that turn each into an escalation, in plain terms staff can apply.
3. Define up to three levels, naming a role and a deputy for each, and what each level may decide.
4. Set a maximum time at each level before a problem moves up automatically.
5. Choose one channel for escalations and stop using chat groups as the official route.
6. Review a monthly sample of escalations to adjust triggers and time limits.

## Common questions

### Will a formal escalation path make us slower?

Usually the reverse. Most of the delay in an unclear path is spent finding the right person, and a defined path removes that search. Staff can also resolve more at their own level once they know where their authority ends.

### How many escalation levels does a small business need?

Two or three is usually enough: the person who owns the case, a team lead or manager, and a director for decisions with material financial or reputational impact. More levels add handoffs without adding judgement.

### Should customers be able to see the escalation status?

They do not need the internal detail, but they should know their problem has been escalated, who is now handling it and when they will hear back. That alone prevents many customers from escalating it themselves.

## Diagnostic questions

- Would two staff members escalate the same problem to the same person?
- Can you tell, right now, who owns each escalated customer problem?
- How long does a serious problem sit before someone with authority acts on it?
- Do customers ever escalate to a director before your own staff do?
- Does the person who escalated hear what was decided?

## Bottom line

Unclear escalation paths turn the most urgent problems into the slowest ones. Each problem finds its own route, ownership blurs and customers wait while staff work out who should act. Define the triggers, levels, time limits and owners, and escalation becomes a fast, predictable handoff instead of a search.

## Article summary

If serious problems take different routes depending on who picked them up, your business is paying for unclear escalation paths in slow responses and lost customers. A short, written path with time limits fixes most of it. Read more on [manual work and admin](/topics/manual-work-and-admin/), see how unowned work stalls in [when nobody knows who owns the next step](/patterns/when-nobody-knows-who-owns-the-next-step/), or see how our [digital operations improvement](/services/digital-operations-improvement/) work designs escalation into everyday workflows. If this sounds familiar, [start a conversation](/contact/) about the problems your customers wait longest for.
