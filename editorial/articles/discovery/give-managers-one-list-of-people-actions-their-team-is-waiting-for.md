---
hub: discovery
record_id: DISC-249
slug: give-managers-one-list-of-people-actions-their-team-is-waiting-for
title: Give managers one list of the people actions their team is waiting for
description: Leave, probation, reviews and expiring permits sit in different places. How to show each manager what is due, what is late and what happens if they wait.
lead: Leave, probation, reviews and expiring permits sit in different places. How to show each manager what is due, what is late and what happens if they wait.
category: HR & Workforce Operations
published_date: 2027-01-02
updated_date: 2027-01-02
eyebrow: HR & Workforce Operations
problem_domain: HR & Workforce Operations
problem_owner: HR operations manager for the list, line managers for the actions
budget_owner: HR director or operations director
sources:
  - https://learn.microsoft.com/en-us/dynamics365/human-resources/mss-overview | https://learn.microsoft.com/en-us/dynamics365/human-resources/mss-overview
  - https://www.gov.za/sites/default/files/gcis_document/201409/a75-97.pdf | https://www.gov.za/sites/default/files/gcis_document/201409/a75-97.pdf
  - https://www.gov.za/sites/default/files/gcis_document/202509/53294gen3470.pdf | https://www.gov.za/sites/default/files/gcis_document/202509/53294gen3470.pdf
summary: Leave, probation, reviews and expiring permits sit in different places. How to show each manager what is due, what is late and what happens if they wait.
layout: plain
---
Managers miss people tasks because the tasks are scattered, not because they do not care. Put everything that needs a manager's decision into one list, sorted by due date, with a note of what happens if it is late, and most of the chasing stops.

Follow one warehouse manager through a week. Two leave requests are in the HR app. Overtime for last weekend waits in the timekeeping system. An email from HR three weeks ago asked for a decision on a probation that ends on Friday. A forklift licence lapses this month, according to a spreadsheet that only HR opens. On Thursday payroll phones: the overtime was not approved, so four people will be paid short. The manager is surprised. From the warehouse floor, nothing looked overdue.

## Many tasks, no picture

Each system knows about its own tasks and sends its own reminders. The manager gets eleven notifications from five senders and has to assemble the overall view alone. Dates that matter most, such as the end of probation, often have no notification at all.

HR leaders look for a manager dashboard, better HR reminders or ways to get managers to take responsibility. Dashboards often disappoint here, because they show headcount and turnover when what the manager wanted to know was: what do I have to do today?

## What a manager view can hold

HR systems increasingly offer one. Microsoft's description of the [manager self service workspace](https://learn.microsoft.com/en-us/dynamics365/human-resources/mss-overview) in Dynamics 365 Human Resources lists tiles that can be switched on for a manager's team: pending time-off requests, probations expiring, certificates and identification numbers expiring, screenings expiring, performance reviews and exiting workers. The display of some of these depends on settings chosen by HR, so it is worth checking whether your system already does this and has simply never been configured.

