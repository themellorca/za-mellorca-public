---
hub: discovery
record_id: DISC-228
slug: when-a-manager-change-in-hr-never-reaches-approvals-reviews-and-org-charts
title: When a manager change in HR never reaches approvals, reviews and org charts
description: A staff member moves to a new team, but purchase approvals, leave requests and access reviews still go to the old manager. Why reporting lines drift between HR and other systems, and how to make one change flow everywhere.
lead: A staff member moves to a new team, but purchase approvals, leave requests and access reviews still go to the old manager. Why reporting lines drift between HR and other systems, and how to make one change flow everywhere.
category: HR & Workforce Operations
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: HR & Workforce Operations
problem_domain: HR & Workforce Operations
problem_owner: HR operations or people operations manager, working with the head of IT who owns the directory
budget_owner: CHRO or COO
sources:
  - Plan cloud HR application to Microsoft Entra user provisioning - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/app-provisioning/plan-cloud-hr-provision
  - Create an access review of groups and applications - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/create-access-review
  - Approve or reject documents in workflows - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-use-approval-workflows
related:
  - Employee onboarding leaves HR chasing every other department | /discovery/employee-onboarding-leaves-hr-chasing-multiple-departments/
  - Why dashboards keep running after the process they measure has changed | /discovery/dashboards-outlive-the-process-they-measure/
  - Why routine data access requests take days instead of hours | /discovery/data-access-requests-take-too-long-for-routine-analysis/
summary: A staff member moves to a new team, but purchase approvals, leave requests and access reviews still go to the old manager. Why reporting lines drift between HR and other systems, and how to make one change flow everywhere.
layout: plain
---
A Durban logistics company reorganises its dispatch teams. Twelve people now report to a new supervisor, and HR updates their records on the first of the month. Three weeks later, their leave requests are still landing with the old supervisor, who has moved to another depot. A purchase request for safety boots sits unapproved for ten days because the workflow tool routes it to someone who no longer manages that cost centre. When the quarterly access review runs, the old supervisor is asked to confirm system access for people they have not worked with for a month, and approves everything to clear the list.

## The problem in plain language

Most businesses record who reports to whom in more than one place. The HR or payroll system holds the official reporting line. The directory that controls sign-in has its own manager field. The ERP or finance system has approval hierarchies. The leave tool, the expense app and the service desk each keep a copy, often set up by hand when the tool was introduced. When a manager changes, HR updates its record and assumes the rest will follow. Usually only some of it does. The result is a quiet split: the organisation chart in HR is right, while the processes that depend on it still follow last year's structure.

## What the buyer is actually trying to solve

The HR operations manager searching for this problem wants requests and reviews to go to the right person without HR chasing every system after each restructure. In practice the questions are: which systems hold their own copy of the reporting line, which of them update from HR and which do not, how long the update takes, and what happens to work already in flight when the manager changes. A new HR information system often forces the issue, because the project team has to decide which systems will take the manager field from the new platform.

## Evidence and system mechanism

### Manager is an attribute that has to be mapped and resolved

Microsoft's guidance on [planning HR-driven provisioning](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/plan-cloud-hr-provision) lists manager alongside name and title as an attribute that, once integrated, is updated in the directory when it changes in the cloud HR app. The same guidance shows that this is not automatic in every design. Where managers and staff sit in different user populations, for example contractors reporting to employees, or users spread across separate directory domains, the guidance recommends a separate provisioning job just to update the manager attribute. A manager reference only works if the system can find the manager's own record. If that record is missing, out of scope or in another domain, the link fails.

### Reviews and approvals inherit whatever manager is on file

Many controls rely on the manager field without checking it. Microsoft's documentation on [creating access reviews](https://learn.microsoft.com/en-us/entra/id-governance/create-access-review) lets an administrator choose managers of users as reviewers, and adds a fallback reviewer for users who have no manager in the directory. The review takes a snapshot of reviewers when each cycle starts, so a manager change made during a review is only picked up in the next cycle. A stale manager field therefore sends the review to the wrong person for a full cycle. Business Central's guidance on [approval workflows](https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-use-approval-workflows) describes approver hierarchies and delegation to a substitute or direct approver, which again depends on the approval user setup being current.

