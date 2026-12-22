---
hub: impact
record_id: CPS-264
slug: automation-removing-human-judgement-where-still-required-incorrect-automated-decisions-cost
title: When Automation Replaces Judgement It Still Needs: The Cost of Wrong Decisions
description: Automated holds, rejections and cancellations save time on ordinary cases. When the human review step is removed entirely, the cases that needed context are decided by a rule that cannot see it.
lead: Automated holds, rejections and cancellations save time on ordinary cases. When the human review step is removed entirely, the cases that needed context are decided by a rule that cannot see it.
category: Automation and Integration
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Automation and Integration
commercial_domain: Automation and Integration
primary_pain: Processes are automated end to end so that consequential decisions which still need human context are made by rules that cannot see it
primary_cost_mechanism: Lost customers and margin from wrong holds, rejections and cancellations, reversal and repair labour, errors repeated at scale until noticed, and dispute and regulatory exposure for decisions about individuals
sources:
  - Map - AIRC | https://airc.nist.gov/airmf-resources/playbook/map/
  - Section 71 Automated decision making - POPIA | https://popia.co.za/section-71-automated-decision-making/
related:
  - Automated Messages That Ignore the Exceptions: The Cost of Tone-Deaf Automation | /impact/automated-customer-communication-without-exception-handling-bad-experience-revenue-cost/
  - Export, Fix, Import: The Hidden Cost of Spreadsheets Connecting Core Systems | /impact/spreadsheet-exports-imports-connecting-core-systems-manual-integration-cost/
  - Two Hours of Checking Every Morning: The Cost of Manual Monitoring Work | /impact/manual-checks-reconciliations-notifications-not-automated-monitoring-labour-cost/
summary: Automated holds, rejections and cancellations save time on ordinary cases. When the human review step is removed entirely, the cases that needed context are decided by a rule that cannot see it.
layout: plain
---
## The account that was put on hold automatically

A Cape Town building supplies wholesaler introduced an automated credit control rule: any trade customer with an invoice more than 45 days overdue was placed on hold, and new orders were blocked until payment arrived. The rule replaced a weekly meeting where the credit controller and the sales manager reviewed overdue accounts together. It saved several hours a week and, for most accounts, worked as intended.

Then it blocked the wholesaler's third-largest customer, a contractor whose overdue invoice was the subject of an agreed credit note for damaged stock. The credit controller knew about the dispute. The rule did not. The contractor's site team arrived to collect materials for a pour scheduled that morning and were turned away. By the time the hold was lifted, the contractor had bought from a competitor, and over the next quarter moved a large share of its business there. The rule had done exactly what it was told. What it had removed was the conversation in which someone would have said, "not this one".

## Automation is not the problem; removing the judgement point is

Automation is at its best when it handles high-volume, well-defined work consistently. Problems arise when a process that used to include a human decision is automated end to end, and the decision is replaced by a rule that only captures the typical case. The human step often looked like inefficiency: a meeting, a manual check, a sign-off. In practice it was where context entered the process. That context includes:

- disputes, promises and agreements that live in conversations rather than systems;
- knowledge of a customer's history, importance or circumstances;
- awareness that a data field is unreliable for a particular account or product;
- a sense that an outcome is unusual and should be questioned.

When the judgement point disappears, so does the business's ability to catch the cases the rule was never designed for. This is a broader issue than artificial intelligence. Simple rules in accounting, CRM and workflow tools remove judgement just as effectively as machine learning models. The question of who is accountable for AI-driven outcomes is covered in [automating decisions with AI before defining accountability](/impact/automating-decisions-with-ai-before-defining-accountability-outcome-ownership-cost/). This article focuses on a narrower failure: deciding to take the person out of a decision that still needs one.

## Where judgement is still required

Some decisions are low-risk, reversible and well described by rules. Others are not. Judgement is usually still required where:

- **the consequence is significant or hard to reverse**, such as stopping supply, cancelling a contract, rejecting an application or issuing a large refund;
- **the relevant information is incomplete in the system**, such as disputes, side agreements or recent phone calls;
- **the situation is rare**, so the rule has never been tested against it;
- **the decision affects a person directly**, such as an employee, applicant or individual customer.

