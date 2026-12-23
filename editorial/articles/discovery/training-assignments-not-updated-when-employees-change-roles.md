---
hub: discovery
record_id: DISC-234
slug: training-assignments-not-updated-when-employees-change-roles
title: Training assignments that don't change when employees change roles
description: A promoted or transferred employee keeps the training plan of their old job, and nobody notices until an incident or audit. How to make a role change update required training automatically.
lead: A promoted or transferred employee keeps the training plan of their old job, and nobody notices until an incident or audit. How to make a role change update required training automatically.
category: HR & Workforce Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: HR & Workforce Operations
problem_domain: HR & Workforce Operations
problem_owner: HR operations manager or training coordinator
budget_owner: HR director or operations director
sources:
  - https://www.gov.za/sites/default/files/gcis_document/201409/act85of1993.pdf | https://www.gov.za/sites/default/files/gcis_document/201409/act85of1993.pdf
  - What are lifecycle workflows? - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/what-are-lifecycle-workflows
related:
  - Why payroll keeps receiving late or incomplete employee changes | /discovery/payroll-receives-late-or-incomplete-employee-changes/
  - When a manager change in HR never reaches approvals, reviews and org charts | /discovery/when-a-manager-change-in-hr-never-reaches-approvals-reviews-and-org-charts/
  - Why remote starters' equipment requests sit outside the onboarding process | /discovery/remote-starter-equipment-requests-disconnected-from-hr-onboarding/
summary: A promoted or transferred employee keeps the training plan of their old job, and nobody notices until an incident or audit. How to make a role change update required training automatically.
layout: plain
---
A food manufacturer in the Vaal promotes a packer to line supervisor and moves a dispatch clerk into the warehouse to cover a vacancy. Payroll processes the new pay grades a month late, after both employees query their payslips, and HR updates their job titles at the same time. Nobody tells the training coordinator. The new supervisor never attends the supervisor safety course, and the former clerk starts loading trucks in the warehouse without the induction for that area. Three months later an incident review asks for proof that the person involved was trained for the work. The training records show only the courses for the job they used to have.

The business had a training plan for each role. What it lacked was any link between a change of role and a change of training.

## The problem in plain language

In many businesses, training is assigned at hire and then reviewed once a year, if at all. When someone is promoted, transferred, takes on acting duties or moves site, their training requirements change, but the training assignments do not. The learning platform or training spreadsheet still shows the old role. Required courses for the new role are missed, refresher training keeps being scheduled for courses the person no longer needs, and nobody can say with confidence whether each employee is trained for the work they actually do today.

## What HR and training leads are actually trying to solve

People searching for help put it as "training is not updated when people change jobs" or "how do we assign training by role automatically". The goal is that a role change recorded once, in the HR or payroll system, updates the employee's required training automatically, gives a due date, and shows the manager and HR what is outstanding before the person starts the new work.

## The legal and system mechanism

