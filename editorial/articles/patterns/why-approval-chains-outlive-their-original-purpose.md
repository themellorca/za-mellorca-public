---
hub: patterns
record_id: PAT-317
slug: why-approval-chains-outlive-their-original-purpose
title: Why Approval Chains Often Outlive Their Original Purpose
description: An approval introduced after one incident, at a threshold set years ago, can still route routine requests to the top long after systems and prices have changed.
lead: An approval introduced after one incident, at a threshold set years ago, can still route routine requests to the top long after systems and prices have changed.
category: Approvals, Handoffs & Bottlenecks
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: Approvals, Handoffs & Bottlenecks
pattern_family: Approvals, Handoffs & Bottlenecks
observable_condition: Senior people sign large volumes of routine requests under thresholds and rules set years ago, often in batches and without reading them, and nobody can explain why each approval exists.
primary_identification: Approval drift: approvals created in response to past events are never re-indexed or reviewed as prices, systems and roles change, so they add delay while providing weaker control.
commercial_value_dimensions: Cycle time, senior capacity, stock availability and effectiveness of financial control
sources:
  - Separation of Duty (SOD) - Glossary - CSRC | https://csrc.nist.gov/glossary/term/separation_of_duty
  - Set up approval users - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-set-up-approval-users
related:
  - How to Recognise a Workflow That Needs Orchestration | /patterns/how-to-recognise-a-workflow-that-needs-orchestration/
  - When Bottlenecks Move After You Automate One Step | /patterns/when-bottlenecks-move-after-you-automate-one-step/
  - When waiting for approval costs more than the approval protects | /patterns/when-waiting-for-approval-costs-more-than-the-approval-protects/
summary: An approval introduced after one incident, at a threshold set years ago, can still route routine requests to the top long after systems and prices have changed.
layout: plain
---
## Observable condition

A wholesale hardware distributor in Polokwane requires every purchase over R5,000 to be signed by the financial manager and then by the managing director. The rule was introduced in 2015, the year a storeman placed fictitious orders with a supplier owned by a relative. At the time the business turned over a fraction of what it does today, had one branch, and had no purchasing system.

Today it has four branches, an ERP system with purchase orders matched to receipts and invoices, and a buyer whose job is purchasing. Prices have roughly doubled since the rule was written, so a single pallet of cement now needs two senior signatures. The managing director signs around sixty purchase requests a week, most in a batch on Friday afternoon, mostly without reading them. Nobody remembers that the rule was a response to one fraud, and nobody has asked whether the system now does the job the second signature was meant to do.

## Realisation

The realisation is that every approval was created to manage a specific risk at a specific time, and both the risk and the business change while the approval stays the same. A threshold set in 2015 rands measures something different in 2026. A check added because the business had no system becomes redundant once the system enforces the control. An approver chosen because they were the only senior person becomes a bottleneck once there are five.

Some approvals do protect against real risks. The principle of separation of duty, which NIST's [glossary defines](https://csrc.nist.gov/glossary/term/separation_of_duty) as the idea that no user should be given enough privileges to misuse the system on their own, is a sound reason for requiring a second person. The question is not whether approvals are useful, but whether each one still serves its original purpose in the way it is currently set up.

**Realisation prompt:** take your three most frequent approvals and ask, for each, what risk it was introduced to control, and whether that risk is still controlled best by this step.

## Identification

This is a pattern of approval chains outliving their purpose. The visible symptom is senior people signing large volumes of routine requests, often without reading them, under thresholds and rules that nobody can explain. The common assumption is that approvals are simply part of good governance and more is safer. The structural cause is that approvals are created in response to events and are never reviewed when the business, its systems or its prices change.

It differs from [why approval steps pile up as a company grows](/patterns/why-approval-steps-pile-up-as-a-company-grows/), which is about the number of approvals increasing. This pattern is about individual approvals that may once have been well designed, but whose thresholds, approvers and purpose have drifted out of date.

## Diagnosis

- **Thresholds never indexed.** Monetary limits were set years ago and now catch routine purchases that were never meant to need senior sign-off.
- **Controls duplicated by systems.** An approval was introduced before the business had matching, audit trails or role-based access, and now repeats what the system already enforces.
- **Approvers chosen by history.** The chain names people who held authority when it was created, not the roles best placed to judge the request today.
- **Rubber-stamping.** Approval volume is so high that approvers sign in batches, which removes the scrutiny the approval was meant to provide.
- **No recorded purpose.** Nobody wrote down why the approval exists, so nobody feels able to change it.