The NIST AI Risk Management Framework playbook, under its [Map function](https://airc.nist.gov/airmf-resources/playbook/map/), calls for processes for human oversight to be defined, assessed and documented, and suggests identifying and documenting the system features and capabilities that require human oversight. It also asks whether an appropriate level of human involvement has been implemented in augmented decision-making. The framework was written for AI systems, but the discipline applies to any automated decision rule.

## The legal dimension in South Africa

Where an automated decision concerns an individual, there is also a legal angle. Section 71 of the [Protection of Personal Information Act](https://popia.co.za/section-71-automated-decision-making/) provides that a person may not be subject to a decision with legal consequences, or which affects them to a substantial degree, that is based solely on automated processing of personal information intended to profile aspects such as creditworthiness, reliability, performance or conduct. There are exceptions, for example in connection with a contract where appropriate measures protect the person's legitimate interests, but those measures must include an opportunity to make representations about the decision and sufficient information about the underlying logic. A business that automates decisions about sole proprietors, employees or consumers without a human review route should take advice on whether it is exposed.

## How removed judgement becomes money

The figures below are illustrative.

### Lost customers and revenue

In the wholesaler example, suppose the contractor had been buying R250,000 a month at a 20 percent gross margin. Losing half that volume for a year costs about R300,000 in gross margin, far more than the labour the automation saved.

### Reversal and repair work

Every wrong automated decision has to be found, reversed and explained. Refunds issued incorrectly, orders cancelled in error or employees flagged unfairly all generate hours of correction, often by senior staff.

### Errors at scale

A person making a poor judgement affects one case. A rule with a flaw affects every case that matches it until someone notices. A misconfigured threshold can produce hundreds of wrong outcomes in a week, a pattern related to [silent automation failures](/impact/silent-automation-failures-financial-impact/).

### Regulatory and dispute costs

Decisions about individuals made without a review route can lead to complaints, disputes and the time needed to respond to them.

## Why businesses go too far

The business case for automation is usually built on hours saved, and every human step looks like a cost to remove. Vendors demonstrate fully automated flows. Staff who used to exercise judgement may not be asked what they actually checked. And the cases where judgement mattered are, by definition, unusual, so they rarely feature in the design workshop. The result is a process that is faster on ordinary days and brittle on the days that matter.

## The commercial trigger point

The trigger is usually a visible wrong decision affecting an important customer, employee or supplier, or a complaint that asks who decided and why. The better trigger is the design stage of any automation that stops, rejects, cancels or penalises something. Mellorca's guide on [reducing human error without removing human judgement](/insights/how-to-reduce-human-error-without-removing-human-judgment/) and its piece on [building automation that expects exceptions](/insights/how-to-build-automation-that-expects-exceptions-from-the-start/) cover the design side in more detail.

## What better looks like

In a well-designed process, the rule does the sorting and a person makes the consequential call. Routine cases flow straight through. Cases that meet defined triggers, such as high value, an open dispute, a key account or an unusual pattern, are routed to a named person with the relevant context in front of them. That person can override the rule and records why. Overrides are reviewed monthly to improve the rule. The time saved is smaller than full automation promised, but the losses from wrong decisions are avoided.

## Practical next actions

1. **List the automated decisions that stop, reject, cancel or penalise.** These are the most likely to need a judgement point.
2. **Ask the people who used to make each decision what they checked.** Write down the context the rule does not see.
3. **Define review triggers.** Route high-value, disputed, key-account or unusual cases to a named person before the action is taken.
4. **Allow and record overrides.** Make it easy for that person to stop the rule and note the reason.
5. **Check decisions about individuals against POPIA section 71.** Make sure people can make representations and receive an explanation.
6. **Review wrong outcomes monthly.** Use them to refine rules and triggers rather than to remove the human step.

## Bottom line

Automation saves money on the decisions that rules describe well. Removing judgement from the decisions they do not describe moves the cost from payroll to lost customers, corrections and disputes. The aim is not fewer people in the process, but people placed exactly where their judgement is worth more than the rule.
