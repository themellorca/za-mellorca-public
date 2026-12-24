---
hub: discovery
record_id: DISC-238
slug: hand-drawn-organisation-charts-fall-behind-real-reporting-lines
title: Why the organisation chart is always behind the real reporting lines
description: Org charts kept as slides are redrawn after the fact, hiding acting heads, vacancies and dotted lines. How to generate the chart from a maintained reporting-line field before a new HR system goes live.
lead: Org charts kept as slides are redrawn after the fact, hiding acting heads, vacancies and dotted lines. How to generate the chart from a maintained reporting-line field before a new HR system goes live.
category: HR & Workforce Operations
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: HR & Workforce Operations
problem_domain: HR & Workforce Operations
problem_owner: HR manager or people operations lead
budget_owner: HR director, COO or managing director
sources:
  - Org Explorer - Microsoft Support | https://support.microsoft.com/en-us/people-skills/org-explorer
  - Microsoft 365 Organizational Data Service - Attribute reference - Microsoft 365 Apps | https://learn.microsoft.com/en-us/viva/orgdata-attributes
  - Plan cloud HR application to Microsoft Entra user provisioning - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/app-provisioning/plan-cloud-hr-provision
related:
  - Employee onboarding leaves HR chasing every other department | /discovery/employee-onboarding-leaves-hr-chasing-multiple-departments/
  - Why payroll keeps receiving late or incomplete employee changes | /discovery/payroll-receives-late-or-incomplete-employee-changes/
  - Why benefit changes get typed into HR, payroll and the provider separately | /discovery/benefit-changes-keyed-separately-into-hr-payroll-and-provider-portals/
summary: Org charts kept as slides are redrawn after the fact, hiding acting heads, vacancies and dotted lines. How to generate the chart from a maintained reporting-line field before a new HR system goes live.
layout: plain
---
A logistics company with depots in Johannesburg, Durban and Gqeberha keeps its organisation chart as a slide deck. The HR officer redraws it each quarter from memory and a few emails. During the year two depot managers swap sites, a new finance team is formed with an acting head, and three supervisors start reporting to a regional operations manager instead of directly to the depot managers. The deck still shows last year's structure. When the company starts implementing a new HR system, the consultant asks for a list of every employee and their manager. Nobody can produce it with confidence. The chart in the deck, the reporting lines in the email directory and what people actually do are three different pictures.

## The problem in plain language

An organisation chart is meant to answer simple questions: who reports to whom, which roles are vacant, and who is acting in a role. In many small and mid-sized businesses the chart is a drawing, maintained by hand in presentation or diagram software, separate from any system that records employees. It is updated when someone has time, usually after a reorganisation is already finished. Between updates, the real reporting lines change through promotions, acting appointments, new teams and informal arrangements that nobody writes down.

The result is a chart that is always somewhat wrong. New employees use it to work out who to ask and get the wrong answer. Managers use it to plan and find people missing or listed twice. And when the business wants to automate anything that depends on reporting lines, there is no reliable data to start from.

## What HR leaders are actually trying to solve

HR managers describe this as "our org chart is never up to date" or "we only find out about reporting changes after they happen". What they want is a chart that is drawn from data rather than redrawn by hand, so that recording a reporting change in one place updates the picture everyone sees. They also want the chart to show what a drawing hides: vacancies, acting appointments and dotted-line relationships.

## How charts are generated from data