The dates behind these tiles are not mere housekeeping. Under the [Basic Conditions of Employment Act](https://www.gov.za/sites/default/files/gcis_document/201409/a75-97.pdf), an employer must grant annual leave not later than six months after the end of the annual leave cycle. A manager who keeps declining requests may be steering the company past that point without knowing it.

Probation has a purpose as well. The Code of Good Practice: Dismissal, [published in September 2025](https://www.gov.za/sites/default/files/gcis_document/202509/53294gen3470.pdf), describes it as an opportunity for the employer to evaluate the employee's performance and suitability before confirming the appointment, and says that the period should be determined in advance. If the end date passes unnoticed, that opportunity has gone, and the conversation that should have taken place becomes far more awkward.

## Who owns what

HR operations owns the list: which actions appear, where the dates come from and how escalation works. Line managers own the actions. The HR or operations director funds it, and has to back the rule that people actions are part of a manager's job.

Payroll trouble is what usually forces the issue. A run goes out with missing overtime, unpaid acting allowances or leave recorded as absence, and the trail leads back to approvals nobody knew were waiting. A new HR system, a round of new managers or an audit finding on expired licences has the same effect.

## The cost of not seeing

- **Pay corrections.** Each late approval can mean an off-cycle payment, a recalculation and an apology.
- **Decisions by default.** Probation ends, contracts roll over and warnings lapse because the date went by.
- **Safety and legal exposure.** Someone operates equipment on a licence that has run out.
- **HR as a reminder service.** Skilled HR staff spend their days sending emails that say "just following up".
- **Resentful teams.** Employees conclude that their manager ignored them.

The effect on HR's own time is described in [why managers keep asking HR for the same reports](/patterns/why-managers-keep-asking-hr-for-the-same-reports/).

## Why the view is missing

Tasks belong to systems, and systems were bought one at a time. Reminders go out when something is created and not when it becomes urgent. Reporting lines are out of date, so tasks reach a former manager, a fault examined in [when a manager change in HR never reaches approvals](/discovery/when-a-manager-change-in-hr-never-reaches-approvals-reviews-and-org-charts/). And HR sees the full picture in its own reports, so it assumes that managers can too.

## Building the list

**Make an inventory.** List every action a manager must take for their people: approvals, decisions, reviews, renewals, return-to-work conversations, exit steps. Record the system, the date field and what goes wrong if it is late. Most companies find between ten and twenty.

**Start with four.** Choose those that hurt most, typically time and overtime before payroll, leave requests, probation decisions and expiring licences or permits.

**Show the same five columns for all.** Person, action, due date, consequence, link to complete it. The consequence should be concrete: "Overtime will not be paid on the 25th".

**Sort by due date and mark what is late.** Resist charts. A list that can be emptied is satisfying in a way that a gauge is not.

**Send one summary.** Replace separate notifications with a single message at a fixed time, perhaps Monday morning, and a second before the payroll cut-off. If the list is empty, say so.

**Set escalation in advance.** For example, an unapproved item goes to the manager's own manager one working day before cut-off. Tell everyone the rule so that it does not feel like an ambush.

**Name a stand-in.** When a manager is on leave, their list must go to somebody. A list that nobody reads for two weeks recreates the problem.

If your systems cannot be connected yet, HR can build the first version by exporting four reports into one sheet each week. It is tedious, and it will show quickly whether managers use the list and which columns matter.

## Ask three of your managers

- What people decisions are waiting for you right now, and how did you find out?
- When does the next probation in your team end?
- Whose leave has not been taken this cycle?
- Which licences or permits in your team lapse within 60 days?
- Who handles your approvals when you are away?

If the answers involve searching email, the list is needed.

## What good looks like

On Monday a manager opens one page and sees six items. Four take a minute each. One is a probation conversation, booked for Wednesday with HR's notes attached. One belongs to a colleague and is passed on. By the payroll cut-off nothing is waiting. HR looks at a summary by department and spends its time helping the two managers who are struggling, and not reminding the thirty who are fine.

## Where Mellorca fits

Mellorca brings dates and approvals from HR, time and payroll systems into one manager view with sensible reminders, through [business automation](/services/business-automation/). Our [people, time and wellbeing](/topics/people-time-and-wellbeing/) topic has more on giving managers their time back.

## Practical next actions

1. List every action managers must take for their teams, with its system and due date.
2. Check whether your HR system already has a manager view that has not been switched on.
3. Pick the four actions that cause the most damage when late.
4. Build a simple list for three volunteer managers and run it for one payroll cycle.
5. Correct the reporting lines, so that every action reaches the current manager.
6. Agree escalation and stand-in rules, then roll the list out by department.

## Common questions

### Won't managers just ignore another list?

They may, if it is one more on top of the rest. Replace the separate reminders with the single list, show the consequence of each item and keep it short enough to finish.

### How much personal detail should the list show?

Only what is needed to act: the person, the action and the date. Medical, disciplinary or pay details should stay in the source system behind its own access rules.

### Should HR complete actions for managers who are late?

Only in an agreed emergency, such as protecting someone's pay, and it should be recorded. If it becomes routine, the responsibility has moved to HR without anyone deciding that it should.

*Method note: the warehouse scenario is illustrative. Product features are from the Microsoft page cited and depend on configuration. The legal references are general summaries; the Act linked is the version originally published and has since been amended.*