## Commercial impact

The commercial value at stake is cycle time, capacity and control. Every outdated approval adds waiting time to every request it catches. At a distributor, a purchase that waits until Friday for a signature can mean a stockout on Wednesday, a lost sale and an urgent order at a higher price.

Senior capacity is consumed by low-value signing. An hour a week of a managing director's time on routine approvals is fifty hours a year not spent on customers, suppliers or strategy.

Most importantly, control can be weaker than it looks. An approver signing sixty requests in a batch is unlikely to spot the one that matters, so the business carries the delay of the control without its protection. Meanwhile the risks that have emerged since the rule was written may have no control at all.

## Common misidentification

The first misreading is that the approver is slow. The approver is usually overwhelmed by volume the rule was never designed to create.

The second is to remove approvals wholesale to speed things up. Some approvals enforce separation of duty or meet audit and lender requirements, and removing them can expose the business.

The third is to automate the existing chain exactly as it stands. Routing outdated approvals through a workflow tool makes them faster to request but no more useful to give.

## Possibility

The possibility is to treat approvals as controls with a purpose, a threshold and an owner, reviewed as the business changes. Each approval should state what it protects against, be set at a level that catches the cases that matter, and be assigned to the role best placed to judge them.

Business systems support this kind of design. Microsoft's documentation on [setting up approval users in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-set-up-approval-users) shows approval amount limits per user, unlimited approval for designated people, substitute approvers for absences and an approval chain where a request moves up only until it reaches someone with a high enough limit. It also warns that the same user should not be both a requestor and an approver in a workflow user group. With limits per role, routine purchases can be approved close to the work while larger ones still reach senior people.

## Intervention

List every approval the business requires, starting with the most frequent. For each, record when and why it was introduced, what risk it controls, the current threshold and who approves.

Test each against today's business. Has inflation moved routine activity above the threshold? Does a system control, such as three-way matching or restricted supplier creation, now cover the risk? Is the approver still the right role?

Then redesign. Raise thresholds to match current prices and risk, delegate routine approvals to the roles closest to the work, remove approvals that systems now enforce, and keep or strengthen the ones that provide genuine separation of duty.

Finally, give each approval an owner and a review date, so the chain is revisited every year rather than every decade.

## Practical next actions

1. List every approval in your purchasing, payments and sales processes, with its threshold and approver.
2. Record why each approval was introduced and what risk it was meant to control.
3. Check whether price increases have pushed routine activity above the original thresholds.
4. Identify approvals that duplicate controls your systems already enforce.
5. Redesign limits by role, keeping separation of duty where it matters.
6. Assign each approval an owner and schedule an annual review.

## Common questions

### Will auditors or lenders object if we remove approvals?

They are more interested in whether controls are effective than in how many signatures there are. Document the risk each control addresses and how it is now covered, and keep the separation of duty they expect.

### How often should approval thresholds be reviewed?

At least once a year, and whenever the business changes materially, such as opening a branch, implementing a new system or seeing a significant change in prices.

### What if nobody knows why an approval exists?

Ask whoever owns the related risk, usually finance, what would go wrong without it. If nobody can name a risk the approval controls, it is a strong candidate for removal or redesign.

## Diagnostic questions

- When were your approval thresholds last changed?
- How many approvals does your most senior person sign each week, and how many do they read?
- Can you name the risk each approval controls?
- Do any approvals repeat checks your systems already perform?
- Are approvers chosen by role, or by who held authority when the rule was written?

## Bottom line

Approval chains outlive their purpose because they are created in response to events and never revisited. The result is delay, overloaded approvers and controls that look strong but are not. Give each approval a purpose, a current threshold and an owner, and review it as the business changes.

## Article summary

If senior people sign stacks of routine requests under rules nobody can explain, your approvals have probably outlived their purpose. Redesigning them protects both speed and control. Read more on [manual work and admin](/topics/manual-work-and-admin/), see how a single sign-off can stall work in [why does one approval hold up an entire process](/patterns/why-does-one-approval-hold-up-an-entire-process/), or see how our [business automation](/services/business-automation/) work builds role-based approval workflows. If this sounds familiar, [start a conversation](/contact/) about the approvals your business has outgrown.
