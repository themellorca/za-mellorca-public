---
hub: discovery
record_id: DISC-196
slug: support-cases-bounce-between-regional-teams-with-no-clear-owner
title: When support cases bounce between regional teams and nobody owns them
description: Site region, account region or skill: when each team applies a different rule, cases move without being worked. How to write one ownership rule the help desk can apply.
lead: Site region, account region or skill: when each team applies a different rule, cases move without being worked. How to write one ownership rule the help desk can apply.
category: Customer Service & Support Operations
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Customer Service & Support Operations
problem_domain: Customer Service & Support Operations
problem_owner: Customer service or support lead, with regional team leads
budget_owner: COO or customer experience director
sources:
  - Managing your omnichannel routing configuration | https://support.zendesk.com/hc/en-us/articles/4828787357210
  - Automate Case Management for Faster Service Outcomes | https://trailhead.salesforce.com/content/learn/modules/service_lex/service_lex_case_manage
related:
  - When one customer problem becomes three support cases across email, chat and phone | /discovery/email-chat-and-phone-contacts-that-become-duplicate-support-cases/
  - Customer sentiment is detected but never changes how tickets are routed | /discovery/customer-sentiment-is-detected-but-never-changes-routing/
  - Help articles cannot fix account problems when they cannot see the account | /discovery/help-articles-cannot-fix-account-problems-without-live-account-data/
summary: Site region, account region or skill: when each team applies a different rule, cases move without being worked. How to write one ownership rule the help desk can apply.
layout: plain
---
A customer in Durban emails about a faulty installation. The email lands in a shared mailbox that the Johannesburg team monitors, so a Johannesburg agent logs the case and assigns it to the KwaZulu-Natal team, because the site is in their region. The KwaZulu-Natal team lead sees that the customer's account is managed from Cape Town and moves the case there. Cape Town replies that installation faults belong to whoever did the installation, which was Durban. Four days later the customer phones the managing director. Every person who touched the case made a reasonable decision. Nobody owned it.

This pattern is common in businesses that grew by opening regional offices or acquiring a business in another province. Each region built its own support habits, and the rules for which region owns a case were never written down in a form the system could apply.

## The problem in plain language

Case ownership becomes unclear when there is more than one reasonable answer to "whose is this?" Region of the customer's head office, region of the site, region of the agent who first picked it up, the team that sold the product, the team with the right technical skill: each is a valid rule, and different teams apply different ones. Cases move between queues, each move resets the clock in people's minds, and the customer experiences silence.

The visible symptoms are cases reassigned several times before anyone works on them, cases sitting in a regional queue with no named agent, duplicate cases opened by different regions for the same problem, and escalations that arrive through senior managers rather than through the support system.

## What support leaders are actually trying to solve

Support leaders describe this as "cases falling between the cracks" or "too many transfers". What they need is a single, written rule for who owns a case at each stage, applied automatically when a case arrives, with a named person accountable until it is resolved or formally handed over, and a time limit that brings unattended cases to someone's attention.

## How case routing works in support platforms

Support platforms already assume that ownership is decided by rules, not by goodwill. Salesforce's Trailhead module on [case management](https://trailhead.salesforce.com/content/learn/modules/service_lex/service_lex_case_manage) describes assignment rules that route incoming cases to specific people or queues. The entries are evaluated in order, and when a case matches an entry it is assigned without checking the rest. It also notes that only one assignment rule can be active at a time, so the active rule has to contain every entry the business relies on. Escalation rules then act on cases that are not resolved within a set time, measured against the organisation's business hours.

Zendesk's guide to [managing omnichannel routing](https://support.zendesk.com/hc/en-us/articles/4828787357210) describes a similar model built around groups and queues. Work goes to the group set on the ticket, custom queues can route matching tickets to primary and fallback groups, and agents receive work only when they have an eligible status and spare capacity. It also describes reassignment options, for example moving open tickets automatically when an agent's status changes, so that work does not wait for someone who is away.

Two lessons follow. First, the platforms can apply whatever ownership rule you give them, but they cannot choose between competing rules for you. If three regions each believe a different rule, the configuration will reflect whichever one the administrator was told. Second, the order of rules matters. A case that matches "account managed by Cape Town" before it matches "installation fault on a Durban site" will go to Cape Town every time, whatever the regional managers intended.

## Why this becomes urgent