## Why this becomes urgent

A new HR information system is the usual trigger. During implementation the business discovers how many systems took a copy of the reporting line from the old platform, often by spreadsheet import. Other triggers are a restructure that moves many people at once, a merger that brings a second management structure, an audit finding that access reviews were signed by people who no longer manage the users, and a spike in complaints about stuck approvals after a team change.

## Economic consequence

The direct cost is delay. Leave, purchase and expense requests wait with the wrong approver until someone notices and reroutes them. HR and IT spend time correcting records system by system after each restructure. The control cost is less visible: access reviews and approvals signed by former managers carry little assurance, and an auditor who finds them may widen testing or raise a finding. There is also a people cost. Staff who wait for approvals, or whose performance reviews go to the wrong person, lose confidence in HR processes, and new managers cannot see or act for the team they now lead.

## Root cause

- **Several copies of the reporting line.** Each tool was set up with its own manager or approver field instead of reading from one source.
- **Manager links that cannot resolve.** The manager's record is missing, in a different system scope or keyed differently, so the reference fails silently.
- **Position and person mixed up.** Approvals are tied to a named person rather than a role or cost centre owner, so every personnel change needs manual updates.
- **No rule for work in flight.** Requests already waiting with the old manager stay there after the change.
- **No check that updates arrived.** Nobody compares the HR reporting line with downstream systems after a change.

## What good looks like

The HR system is the single source for reporting lines, and every downstream system either reads the manager from it or from the directory that it feeds. Manager references are resolved by a stable employee identifier, including for contractors and staff in other entities. Approval rules point at roles or cost centre owners where possible, so a personnel change updates the owner in one place. When a manager changes, open requests are reassigned by rule. A weekly comparison lists people whose manager differs between HR and each dependent system, and access reviews use a named fallback reviewer for anyone without a manager on file.

This problem sits beside [job changes updated in HR but not in downstream systems](/discovery/job-changes-updated-in-hr-but-not-in-downstream-systems/) and [staff keeping old access after a role change](/discovery/staff-keep-old-application-access-after-they-change-roles/). Those pieces focus on what a person can access. This one is about who decides for them. It also affects [access reviews that fail when reviewers lack context](/discovery/why-administrator-access-reviews-fail-when-reviewers-cannot-see-the-application/).

## Diagnostic questions

- How many systems hold their own record of who reports to whom?
- Which of them update automatically from HR, and how quickly?
- After the last restructure, how many requests were still routed to the previous manager a week later?
- Do contractors and staff in other entities have a manager that the directory can resolve?
- Who signs access reviews for people with no manager on file?

## Practical next actions

1. List every system that routes approvals, reviews or notifications by manager, and record where each one gets that field.
2. Run a comparison of HR reporting lines against the directory and each approval system, and fix the mismatches it finds.
3. Map the manager attribute from HR to the directory using a stable employee identifier, with a separate rule for contractors and other entities if needed.
4. Change approval rules from named people to roles or cost centre owners where the system allows it.
5. Agree a rule for open requests when a manager changes, and automate the reassignment.
6. Set a named fallback reviewer for access reviews and schedule the HR-to-downstream comparison to run weekly.

## Where Mellorca fits

Mellorca maps where reporting lines are copied, connects the HR system to the directory and approval tools, and sets up the checks that show when a manager change has not arrived. This is [systems implementation and integration](/services/systems-implementation-integration/) work, and it fits well inside a new HR system project.

## Method note

This article uses Microsoft Entra and Business Central documentation to explain how manager attributes flow and how reviews and approvals depend on them. Other HR and identity platforms work differently in detail, but the dependency on a resolvable manager record is common. The opening example is illustrative.