Modern workplace tools draw organisation charts from a manager field on each person's record rather than from a drawing. Microsoft's support article on [Org Explorer](https://support.microsoft.com/en-us/people-skills/org-explorer) states that the chart comes from Microsoft Entra ID, and that if the organisation does not hold manager relationship data there, users cannot see the chart at all. Microsoft's [organizational data attribute reference](https://learn.microsoft.com/en-us/viva/orgdata-attributes) lists the fields an HR source can supply, including the manager's email, the manager's employee ID, cost centre, division, and a separate attribute for dotted-line managers with a relationship label such as project lead. The same principle applies in most HR systems with a built-in chart: the chart is only as current as the reporting-line field behind it.

That moves the problem. Once the chart is generated, the question is no longer who redraws the slide, but who maintains the reporting-line field and when. Microsoft's guide to [planning cloud HR provisioning](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/plan-cloud-hr-provision) describes the HR system as the authoritative source: when the manager is updated in the HR application, the directory is updated to match.

## Why this becomes urgent

A new HR system is the usual trigger. Implementation requires a clean employee list with a manager for every person, and building that list exposes how far the drawn chart has drifted from reality. Getting it right at go-live matters, because the new system will use reporting lines for leave approvals, performance reviews and self-service access from the first day.

## The economic consequence

The visible cost is HR time spent redrawing charts and answering "who does this person report to?" The larger cost appears when reporting lines are used by other processes. Leave requests and expense claims routed to the wrong manager wait or get approved by someone without authority. Workforce planning based on a wrong chart misses vacancies and double counts roles. During an HR system implementation, weeks can be spent reconstructing reporting lines through interviews that a maintained field would have answered in minutes.

## The root cause

The root cause is that reporting lines are treated as a picture rather than as data with an owner. There is no field that HR is responsible for keeping current, and no event, such as a transfer, promotion or acting appointment, that requires it to be updated. A second cause is that the drawing tries to show structures the data cannot capture: dotted lines, acting heads and vacancies get added as boxes and notes, so nothing behind the drawing records them. A third cause is timing. Reorganisations are often decided in meetings and implemented informally weeks before anyone tells HR. The existing article on [manager changes that never reach approvals and org charts](/discovery/when-a-manager-change-in-hr-never-reaches-approvals-reviews-and-org-charts/) covers what happens after HR is updated; this problem sits earlier, before reporting lines are recorded at all.

## A practical intervention

Stop drawing the chart. Choose the system that will hold the reporting-line field, normally the HR system, and generate the chart from it.

Clean the data once, properly. Send every manager a list of the people the records say report to them and ask them to confirm or correct it within a week. Record acting appointments with an end date, and record dotted-line relationships separately where your system supports them.

Make a reporting change a recorded event. Transfers, promotions, acting appointments and new teams should go through a short HR form that updates the manager field on the effective date, not after the fact.

Show vacancies as positions. If your HR system supports position management, record roles as positions that can be empty, so the chart shows gaps instead of hiding them.

Review quarterly. A short report of people without a manager, managers who have left, and acting appointments past their end date keeps the data honest. Staff who are unsure [who approves what](/patterns/when-staff-need-to-ask-who-approves-what/) are often a sign that this review is not happening.

## Diagnostic questions

- When was your organisation chart last updated, and from what information?
- Could you produce a list of every employee and their current manager today?
- How are acting appointments and dotted-line relationships recorded?
- Who must be told when a reporting line changes, and how?
- Does your chart show vacant roles, or only people?

## What good looks like

The chart is generated from the HR system and nobody redraws it. Every employee has a manager on record, acting appointments carry end dates, and dotted-line relationships are held separately from the formal line. Reporting changes are recorded on their effective date, and a quarterly exception report is short. When a new system needs reporting lines, the list already exists.

## Where Mellorca fits

Mellorca helps businesses clean reporting-line data before an HR system goes live, decide which system owns it, and connect it to the directory and approval tools that depend on it, through [systems implementation and integration](/services/systems-implementation-integration/). Related reading sits under our [integration and disconnected systems](/topics/integration-and-disconnected-systems/) topic.

## Practical next actions

1. Export every employee with the manager currently recorded in your HR system, payroll or email directory.
2. Send each manager the list of people shown as reporting to them and ask for corrections within a week.
3. Decide which system owns the reporting-line field and record acting appointments with end dates.
4. Add a short reporting-change form to your transfer, promotion and acting appointment process.
5. Generate the organisation chart from the system and retire the hand-drawn version.
6. Run a quarterly report of employees without a manager and acting appointments past their end date.

## Common questions

### Can a generated chart show dotted-line reporting?

Some tools support a separate dotted-line manager field with a relationship label. Where yours does not, record the relationship elsewhere and keep the formal manager field for the line that approvals follow.

### Should we clean reporting lines before or after the new HR system goes live?

Before. The new system will use reporting lines for approvals from the first day, so loading unverified data simply moves the old errors into a new place.

### Who should be responsible for keeping the reporting-line field current?

HR should own the field, but line managers must report changes on time. The quarterly exception report shows whether that arrangement is working.

*Method note: this article uses Microsoft documentation to illustrate how organisation charts are generated from manager data held in an HR source or directory. Other HR systems work on the same principle, so check the documentation for the tools you use. The scenario is illustrative.*