For work with health and safety risks, this is not only a development question. Section 8(2)(e) of the [Occupational Health and Safety Act](https://www.gov.za/sites/default/files/gcis_document/201409/act85of1993.pdf) includes, among an employer's general duties, providing such information, instructions, training and supervision as may be necessary to ensure, as far as reasonably practicable, the health and safety of employees at work. Training that matched a previous job does not meet that duty for a new one. The same applies to skills that clients, regulators or insurers require for particular roles.

Technically, the pieces to connect role and training usually exist already. Learning platforms can assign courses to groups rather than individuals. Moodle's documentation on [cohort sync](https://docs.moodle.org/405/en/Cohort_sync), for example, explains that members of a cohort are automatically enrolled in a course, and that adding or removing someone from the cohort automatically enrols or unenrols them. If cohorts reflect roles, a role change becomes a training change. On the identity side, Microsoft's description of [lifecycle workflows](https://learn.microsoft.com/en-us/entra/id-governance/what-are-lifecycle-workflows) includes mover workflows, for when a person moves between parts of an organisation and needs different access, driven by attributes that flow from the HR system. The gap is usually that nobody connects the HR role field to the learning platform's groups.

## Why payroll problems are often the trigger

Businesses often notice this when payroll errors force a closer look at role changes. A promotion that reaches payroll late, as described in our article on [payroll changes sent through informal messages](/impact/payroll-changes-informal-messages-emails-missed-incorrect-pay-financial-risk/), is a sign that job changes travel informally. If the pay change was missed, the training change almost certainly was too. Fixing the payroll route without fixing the training route leaves half the problem in place.

## The economic consequence

The highest cost comes when an untrained person is injured or causes an incident in a role they were never trained for: lost time, investigations, possible penalties and harm to a person. Short of that, the costs are quality errors and rework from people learning on the job without structure, failed client or certification audits, money spent on refresher courses for roles people no longer hold, and managers losing confidence in training records. Employees moving into new roles also feel unsupported, which affects whether internal moves succeed.

## The root cause

The root cause is that training assignments are attached to people, not to roles, and the role change is not an event any system acts on. A promotion is captured as an updated job title, perhaps weeks after the move, and nothing downstream listens for it. Contributing causes are the absence of a written training matrix that says which courses each role requires, acting and temporary roles that are never recorded at all, and a training coordinator who depends on managers remembering to tell them. Our article on [job changes that never reach downstream systems](/discovery/job-changes-updated-in-hr-but-not-in-downstream-systems/) covers the same failure for access and approvals.

## A practical intervention

Write a training matrix. For each role, list the required courses, the ones needed before starting the work, and refresh intervals. Start with roles that carry safety or compliance risk.

Record every role change, including acting roles, in one place. The HR or payroll system should hold the role and effective date. Capture moves before they happen, not when a payslip is queried.

Assign training by role group. Set up groups or cohorts in the learning platform that match the matrix, and have the role field from the HR system drive group membership through an integration or a scheduled import.

Gate the risky work. For roles where training is needed before starting, make the manager confirm completion before the move takes effect, or record an interim supervision arrangement.

Report gaps by role. A monthly report of employees whose required training for their current role is missing or overdue gives HR and managers a short, specific list to work through.

## Diagnostic questions

- Is there a written list of required training for each role?
- When someone changes role, what tells the training coordinator?
- Are acting and temporary roles recorded in the HR system?
- Could you show, for every employee in a safety-sensitive role, that they completed the required training for that role?
- Does the learning platform group people by role, or assign courses one person at a time?

## What good looks like

Each role has a training matrix. A role change recorded in HR updates the employee's training assignments automatically, with due dates. Required training is completed, or supervision is arranged, before the person does higher-risk work. Managers see what their team still needs, and training records answer audit questions without a search.

## Where Mellorca fits

Mellorca helps HR and training teams build role-based training matrices, connect HR role data to learning platforms and set up gap reporting, through [business automation and AI workflows](/services/business-automation-ai-workflows/). Related reading sits under our [people, time and wellbeing](/topics/people-time-and-wellbeing/) topic.

## Practical next actions

1. List every employee who changed role in the last twelve months and check their training against the new role.
2. Write a training matrix for the five roles with the highest safety or compliance risk.
3. Make the HR or payroll system the single place where role changes and acting roles are recorded, with effective dates.
4. Create role-based groups in your learning platform and link them to the role field in HR.
5. Require pre-start training, or a supervision arrangement, before moves into safety-sensitive roles take effect.
6. Send managers a monthly report of missing or overdue training for their current team.

## Common questions

### Do we need a learning management system to fix this?

It helps, but the first step is a training matrix and a reliable record of role changes. A smaller business can run the same logic from the HR system and a monitored tracker before adding a learning platform.

### What about acting or temporary roles?

Treat them as role changes. If someone does the work of another role, even for a few weeks, they need the training that role requires, so record the acting role with dates.

### Should old training be removed when someone changes role?

Keep the history, because it is part of the employee's record. Stop assigning refresher training for courses the new role no longer requires.

*Method note: the manufacturer scenario is illustrative, not a client case. Platform documentation is used to show how group-based training assignment works; check the features of the systems you use, and take specialist advice on safety training obligations for specific roles.*
