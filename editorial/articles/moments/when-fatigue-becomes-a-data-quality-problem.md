---
hub: moments
record_id: STORY-ANGLE-000222
slug: when-fatigue-becomes-a-data-quality-problem
title: When Fatigue Becomes a Data Quality Problem
description: Records captured at the end of a long shift or late at night carry the marks of the tired person who entered them. Treating fatigue as a cause of bad data, not a character flaw, changes what a business fixes.
lead: Records captured at the end of a long shift or late at night carry the marks of the tired person who entered them. Treating fatigue as a cause of bad data, not a character flaw, changes what a business fixes.
category: Health, Safety and Wellbeing
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Health, Safety and Wellbeing
thematic_domain: health_safety_and_wellbeing
human_situation: A site supervisor finishes a twelve-hour day and then types up job cards, stock counts and hours worked at home after dinner; the next week the office spends hours untangling the mistakes.
human_dividend: Predictability: when records are captured at the point of work, in short steps, with checks built in, people can trust the numbers and stop spending tired evenings on capture and mornings on correction.
trade_off: Capturing at the point of work needs devices, connectivity and a little time during the shift; validation rules can frustrate people if badly designed; some after-hours capture will remain; measuring errors can feel like surveillance if handled carelessly.
epistemic_state: HYPOTHESISED: reasoned from HSE guidance on fatigue and human failure and common small-business practice, not from measured error rates in South African businesses; the worked example is illustrative.
sources:
  - Fatigue - HSE | https://www.hse.gov.uk/humanfactors/topics/fatigue.htm
  - Managing human failures: Overview - HSE | https://www.hse.gov.uk/humanfactors/topics/humanfail.htm
related:
  - Why Security Incidents Carry a Human Cost Too | /moments/the-human-cost-of-a-security-incident-beyond-the-servers/
  - The sleep lost over a system nobody else understands | /moments/the-sleep-lost-over-a-system-only-one-person-understands/
  - When Being On-Call Means Never Quite Resting | /moments/when-being-on-call-means-never-quite-resting/
summary: Records captured at the end of a long shift or late at night carry the marks of the tired person who entered them. Treating fatigue as a cause of bad data, not a character flaw, changes what a business fixes.
layout: plain
---
The timesheet says a technician worked 48 hours on Tuesday. The stock sheet shows 400 bags of cement where there should be 40. A customer is invoiced twice for the same call-out. None of these errors came from carelessness in the usual sense. They came from the same place: a capable person typing up the day's records at nine at night, after a twelve-hour shift, at a kitchen table, with a phone that keeps lighting up.

This piece looks at how tiredness turns into bad data, and why that matters for the people involved as much as for the spreadsheets. It is a hypothesis reasoned from established guidance on fatigue and human error, not a measurement of error rates in any particular business.

## What tiredness does to careful people

