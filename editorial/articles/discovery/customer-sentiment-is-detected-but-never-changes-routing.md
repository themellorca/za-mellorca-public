---
hub: discovery
record_id: DISC-191
slug: customer-sentiment-is-detected-but-never-changes-routing
title: Customer sentiment is detected but never changes how tickets are routed
description: Help desks can flag an angry customer, yet the ticket still waits in the normal queue. How to turn sentiment, repeat contact and account value into a routing rule with an owner.
lead: Help desks can flag an angry customer, yet the ticket still waits in the normal queue. How to turn sentiment, repeat contact and account value into a routing rule with an owner.
category: Customer Service & Support Operations
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Customer Service & Support Operations
problem_domain: Customer Service & Support Operations
problem_owner: Customer service or support lead
budget_owner: Customer experience director or operations director
sources:
  - Getting started with AI features in the Zendesk Copilot add-on | https://support.zendesk.com/hc/en-us/articles/5608652527386-About-intelligent-triage
  - Understanding how omnichannel routing uses queues to route work to agents | https://support.zendesk.com/hc/en-us/articles/6712096584090-Understanding-omnichannel-routing-queues
related:
  - When support cases bounce between regional teams and nobody owns them | /discovery/support-cases-bounce-between-regional-teams-with-no-clear-owner/
  - Help articles cannot fix account problems when they cannot see the account | /discovery/help-articles-cannot-fix-account-problems-without-live-account-data/
  - Support cannot tell which product changes are creating new tickets | /discovery/support-cannot-tell-which-product-changes-create-new-ticket-demand/
summary: Help desks can flag an angry customer, yet the ticket still waits in the normal queue. How to turn sentiment, repeat contact and account value into a routing rule with an owner.
layout: plain
---
A logistics customer emails the support inbox of a Pretoria distributor for the third time in a week. The message is short and angry: the delivery has been missed again, the customer's own client is threatening to cancel, and this is the last time they will ask. The help desk has already labelled the message as negative. The label shows as a small red icon in the ticket list. Then the ticket joins the same queue as every other email, behind a dozen polite enquiries about invoice copies, and waits three hours for an agent who happens to pick it up.

Many support teams now have some form of sentiment detection, whether built into the help desk or added through an AI feature. Far fewer have connected it to anything that changes what happens to the ticket.

## The problem in plain language

Sentiment detection tells you how a customer feels about the situation. Routing decides who handles the ticket and how soon. When the two are not connected, the business knows a customer is upset and does nothing different about it. The information is visible, so leaders assume it is being acted on. In practice agents only notice the label when they open the ticket, which is exactly the delay that matters.

## What the support leader is actually trying to solve

Support leaders tend to describe this as angry customers being left too long, escalations landing on directors' desks, or churn that nobody saw coming. What they need is a rule that says which signals change the route or the priority of a ticket, applied before any agent has to read it.

## What the platforms already make possible

Vendors have built the connection; it is usually switched off or never configured. Zendesk's [guide to its AI triage features](https://support.zendesk.com/hc/en-us/articles/5608652527386-About-intelligent-triage) describes classifying incoming tickets by topic, language and sentiment, and using those classifications to route tickets to the right team automatically. It gives an example of a rule that looks for tickets with negative sentiment and adds internal guidance for the agent handling them.

How a routed ticket is then ordered depends on queue design. Zendesk's explanation of [how routing queues work](https://support.zendesk.com/hc/en-us/articles/6712096584090-Understanding-omnichannel-routing-queues) says that tickets go to the first custom queue whose conditions they meet, that custom queues are prioritised over the standard queue regardless of ticket priority, and that within a queue tickets are ordered by priority and then by when they became eligible for routing, or by time to service level breach. In other words, if negative sentiment does not change either the queue or the priority, it has no effect on when the customer is helped.

Other help desks follow similar logic under different names: assignment rules, skills-based routing, escalation policies. The technical question is rarely whether the platform can do it. The business question is what the rule should be.

## Why this becomes urgent

