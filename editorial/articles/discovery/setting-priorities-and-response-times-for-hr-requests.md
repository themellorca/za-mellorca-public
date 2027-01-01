---
hub: discovery
record_id: DISC-248
slug: setting-priorities-and-response-times-for-hr-requests
title: Setting priorities and response times for HR requests
description: A payslip error and a letter for the bank land in the same queue. How to set four HR priority levels, honest response times and a clock both sides can see.
lead: A payslip error and a letter for the bank land in the same queue. How to set four HR priority levels, honest response times and a clock both sides can see.
category: HR & Workforce Operations
published_date: 2027-01-01
updated_date: 2027-01-01
eyebrow: HR & Workforce Operations
problem_domain: HR & Workforce Operations
problem_owner: HR operations manager or HR shared services lead
budget_owner: HR director or chief operating officer
sources:
  - Manage cases and requests in Dynamics 365 - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/business-processes/hire-to-retire-manage-cases-requests
  - Setting up SLAs - Jira Service Management Data Center 11.3 - Atlassian Documentation | https://confluence.atlassian.com/servicemanagementserver/setting-up-slas-939926373.html
related:
  - Why employee documents collected by email attachment get lost and exposed | /discovery/employee-documents-collected-as-email-attachments-scatter-personal-information/
  - One place to see every employee background and compliance check | /discovery/one-place-to-see-every-employee-background-and-compliance-check/
  - Why benefit changes get typed into HR, payroll and the provider separately | /discovery/benefit-changes-keyed-separately-into-hr-payroll-and-provider-portals/
summary: A payslip error and a letter for the bank land in the same queue. How to set four HR priority levels, honest response times and a clock both sides can see.
layout: plain
---
Rank HR requests by what happens if they wait, give each rank a response time, and publish both. Four levels are enough: harm or legal deadline, pay, work blocked, everything else. That replaces the current method in most HR teams, which is to answer whoever is standing at the desk.

A normal Tuesday in a 300-person retail business might bring a request for a bank letter, a question about maternity leave, a missing overtime payment, a harassment report and a manager who wants a job description by noon. All five arrive as email. The manager phones twice and gets the job description by noon. The overtime query is answered on Thursday, a day after the payroll cut-off. The harassment report is read on Wednesday evening.

## Why "first come, first served" fails

HR work varies more than most service work. Some requests are trivial, others change someone's life, and the subject line does not always tell you which. Without a rule, urgency is decided by volume, seniority and the mood of the day. Employees learn that chasing works, so everybody chases.

HR managers who look for a remedy search for HR service desk software, HR ticketing or sample HR SLAs. Those are useful once the team has agreed what "urgent" means. Software installed before that simply displays the disagreement more neatly.

## What a service level needs

The building blocks are standard. Microsoft's guidance on [managing HR cases and requests](https://learn.microsoft.com/en-us/dynamics365/guidance/business-processes/hire-to-retire-manage-cases-requests) describes cases, queues in which they wait, and service-level agreements that define what happens when a case is opened, such as how long a response should take. Its examples of typical cases run from benefits questions to reports of harassment and safety issues, which shows the range one queue has to cope with.

Atlassian's documentation on [setting up SLAs](https://confluence.atlassian.com/servicemanagementserver/setting-up-slas-939926373.html) is helpful on the mechanics even if you use something else. A clock needs a start condition, a stop condition and, if you wish, a pause, such as while waiting for the customer. Goals can differ by type of request, and a calendar tells the clock which hours count. It recommends basing goals on things that stay fairly constant, such as priority, instead of a status that keeps changing.

