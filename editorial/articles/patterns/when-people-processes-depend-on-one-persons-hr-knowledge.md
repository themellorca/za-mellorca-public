---
hub: patterns
record_id: PAT-190
slug: when-people-processes-depend-on-one-persons-hr-knowledge
title: When People Processes Depend on One Person's HR Knowledge
description: Overtime rules, contract renewals and disciplinary steps often live in one HR person's memory. Here is why that is a resilience and compliance risk, and how to capture it.
lead: Overtime rules, contract renewals and disciplinary steps often live in one HR person's memory. Here is why that is a resilience and compliance risk, and how to capture it.
category: People Operations & Internal Service
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: People Operations & Internal Service
pattern_family: People Operations & Internal Service
observable_condition: Managers and staff route every leave, contract, pay-rule and disciplinary question to one HR person, and tasks stall or go wrong when that person is away.
primary_identification: Key-person dependency in people operations: HR rules, timelines and procedures were never captured as defined processes with steps, owners and shared records.
commercial_value_dimensions: Resilience, employment compliance risk, management capacity and consistent employee experience
sources:
  - Basic Conditions of Employment Act 75 of 1997 - South African Government | https://www.gov.za/documents/basic-conditions-employment-act
  - Business process flows overview - Power Automate | https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview
related:
  - Why HR Data Is Different in Payroll, IT and Operations | /patterns/why-hr-data-differs-between-payroll-it-and-operations/
  - Why does hiring someone create so much internal admin? | /patterns/why-does-hiring-someone-create-so-much-internal-admin/
  - When a new employee's first months run on emails and memory | /patterns/when-a-new-employees-first-months-run-on-emails-and-memory/
summary: Overtime rules, contract renewals and disciplinary steps often live in one HR person's memory. Here is why that is a resilience and compliance risk, and how to capture it.
layout: plain
---
## Observable condition

A hospitality group in George runs two guest houses, a restaurant and a small conference venue, with around 90 staff. For eleven years one HR administrator has handled everything people-related. She knows how the group calculates overtime for split shifts, which forms a manager must complete before a disciplinary hearing, how to process a staff member's maternity leave, and which seasonal workers are on fixed-term contracts that need renewing in November.

Most of this is not written down. Managers phone her. New supervisors learn by asking her. When she took three weeks of leave last year, a contract renewal was missed, a payroll query went unanswered until she returned, and a disciplinary process had to be restarted because a step had been skipped.

Everyone agrees she is excellent. Nobody has asked what happens if she leaves.

## Realisation

The realisation is that the business does not have people processes; it has a person who runs them. Her knowledge is valuable, but while it lives only in her memory and her inbox, every leave application, contract renewal and disciplinary step depends on her being available and remembering correctly.