Support volume growth is the usual trigger. With a handful of cases a day, regional team leads sort out ownership by phone. As volume grows, informal agreements stop scaling, and transfers multiply. Other triggers include opening a new regional office, merging two support teams after an acquisition, moving to a new help desk platform, and taking on a key customer whose contract sets response times that the current routing cannot meet.

## The economic consequence

Every transfer costs agent and team lead time, and each one adds delay before work begins. Service-level breaches follow, which may carry contractual penalties for some customers. Duplicate cases mean two regions doing the same diagnosis. Customers who escalate to senior managers pull leaders into operational firefighting. And over time, customers in the regions that transfer most learn that the support line does not work and phone people they know instead, which takes work out of the system altogether and makes the problem harder to measure. The broader cost to customers of repeated transfers is covered in [customers having to repeat their problem after every handoff](/discovery/customers-repeat-the-same-problem-after-every-handoff/).

## The root cause

The root cause is the absence of an agreed ownership model, not a shortage of effort. Regions were set up for sales or operational reasons, and support followed the same boundaries without anyone deciding which boundary should govern a case. A second cause is that "ownership" is used loosely to mean three different things: which team the case belongs to, which person is working it now, and who is accountable for the customer outcome. When these are not separated, a case can belong to a team and still have no person working it.

A third cause is that transfers are free. In most configurations, moving a case to another queue takes one click and needs no acceptance from the receiving side. The guidance on [making ownership clear at every stage](/insights/how-to-make-ownership-clear-at-every-stage/) applies directly: ownership should transfer only when someone accepts it.

## A practical intervention

Write one ownership rule and order it. Decide which attribute governs ownership for each case type: site location for field and installation work, account region for billing and commercial questions, skill for specialist technical issues. Put the rule in a single table that every region signs off, then configure it in the help desk in the same order.

Separate team ownership from personal ownership. Every case should have both a team and, within a defined time, a named agent. A case with a team but no agent after that time should alert the team lead.

Make transfers deliberate. Require a reason code for moving a case between regions, and treat the case as still belonging to the sender until the receiving team accepts it. Report transfers per case each week; a case moved more than once is a signal that the rule is unclear.

Set escalation on the customer's clock, not the team's. The time limit should run from when the customer first contacted the business, and it should not reset when the case moves.

## Diagnostic questions

- Can every regional team lead state the same rule for which region owns an installation fault?
- How many cases last month were reassigned between regions more than once?
- How long, on average, does a case sit in a regional queue before a named agent picks it up?
- Does your escalation timer reset when a case moves to another team?
- How many escalations reached senior managers directly rather than through the support system?

## What good looks like

Every incoming case is routed by a single written rule. Within a set time it has a named agent. Transfers between regions are rare, carry a reason, and need acceptance. Escalation timers run from the customer's first contact. Team leads review a weekly list of cases that moved more than once and fix the rule that caused it. Customers deal with one owner from start to finish, wherever in the country they are.

## Where Mellorca fits

Mellorca helps businesses with several regional teams agree an ownership model, translate it into routing, assignment and escalation rules in the help desk they already use, and report on transfers and unowned cases. This work sits within [digital operations improvement](/services/digital-operations-improvement/), and connects to the wider themes in our [sales and customer operations](/topics/sales-and-customer-operations/) topic.

## Practical next actions

1. Pull last month's cases that were reassigned between regional teams and count how many moved more than once.
2. Ask each regional lead to write down, independently, which region owns five common case types, and compare the answers.
3. Agree one ordered ownership table per case type and have every region sign it off.
4. Configure the table in your help desk in the agreed order and test it with real recent cases.
5. Add a rule that alerts the team lead when a case has a team but no named agent after a set time.
6. Require a reason code for cross-region transfers and review the transfer report weekly.

## Common questions

### Should cases be owned by the customer's region or the agent's region?

It depends on the case type. Site-based work usually belongs with the region that can send someone, while billing and account questions usually belong with the team that manages the account. The important step is to decide per case type and write it down.

### Will automatic routing remove the need for regional team leads to coordinate?

No. Routing applies the rule consistently, but team leads still handle exceptions and review cases that moved more than once. Their effort shifts from daily negotiation to improving the rule.

### How do we stop agents bouncing cases they do not want?

Make transfers carry a reason and require the receiving team to accept them. A weekly report of repeated transfers makes the pattern visible without needing to police individual agents.

*Method note: this article uses training and help documentation from two support platforms to illustrate how assignment and escalation rules work. Other platforms offer similar features. The scenario is illustrative and no performance figures are claimed.*