Some deadlines are not yours to set. The [Basic Conditions of Employment Act](https://www.gov.za/sites/default/files/gcis_document/201409/a75-97.pdf), for example, says that an employer must grant annual leave not later than six months after the end of the annual leave cycle. A leave query from somebody close to that limit deserves more than the standard turnaround. Your payroll cut-off is a deadline of a similar kind: a small question on the 22nd becomes a wrong payslip on the 25th.

## Who decides

The HR operations manager or shared services lead owns the levels and the reporting. Payroll must agree the pay-related targets, since it often does the work. The HR director or chief operating officer approves the promises, because they imply staffing.

A new HR system is the usual occasion. The project team reaches the screen that asks for priorities and response times, and finds that nobody has any. It is tempting to accept the defaults. Better to pause for a week and decide, as the settings will shape behaviour for years. Growth, an employee survey that complains about HR, or a grievance that was missed will also prompt the discussion.

## The cost of no standard

- Pay errors that could have been fixed before the run are corrected afterwards, with a second payment and an unhappy employee.
- Serious matters wait among routine ones, which raises both human and legal risk.
- HR staff are interrupted all day by people asking whether their request has been seen.
- The quiet employees, often in branches and on shifts, wait longest.
- HR cannot make a case for more people, as it cannot show how much work arrives or how long it takes.

The strain of constant status questions is a wider pattern, explored in [why internal service can be as frictional as customer service](/patterns/why-internal-service-can-be-as-frictional-as-customer-service/).

## Setting the levels

**Level 1: harm or legal deadline.** Safety, harassment, violence, suspected fraud, anything with a statutory date. A named person responds within hours, and it never waits in a general queue. Restrict who can see it.

**Level 2: pay.** Errors or changes that affect the next payroll. The target depends on the calendar: same day in the week before cut-off, two working days otherwise.

**Level 3: work blocked.** Someone cannot start, travel or be placed on a roster until HR acts. One or two working days.

**Level 4: routine.** Letters, policy questions, record updates. Three to five working days, or immediately through self-service.

The times are examples. Base yours on what the team achieves now. Measure the present position for a month, set a target you can meet most of the time, and tighten it later. A promise that is broken weekly is worse than no promise.

**Separate response from resolution.** "We have your request, and Lindiwe is handling it by Thursday" settles most anxiety. Set one target for that reply and another for finishing.

**Be strict about pausing.** The clock may pause while you wait for the employee. It should not pause because payroll is busy.

**Let the form set the priority.** Ask what the request is about and work out the level from the answer. If people can choose "urgent", they will.

**Protect level 1.** Offer a separate confidential route, and make sure that reports sent to the wrong place are moved at once.

**Publish and review.** Put the levels on one page for all staff. Each month, look at what missed its target and why.

## Is your HR queue under control?

- If two requests arrive now, would two HR colleagues put them in the same order?
- How would a harassment report sent to the general inbox be noticed today?
- What is your cut-off for pay queries, and do employees know it?
- Can an employee see the status of a request without asking?
- Which kind of request misses its target most often?

## What good looks like

An employee submits a form, gets a reference, a name and a date, and stops worrying. Pay queries are cleared before each cut-off. Sensitive reports reach a trained person within hours. The monthly report shows volume, performance by level and the main causes of delay, and it leads to changes, for example a self-service letter that removes sixty requests a month.

Requests need to be visible before they can be ranked. If yours still live in email, begin with [employee HR queries in shared inboxes without case tracking](/discovery/employee-hr-queries-in-shared-inboxes-without-case-tracking/).

## Where Mellorca fits

Mellorca works with HR teams to define levels, build request forms and set the clocks in the HR or service tool they have chosen, through [business automation and AI workflows](/services/business-automation-ai-workflows/). For more on the load that unclear work puts on people, see [people, time and wellbeing](/topics/people-time-and-wellbeing/).

## Practical next actions

1. Export or tally one month of HR requests by type, date received and date finished.
2. Sort them into the four levels and note how long each level took.
3. Agree draft targets with payroll and test them against the month you measured.
4. Create a request form that sets the level from the type of request.
5. Set up a separate confidential route for level 1 and name who watches it.
6. Publish the one-page standard, run it for a quarter and then adjust the targets.

## Common questions

### Should senior managers get faster service?

Not automatically. Priority should follow the consequence of waiting. A manager whose request blocks a new hire will qualify on that basis, just like anybody else.

### What if we cannot meet the targets?

Set them at a level you can reach most of the time and publish the results. If demand still exceeds capacity, the data will show which request types to automate or staff.

### Do we need new software to start?

No. A form, a shared list and a rule for each level will prove the approach. Those same rules can then be configured in the HR system once they have been tested.

*Method note: the retailer, names and target times are illustrative. Tool behaviour is drawn from the Microsoft and Atlassian pages cited. Check current legislation, as the Act linked is the version originally published and has since been amended.*
