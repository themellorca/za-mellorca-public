---
hub: patterns
record_id: PAT-319
slug: when-simple-decisions-require-too-many-people
title: When Simple Decisions Require Too Many People
description: Small repairs, refunds and discounts collect five opinions and two days of email because every decision follows the same heavy process, whatever its size.
lead: Small repairs, refunds and discounts collect five opinions and two days of email because every decision follows the same heavy process, whatever its size.
category: Approvals, Handoffs & Bottlenecks
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: Approvals, Handoffs & Bottlenecks
pattern_family: Approvals, Handoffs & Bottlenecks
observable_condition: Small repairs, refunds, discounts and schedule changes gather several participants in email threads and take days to settle, though one competent person could decide in minutes.
primary_identification: Undefined decision tiers: every decision follows the same heavy process regardless of value or reversibility, and consultation is mistaken for approval, so each participant can delay but nobody owns the outcome.
commercial_value_dimensions: Execution speed, customer response, staff capacity and senior attention
sources:
  - 2016 Letter to Shareholders | https://www.aboutamazon.com/news/company-news/2016-letter-to-shareholders
  - Set up approval users - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-set-up-approval-users
related:
  - When waiting for approval costs more than the approval protects | /patterns/when-waiting-for-approval-costs-more-than-the-approval-protects/
  - When “I Thought You Had It” Becomes an Operating Model | /patterns/when-i-thought-you-had-it-becomes-an-operating-model/
  - When work sits waiting more than it moves | /patterns/when-work-sits-waiting-more-than-it-moves/
summary: Small repairs, refunds and discounts collect five opinions and two days of email because every decision follows the same heavy process, whatever its size.
layout: plain
---
## Observable condition

A residential property management company in Johannesburg manages around two thousand units for private landlords. When a tenant asks for a broken geyser element to be replaced, the decision should be simple. In practice the portfolio manager emails the landlord's agent, copies the maintenance coordinator, asks the accounts team whether the landlord's float covers it, and waits for the area manager to confirm the contractor. A R1,400 repair collects five opinions and two days of email before anyone books the plumber.

Nobody in the chain thinks they are the problem. Each person adds one reasonable question. The area manager wants consistency on contractors, accounts wants to avoid overdrawn floats, the coordinator wants to schedule efficiently. Together they turn a decision that one competent person could make in five minutes into a group exercise, and the tenant spends two nights with cold water.

## Realisation

The realisation is that the business applies the same decision process to every decision, regardless of its size or whether it can be undone. A R1,400 repair and a R140,000 roof replacement travel through the same people because nobody has drawn a line between them. The heaviest process available becomes the default for the lightest decisions.

Amazon's founder put this distinction clearly. In his [2016 letter to shareholders](https://www.aboutamazon.com/news/company-news/2016-letter-to-shareholders) he warned against a one-size-fits-all decision-making process, describing reversible decisions as "two-way doors" that can be made quickly with a lightweight process, and argued that most decisions should be made with about 70% of the information you wish you had. A small business does not need Amazon's scale to apply the same idea: most everyday decisions are cheap to correct and expensive to delay.

**Realisation prompt:** pick five routine decisions from last week and count how many people were involved in each, and how many of them changed the outcome.

## Identification

This is a pattern of simple decisions requiring too many people. The visible symptom is routine choices, such as small repairs, minor discounts, refunds or schedule changes, that gather several participants and take days to settle. The common assumption is that collaboration is good and more input reduces mistakes. The structural cause is that decision rights have never been defined by size and reversibility, so everyone with a possible interest is consulted on everything.

It differs from [when routine decisions all wait for one manager](/patterns/when-routine-decisions-all-wait-for-one-manager/), where a single person is the bottleneck. Here the bottleneck is plural: decisions wait for agreement among several people, each of whom can delay but none of whom clearly owns the outcome.

## Diagnosis

- **No decision tiers.** Decisions are not grouped by value, risk or reversibility, so small ones are treated like large ones.
- **Consultation mistaken for approval.** People who should be informed are asked for agreement, which gives each of them an effective veto.
- **Undefined ownership.** Nobody is named as the person who decides, so the decision is made by the last person to stop replying.
- **Reply-all as process.** Decisions are made in email or chat threads that pull in more participants with every message.
- **Fear of blame.** Staff involve others to share responsibility, because a mistake made alone is judged more harshly than a slow decision made together.