Support volume growth is the usual trigger. With a small team, someone reads every new email and spots the angry ones. As volume grows, tickets are routed by rule or worked oldest first, and the human scan disappears. Other triggers include losing a significant account whose frustration was visible in tickets for weeks, and a new service commitment to key customers that the team cannot evidence.

## The economic consequence

Unhandled frustration costs more than a single slow reply. Angry customers contact the business again through other channels, creating duplicate work. They escalate to account managers and directors, pulling senior time into support. Some leave, and for business customers the loss of one account can outweigh a year of support salaries. There is also a reputational cost when frustrated customers post publicly before anyone has called them back.

## The root cause

The underlying causes tend to be design gaps rather than technology. Nobody decided what a negative signal should do, so the feature was enabled for reporting only. Sentiment is used alone, without combining it with value or history, so the team fears flooding a priority queue with mildly irritated messages and leaves it unconnected. And there is no defined escalation path with a named owner, so even a perfect signal would have nowhere to go.

## A practical intervention

Decide the rule in business terms before touching configuration. A workable starting point combines three conditions: negative sentiment, a repeat contact on the same issue within a set period, and the customer's importance, such as a contract tier or account value. Tickets meeting all three go to a small escalation queue with a short response target and a named owner. Tickets meeting only one condition get a raised priority within their normal queue rather than a separate route.

Give agents guidance, not just a label. An internal note added by rule, telling the agent this customer has contacted support three times this week and what tone to take, is more useful than a red icon.

Check the detection before trusting it. Review a sample of tickets each week where the classification and an agent's judgement disagree. South African customers write in many registers and languages, and short, factual messages may be urgent without being emotional. Adjust the rule rather than the agent's behaviour when the classification is wrong.

Measure the outcome. Track response times for escalation-queue tickets, the rate of repeat contacts after an escalated case is resolved, and how many escalations still reach directors. If escalations to senior people fall, the rule is working.

For related reading, see [the cost of urgent customer issues queued like routine questions](/impact/urgent-customer-issues-queued-like-routine-questions-prioritisation-revenue-cost/), [how to design better escalation paths](/insights/how-to-design-better-escalation-paths-for-business-systems/), [why executives become escalation points for routine problems](/patterns/why-executives-become-escalation-points-for-routine-problems/) and [reading customer complaints as signs of missing information](/patterns/reading-customer-complaints-as-signs-of-missing-information/).

## Diagnostic questions

- Does your help desk detect sentiment today, and if so, what changes when a ticket is marked negative?
- How long did your last five clearly angry customers wait for a first response compared with the average?
- Can the routing rules see whether this is a repeat contact on the same issue?
- Is there a named person responsible for tickets that need escalation?
- How often do customers escalate directly to account managers or directors because support did not respond fast enough?

## What good looks like

Frustrated, repeat-contact customers on important accounts reach an experienced agent quickly, with guidance already attached to the ticket. Mildly negative messages get a modest priority lift, not an alarm. The detection is reviewed regularly against human judgement, and directors hear about customer frustration from the support report rather than from the customer.

## Where Mellorca fits

Mellorca helps support teams turn signals they already collect into routing and escalation rules, combining sentiment with customer value and contact history from CRM and billing records. We help define the business rules, configure them in the existing help desk and set up the reviews that keep them accurate.

## Practical next actions

1. Pull the last month's tickets marked negative and compare their first response times with the overall average.
2. Write a one-paragraph escalation rule combining sentiment, repeat contact and customer importance.
3. Create a small escalation queue with a named owner and a short response target, and route matching tickets to it.
4. Add a rule that attaches handling guidance as an internal note when a ticket is escalated.
5. Review twenty tickets a week where the sentiment label and the agent's view disagree, and refine the rule.
6. Report monthly on escalation response times, repeat contacts and escalations that reached senior managers.

*Method note: this article uses one help desk vendor's documentation to show how sentiment and routing can be connected; comparable features exist in other platforms. Sentiment detection is imperfect, so the article recommends combining it with other signals and reviewing it regularly.*
