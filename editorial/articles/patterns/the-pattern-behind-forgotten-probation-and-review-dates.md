---
hub: patterns
record_id: PAT-187
slug: the-pattern-behind-forgotten-probation-and-review-dates
title: The Pattern Behind Forgotten Probation and Review Dates
description: A probation period ends without a decision, a performance review slips by six months, a contract renewal date passes unnoticed. Why people dates get missed.
lead: A probation period ends without a decision, a performance review slips by six months, a contract renewal date passes unnoticed. Why people dates get missed.
category: People Operations & Internal Service
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: People Operations & Internal Service
pattern_family: People Operations & Internal Service
observable_condition: Probation periods end without a review, annual reviews slip, fixed-term contracts lapse and certifications expire because nobody was reminded in time.
primary_identification: Passive people dates: important employment dates are stored as data in payroll records and spreadsheets but have no owner, lead time or trigger attached.
commercial_value_dimensions: Labour relations risk, retention, management quality, operational and safety compliance, and HR capacity
sources:
  - New Code of Good Practice on Dismissal Effective September 2025 | https://acts.co.za/news/blog/2025/10/code-good-practice-dismissal-2025
  - Run a cloud flow on a schedule in Power Automate - Power Automate | https://learn.microsoft.com/en-us/power-automate/run-scheduled-tasks
related:
  - When offboarding leaves digital access behind | /patterns/when-offboarding-leaves-digital-access-behind/
  - When staff need to ask who approves what | /patterns/when-staff-need-to-ask-who-approves-what/
  - Why does hiring someone create so much internal admin? | /patterns/why-does-hiring-someone-create-so-much-internal-admin/
summary: A probation period ends without a decision, a performance review slips by six months, a contract renewal date passes unnoticed. Why people dates get missed.
layout: plain
---
## Observable condition

A new employee started in March on a three-month probation. In July, someone in HR notices that no probation review took place. The manager assumed HR would remind them. HR assumed the manager had it in their diary. The employee has been working for four months without knowing where they stand. Meanwhile, annual reviews for two teams are overdue, a fixed-term contract expired last week, and a first-aid certificate lapsed in January.

These dates were all known when they were set. They were written in a contract, an offer letter or a spreadsheet. They were simply never connected to anything that would bring them to someone's attention at the right time.

An illustrative example: a logistics company in Ekurhuleni with about 120 staff and one HR officer. Start dates, probation periods and contract end dates are recorded in the payroll system and a spreadsheet. Managers are expected to remember reviews. In a typical quarter, several probation periods end without a formal outcome.

## Realisation

The realisation is that a date stored in a record is not a process. A probation end date sitting in a payroll field does nothing until someone looks at it. If the business depends on people checking records for upcoming dates, some dates will always be missed, because the checking competes with every other priority.

Probation also has legal weight in South Africa. The new Code of Good Practice: Dismissal, which according to [Acts Online's summary](https://acts.co.za/news/blog/2025/10/code-good-practice-dismissal-2025) took effect on 4 September 2025, frames probation as a period to assess an employee's performance and suitability. A probation period that passes without assessment, feedback or a recorded decision undermines that purpose and leaves both the employer and employee uncertain.

**Realisation prompt:** how would your business find out today that a probation period ends next week?

## Identification

This is a passive date pattern. The visible symptom is missed reviews and lapsed dates. The common assumption is that managers are careless or HR is overloaded. The structural cause is that important people dates are stored as data but are not attached to any trigger, owner or workflow.

Related patterns: [the business process that only works because someone remembers](/patterns/the-business-process-that-only-works-because-someone-remembers/), [when a new employee's first months run on emails and memory](/patterns/when-a-new-employees-first-months-run-on-emails-and-memory/) and [why managers keep asking HR for the same reports](/patterns/why-managers-keep-asking-hr-for-the-same-reports/). This article focuses on the dates that drive people decisions.

## Diagnosis

- **Dates live in several places.** Start dates in payroll, probation terms in contracts, certification expiries in a spreadsheet and review cycles in nobody's system.
- **No owner is defined for each date.** It is unclear whether HR or the line manager must act when a date approaches.
- **Reminders are personal.** Where reminders exist, they sit in one person's calendar and disappear when that person leaves or is on leave.
- **There is no lead time.** Even when someone notices, it is on the day itself, leaving no time for a proper review or for the employee to respond.
- **Outcomes are not recorded.** When a review does happen, the decision is in an email, not on the employee's record.

## Commercial impact

The commercial value at stake is people risk, management quality, retention and compliance.

A missed probation review means a probation period has passed without the assessment it exists for. Performance concerns that should have been raised and addressed early become harder to deal with fairly later, and the business may end up managing a poor fit for much longer than intended. Good performers left without feedback lose confidence and are more likely to leave.

Lapsed certifications and licences create operational and safety exposure: a driver with an expired permit or a site worker with a lapsed qualification may not legally do the work. Expired fixed-term contracts that continue without a decision create uncertainty about employment status. Each of these is cheap to prevent and expensive to unwind.

There is also a management cost. When reviews are late and rushed, they are less useful, and managers come to see them as admin rather than a tool.

## Common misidentification

The usual response is a reminder to managers, a stricter policy or a new spreadsheet listing upcoming dates. Each helps for a while. But a spreadsheet that someone must remember to check is the same passive record in a new location. A policy does not create a reminder. The fix is to make dates active.

## Possibility

In a better state, every people date has an owner and a lead time. When an employee is hired, their probation end date automatically creates a review task for the manager several weeks ahead, with a copy to HR. Certification expiries trigger reminders to the employee and their manager well in advance. Review outcomes are recorded on the employee's record. HR sees a simple list of upcoming and overdue items instead of searching for them.

This does not need a large HR system. Scheduled automation, such as the recurrence-based flows described in [Microsoft's guide to running a cloud flow on a schedule](https://learn.microsoft.com/en-us/power-automate/run-scheduled-tasks), can check a list of dates daily and send reminders to the right people.

## Intervention

Start by gathering every people date the business depends on into one list, with an owner and a lead time for each.

## Practical next actions

1. **List the critical dates.** Probation end, review cycle, fixed-term contract end, certification and licence expiry, and any regulated training renewals.
2. **Consolidate them in one place.** Ideally on the employee record in your HR or payroll system, not in a separate spreadsheet.
3. **Assign an owner to each date type.** Make clear whether the manager or HR acts, and who is informed.
4. **Set lead times.** For probation, give the manager enough time to assess, give feedback and allow the employee to respond before the end date.
5. **Automate reminders.** Use a scheduled check that notifies owners as dates approach and escalates overdue items.
6. **Record outcomes.** Capture each review decision on the employee's record, and take labour law advice on probation procedures where needed.

## Diagnostic questions

- How many probation periods ended last year without a recorded outcome?
- Where is each type of people date stored today?
- Who is responsible for acting on each date, and how do they find out?
- How much notice do managers get before a review is due?
- Which lapsed certifications would stop someone from legally doing their job?

## Article summary

Forgotten probation, review and expiry dates are rarely about careless people. They happen because the dates are stored but never attached to an owner, a lead time or a reminder. Making people dates active protects fair process, retention and compliance at very little cost. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine how people dates are tracked in your business and how Mellorca may be able to help.