Fatigue is not a moral failing. The UK Health and Safety Executive describes [fatigue](https://www.hse.gov.uk/humanfactors/topics/fatigue.htm) as a decline in mental or physical performance that follows prolonged exertion, lost sleep or disruption of the body clock. Its effects include slower reactions, weaker information processing, memory lapses and reduced attention. The same guidance connects fatigue to excessive working hours and poorly designed shift patterns, and notes that monotonous work makes it more likely.

Data capture at the end of a long day sits right in that zone. It is repetitive, it relies on memory of what happened hours earlier, and it is usually done when concentration is lowest. Transposed digits, a missed row, a job entered under the wrong customer or a quantity typed with an extra zero are exactly the kind of small failures a tired brain produces.

## An illustrative example

An illustrative example, not a real case: a small building maintenance contractor in Polokwane runs four teams. Each supervisor keeps notes on paper during the day and types up job cards, materials used and hours worked in the evening, because the office wants everything in by the next morning. Most nights this happens between eight and ten o'clock.

The office administrator spends the first two hours of each day querying entries that do not add up. Invoices go out late or wrong. Payroll queries pile up at month end. The supervisors feel criticised for errors they know they make when exhausted, and the administrator feels like a detective. Nobody is lazy. The workflow simply puts the most error-prone task at the most error-prone time of day. The same pattern appears in [the late night spent reconciling two spreadsheets](/moments/the-late-night-spent-reconciling-two-spreadsheets/).

## The human tax: safety, wellbeing and energy

The first cost is to the people doing the capture. Evening admin extends a working day that was already long, eats into rest and sleep, and leaves less in the tank for the next morning. For supervisors who drive or operate equipment, a shortened night is a safety matter as well as a comfort one. The theme is close to [why I'll do it tonight became the default plan](/moments/why-ill-do-it-tonight-became-the-default-plan/): the evening quietly becomes the place where the day's leftover work goes.

The second cost is to dignity and morale. When errors surface, they are usually traced to a name. The HSE's guidance on [human failure](https://www.hse.gov.uk/humanfactors/topics/humanfail.htm) describes slips and lapses as normal and predictable, notes that training cannot eliminate them, and favours redesigning the task over stopping at operator error. A business that blames the tired supervisor rather than the timing of the task is repeating the pattern described in [why system-caused errors end up logged as human error](/moments/why-system-caused-errors-end-up-logged-as-human-error/).

## Why this is a data quality problem, not only a welfare one

Owners sometimes treat staff wellbeing and data accuracy as separate topics, handled by different conversations. In this case they share a root cause. The quality of a record depends on the state of the person creating it and the conditions they create it in. If capture reliably happens when people are depleted, errors are not random. They are a predictable output of the workflow.

That has practical consequences. Rework costs office time. Wrong invoices cost customer trust. Wrong hours cost payroll accuracy and can trigger disputes. Wrong stock figures lead to over-ordering or running out on site. The business ends up paying twice: once in the evening hours, and again in the correction effort the next day.

## The human dividend: predictability

The dividend here is predictability, for both the people and the numbers. When records are captured close to the work, in short steps, with simple checks, supervisors can finish their day when the shift ends. The office can trust what it receives. Payroll, invoicing and stock stop generating surprises, and people stop bracing for the morning round of queries.

## What could realistically change

The aim is not to add more checking on top of tired capture. It is to move capture to a better moment and make it lighter:

- **Capture at the point of work.** A short form on a phone at the end of each job takes a minute while the details are fresh, instead of twenty minutes of recall at night.
- **Use defaults and lists.** Pick customers, jobs and materials from lists instead of typing them. Set sensible limits, so a 48-hour day or a stock quantity ten times the usual is flagged before it is saved.
- **Change the deadline.** If the office does not need records until midday, stop asking for them by the next morning.
- **Share the load.** Where a supervisor is also running a team and driving, consider whether a team member could log materials or a photo of the job card could be captured by the office.
- **Look at hours, not just records.** The HSE guidance on fatigue treats frequent overtime as a possible sign of inadequate staffing. Evening admin is a form of unrecorded overtime.

Not all of this needs software. Moving a deadline, shortening a form and agreeing that capture happens on site before leaving are process decisions. Where night work is unavoidable, the discussion in [when night-shift exceptions keep landing on the same few people](/moments/when-night-shift-exceptions-keep-landing-on-the-same-few-people/) covers how to share it more fairly.

## Practical next actions

1. **Find out when capture happens.** Ask staff when they actually enter each type of record, and note which ones are done after hours.
2. **Trace last month's errors to a time of day.** Pick the corrections the office made and check when the original entries were made. Look for a pattern before drawing conclusions about people.
3. **Move one record to the point of work.** Choose the most error-prone record and pilot a short phone form completed at the end of each job.
4. **Add three sense checks.** Set limits on hours per day, quantities and duplicate invoices so obvious slips are caught at entry.
5. **Relax deadlines that do not need to be tight.** Agree realistic submission times so evening capture stops being the default.

## The business outcome

Records captured close to the work and checked at entry need less correction. Invoices go out on time and are right the first time. Payroll queries fall. The office administrator moves from detective work to useful work, and supervisors arrive in the morning rested enough to run their teams safely.

## The trade-off

Point-of-work capture needs phones, data and connectivity on site, and a few minutes during the shift that the business has to accept as working time. Validation rules can become irritating if they block legitimate entries, so they need to be tuned with the people who use them. Some after-hours capture will remain in busy periods. Tracking where errors come from must be handled carefully, or it will feel like surveillance rather than support.

## Why it matters

A record is a small act of attention, made by a person at a particular moment. When a business designs its workflow so that those moments fall at the end of exhausted days, it gets tired data and tired people. Treating fatigue as a cause of error, rather than evidence of carelessness, lets owners fix the process and lets the people doing the work go home when the work is done.