## Commercial impact

The commercial value at stake is execution speed, capacity and customer response. In property management, slow maintenance decisions mean unhappy tenants, more complaints to landlords and, eventually, landlords who move their portfolios. In other sectors the equivalent is a customer waiting for a refund or a salesperson waiting for permission to offer a small discount while the competitor closes the deal.

Capacity is lost in the decision itself. Five people reading, considering and replying to a thread about a R1,400 repair costs more in salary than some of the repairs they are discussing.

There is a hidden cost in attention. When senior and specialist staff are pulled into dozens of small decisions, they have less time for the few decisions that genuinely need their judgement.

## Common misidentification

The first misreading is that staff lack confidence and need training. Confidence follows clear authority. People who know what they are allowed to decide usually decide.

The second is to centralise decisions with one senior manager to cut out the group. That replaces several slow participants with a single queue.

The third is to remove all checks. Some decisions are high-value or hard to reverse and should involve more people. The aim is to match the process to the decision, not to remove process altogether.

## Possibility

The possibility is a simple set of decision tiers. Small, reversible decisions are made by the person closest to the work, within a defined limit, and others are informed afterwards. Larger or harder-to-reverse decisions follow a heavier process with named approvers. Everyone knows which tier a decision falls into before it starts.

Business systems can enforce these tiers. Microsoft's documentation on [setting up approval users in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-set-up-approval-users) shows how amount limits can be set per user, so a request is approved by someone whose limit covers it and only moves further up when it does not. The same thinking can be applied to maintenance spend, discounts and refunds, whether in an ERP, a property management system or a simple written policy.

## Intervention

List the routine decisions that slow your service down, such as repairs, refunds, credits, discounts and schedule changes. For each, note the typical value and whether it can easily be reversed.

Define two or three tiers. For each tier, name the role that decides, the limit up to which they can act alone and the people who should be informed rather than consulted.

Make the decision rights visible to everyone, including the people who used to be consulted. Agree that a decision made within a tier will not be second-guessed, even when it turns out to be imperfect, so long as it followed the rule.

Move these decisions out of email threads into a form or system that records who decided and what, and review a sample each month to adjust limits.

## Practical next actions

1. Count the people involved in five recent routine decisions and how long each took.
2. List your common routine decisions with their typical value and reversibility.
3. Define decision tiers with a named role and spending limit for each.
4. Separate who decides from who is informed, and tell both groups.
5. Record routine decisions in a form or system rather than email threads.
6. Review a monthly sample of decisions and adjust limits based on what went wrong and what was slow.

## Common questions

### Will giving staff more decision authority increase mistakes?

Some small mistakes are likely, but within a limit they are cheap to correct. Most businesses find the cost of occasional small errors is far lower than the cost of slow decisions on every case.

### How do we set the right spending limits?

Start from the size of typical routine decisions and the cost of getting one wrong. Set limits that cover most everyday cases, then adjust them after a few months based on actual outcomes.

### What about people who want to stay involved?

Keep them informed rather than asking for their agreement. A short summary of decisions made, or a report they can check, usually satisfies the need to know without delaying the work.

## Diagnostic questions

- How many people are involved in a typical routine decision in your business?
- Is there a written limit up to which front-line staff can decide alone?
- Can you tell who made a particular decision, or only who was copied on the thread?
- Are small, reversible decisions handled the same way as large ones?
- How long do customers wait for decisions that one person could make in minutes?

## Bottom line

Simple decisions require too many people when the business has one decision process for everything. The cost is slow service, wasted time and senior attention spread thin. Define decision tiers by value and reversibility, separate deciding from being informed, and routine decisions return to the people closest to the work.

## Article summary

If small repairs, refunds or discounts gather a crowd before anyone acts, your business is paying for undefined decision rights. Clear tiers speed up service and free senior time. Read more on [manual work and admin](/topics/manual-work-and-admin/), see the wider effect in [the hidden cost of slow decisions](/patterns/the-hidden-cost-of-slow-decisions/), or see how our [digital operations improvement](/services/digital-operations-improvement/) work defines decision rights inside everyday workflows. If this sounds familiar, [start a conversation](/contact/) about the decisions your customers wait for.