That is a fragile arrangement for work that carries legal obligations. The [Basic Conditions of Employment Act 75 of 1997](https://www.gov.za/documents/basic-conditions-employment-act) sets out the basic conditions of employment that South African employers must observe. Applying those conditions consistently should not depend on one employee's recall.

**Realisation prompt:** list the five people-related tasks your HR person handled last month that nobody else could have completed without asking them. What would have happened if they had been away?

## Identification

This is a pattern of key-person dependency in people operations. The visible symptom is that managers and staff route every HR question to one individual. The common assumption is that HR work is too nuanced to standardise. The structural cause is that procedures, rules and timelines have never been captured as defined processes with steps, owners and records.

It is a specific case of [why procedure knowledge disappears when someone leaves](/patterns/why-procedure-knowledge-disappears-when-someone-leaves/). In people operations the consequences are sharper, because mistakes affect pay, contracts and fair treatment.

## Diagnosis

- **Rules live in memory.** How overtime, shift allowances or leave are applied in practice has never been written in one place.
- **Timelines are personal.** Probation reviews, contract end dates and renewals are tracked in a private diary or spreadsheet.
- **Procedures are verbal.** Managers are talked through a disciplinary or grievance process each time rather than following a defined route.
- **Records are scattered.** Signed forms, warnings and correspondence sit in a personal mailbox or a cabinet only one person uses.
- **No second person is trained.** Cover during leave means questions wait rather than being answered.

## Commercial impact

The commercial value at stake is resilience, compliance risk, management capacity and employee experience.

Resilience is the most obvious. Illness, resignation or retirement of one person can stall payroll queries, contract renewals and staffing decisions at the worst possible time, such as the start of a busy season.

Compliance risk follows. A skipped procedural step or a missed contract date can turn a routine matter into a dispute. Defending a decision is harder when the record of what was done and when is incomplete.

Management capacity is consumed as well. Supervisors cannot act on people matters without first reaching the HR person, so small decisions wait.

Employees notice too. When answers depend on who is available, staff receive inconsistent treatment, which undermines trust.

## Common misidentification

The usual response is to ask the HR person to "write everything down". Without structure or time set aside, this produces a long document nobody reads, and it ages quickly.

Another response is to hire a second HR person who learns by shadowing. That spreads the knowledge to two memories rather than into the business.

A third is to buy an HR system and assume the problem is solved. A system that stores employee records does not, by itself, capture how decisions are made or in what order steps must happen.

## Possibility

The possibility is that each recurring people process, such as onboarding, leave, contract renewal, disciplinary action and exit, exists as a defined sequence of steps with required information, owners and dates. Managers follow the route; the system prompts them; and the record builds as they go. The HR specialist moves from answering routine questions to improving the processes and handling genuinely complex cases.

Workflow tools make this practical. [Microsoft's overview of business process flows](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview) describes defining stages and steps that guide people through a process, making steps required before the next stage can begin, and helping new staff get up to speed and avoid mistakes. Other HR and workflow platforms provide similar guided processes. The tool matters less than capturing the steps first.

## Intervention

Start with the HR specialist, not the software. Ask them to list the recurring processes they run and rank them by risk and frequency. Take the top three and map each one as a sequence of steps, with the information needed, the person responsible and the time limit for each.

Move dates out of private diaries into a shared, rule-based schedule, so contract end dates and reviews trigger reminders to the manager as well as to HR.

Store records against the employee in one agreed place, rather than in personal mailboxes. Then train a second person on each process using the written route, not by shadowing. Where steps repeat, [business automation](/services/business-automation/) can send reminders, collect forms and route approvals.

## Practical next actions

1. List every recurring people process your HR person handles and rank them by risk and frequency.
2. Map the top three as written steps with owners, required information and time limits.
3. Move contract end dates, probation reviews and renewals into a shared schedule with automatic reminders.
4. Agree one place where every employee document and decision record is stored.
5. Train a second person to run each mapped process from the written steps.
6. Test the processes during the HR person's next leave and fix what breaks.

## Common questions

### Is it realistic to document HR processes in a small business?

Yes, if you start with the few processes that recur and carry the most risk. A clear list of steps for onboarding, leave and contract renewals covers a large share of routine HR work.

### Will standardising HR processes make them impersonal?

Not usually. Consistent steps free the HR specialist to spend more time on the conversations and judgement calls that matter, and they help ensure staff are treated the same way.

### What should we do first if our HR person is about to leave?

Prioritise the time-bound items. Capture contract end dates, pending disciplinary matters and open leave cases in a shared list before anything else, then map the most frequent processes.

## Diagnostic questions

- Which HR tasks stopped or slowed the last time your HR person was away?
- Where are contract end dates and probation reviews tracked, and who can see them?
- Could a new supervisor run a disciplinary process correctly without phoning HR?
- Are employee records stored in a shared place or in individual mailboxes?

## Bottom line

When people processes depend on one person's knowledge, the business is exposed every time that person is unavailable. Capturing the steps, dates and records as defined processes protects compliance and continuity while freeing the specialist to do higher-value work.

## Article summary

If every HR question in your business ends with "ask her" or "ask him", the knowledge that keeps people processes running is concentrated in one place. Turning that knowledge into defined, shared processes reduces risk and gives managers the confidence to act. Related reading sits under [resilience and key-person risk](/topics/resilience-and-key-person-risk/). If this is familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where people knowledge is concentrated in your business and how Mellorca may be able to help.
