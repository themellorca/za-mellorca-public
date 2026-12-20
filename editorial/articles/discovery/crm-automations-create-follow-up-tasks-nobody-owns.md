---
hub: discovery
record_id: DISC-224
slug: crm-automations-create-follow-up-tasks-nobody-owns
title: CRM automations that create follow-up tasks nobody owns
description: Automated tasks inherit the record owner, and when that owner is empty or has moved on, follow-up quietly stops. How to assign by task type and add fallbacks.
lead: Automated tasks inherit the record owner, and when that owner is empty or has moved on, follow-up quietly stops. How to assign by task type and add fallbacks.
category: Sales Operations & CRM
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Sales Operations & CRM
problem_domain: Sales Operations & CRM
problem_owner: Sales operations lead or CRM administrator
budget_owner: Sales director, chief revenue officer or COO
sources:
  - Assign and rotate record owners using workflows | https://knowledge.hubspot.com/workflows/assign-and-rotate-record-owners-using-workflows
  - Assign and rotate record owners using workflows | https://knowledge.hubspot.com/workflows/assign-tickets-using-workflows
related:
  - Duplicate CRM accounts that split a customer's history in two | /discovery/duplicate-crm-accounts-that-split-a-customers-history-in-two/
  - Why sales managers keep private pipeline spreadsheets beside the CRM | /discovery/why-sales-managers-keep-private-pipeline-spreadsheets-beside-the-crm/
  - Opportunities remain open long after buyers go quiet | /discovery/why-dead-deals-stay-open-in-the-crm-and-distort-the-sales-forecast/
summary: Automated tasks inherit the record owner, and when that owner is empty or has moved on, follow-up quietly stops. How to assign by task type and add fallbacks.
layout: plain
---
A distribution business in Gauteng changes its sales model. Instead of each sales representative handling everything from first enquiry to repeat orders, new enquiries now go to an inside sales team, and won customers move to account managers. The CRM workflows that create follow-up tasks were built for the old model. They still assign each task to the record owner. For hundreds of records, the owner is now a representative who moved to a different team, a shared "sales" user created during the migration, or nobody at all. The tasks keep being created on schedule. Nobody opens them. A month later, a customer who asked for a quote is still waiting, and the CRM shows a neat, overdue task to send it.

The automation worked exactly as configured. What it lacked was a reliable answer to the question: who should this task belong to?

## The problem in plain language

CRM automations create tasks to make sure follow-up happens: call this lead, send this quote, check in after delivery, renew this contract. Each task needs an owner. Usually the automation takes the owner from a field on the record, such as the contact owner or deal owner. When that field is empty, wrong, or points to someone who no longer does that work, the task is created with no effective owner. It sits in a list nobody checks, or in the queue of someone who has left, and the customer action it was meant to protect does not happen.

The symptoms are large numbers of overdue tasks, tasks assigned to inactive users or generic accounts, managers who stop trusting task reports, and customers who fall through the gaps that the automation was supposed to close.

## What sales operations leaders are actually trying to solve

Sales operations leads describe this as "the CRM creates tasks nobody does" or "our task lists are full of junk". They want every automated task to land with a person who is responsible for that type of work, a fallback when the normal owner cannot be found, and a regular check that catches tasks that went nowhere.

## How CRM automations assign owners

CRM vendors document the edges of owner assignment clearly, and those edges are where unowned tasks come from. HubSpot's guide to [assigning and rotating record owners using workflows](https://knowledge.hubspot.com/workflows/assign-and-rotate-record-owners-using-workflows) explains that the rotate action spreads records across selected users or a team, and states plainly that if there is no eligible user to rotate to, or no team is selected for team-based assignment, no owner will be assigned. It also notes that where assignment is limited to available users and everyone in the pool is away, the owner property is set to unassigned.

The same vendor's guide to [assigning tickets using workflows](https://knowledge.hubspot.com/workflows/assign-tickets-using-workflows) describes a fallback setting for when there is no contact owner or the assignment fails, and strongly recommends adding a fallback user to prevent unassigned tasks or unaddressed internal notifications. The advice is specific to one product, but the principle applies to any CRM: automation that relies on an owner field will fail quietly when that field is empty, unless someone has designed what should happen instead.

## Why this becomes urgent

A new sales model is the usual trigger. Splitting hunting from farming, moving to territories or industry teams, introducing inside sales, or handing small accounts to a shared team all change who should do each piece of follow-up. Workflows built for the old model keep running and keep assigning tasks according to old rules. Other triggers include staff turnover, a CRM migration that brings across records with missing or stand-in owners, and a burst of new automations added quickly without a shared design.

## The economic consequence

The direct cost is missed follow-up: quotes not sent, renewals not discussed, onboarding calls not made. Those are lost or delayed revenue, and they damage customer trust. There is also an operational cost. When task lists fill with unowned and irrelevant items, representatives stop using them, and managers fall back on spreadsheets and meetings to track follow-up, which defeats the purpose of the CRM. And reporting suffers: activity and overdue-task reports become meaningless, so managers cannot see which follow-up really matters.

## The root cause

The root cause is that automations were built around the record owner field without anyone deciding, for each type of task, who should actually do it. In a simple sales model the record owner was always the right answer. In a model with handoffs between teams, the right owner depends on the stage and type of work: a quote request belongs to inside sales, a renewal to the account manager, a delivery problem to customer service. A second cause is that owner fields decay. People leave, change teams or go on leave, and records are not reassigned. A third cause is that automations are added one at a time by different people, with no shared register of what each one does or who it assigns work to, as discussed in [how CRM ownership should work](/insights/how-crm-ownership-should-work-roles-decisions-and-permissions/).

## A practical intervention

List every automation that creates tasks. For each one, record what triggers it, what task it creates, and how it chooses the owner. Many businesses find automations they had forgotten about.

Decide ownership by task type, not by record. For each task type, write down the role responsible under the current sales model. Where the role differs from the record owner, use a dedicated owner field or team assignment rather than the general owner.

Add a fallback to every task-creating automation. If the chosen owner is empty, inactive or away, assign the task to a named team lead or a monitored team queue. Never leave the fallback blank.

Clean the owner fields. Reassign records owned by inactive users and remove stand-in users created during migrations. Make reassignment part of the leaver and team-change process.

Run a weekly exception check. A simple report of open automated tasks that are unassigned, assigned to inactive users, or overdue by more than a set number of days gives the sales operations lead a short list to fix, and shows which automation produced them. Retire automations whose tasks are routinely ignored; the guidance on [which CRM tasks are worth automating first](/insights/crm-tasks-worth-automating-first/) helps decide which to keep.

## Diagnostic questions

- How many open tasks in your CRM are assigned to inactive users, stand-in users or nobody?
- Do you have a list of every automation that creates tasks and how each chooses an owner?
- Did your task automations change when your sales model last changed?
- What happens to an automated task when the record owner has left the business?
- Do representatives trust their CRM task list enough to work from it every day?

## What good looks like

Every automated task lands with the person or team responsible for that type of work under the current sales model. Each automation has a fallback owner, and the fallback is a person who checks. Owner fields are kept current through the leaver and team-change process. A weekly report of unowned and stale tasks is short and gets shorter. Representatives work from their task lists because the tasks there are real and theirs.

## Where Mellorca fits

Mellorca helps sales teams review their CRM automations, redesign task ownership around the current sales model, add fallbacks and exception reporting, and retire automations that no longer earn their place, through [business automation and AI workflows](/services/business-automation-ai-workflows/). Related reading sits under our [automation and AI](/topics/ai-and-automation/) topic.

## Practical next actions

1. Run a report of open tasks that are unassigned, owned by inactive or stand-in users, or overdue by more than fourteen days.
2. List every automation that creates tasks, with its trigger and how it chooses the owner.
3. Write down, for each task type, which role should own it under your current sales model.
4. Update each automation to assign by task type and add a named fallback owner.
5. Reassign records owned by inactive users and add owner reassignment to the leaver process.
6. Schedule a weekly review of the exception report and retire automations whose tasks are ignored.

## Common questions

### Should every automated task be assigned to the record owner?

Only if the record owner is always the right person for that type of work. In sales models with handoffs between teams, assigning by task type or team is usually more reliable.

### Is a shared team queue a good fallback?

It works if someone is responsible for checking the queue every day. A shared queue nobody monitors simply moves the problem to a different list.

### How often should task automations be reviewed?

Review them whenever the sales model, territories or team structure changes, and check the exception report weekly. The weekly check catches decay between larger reviews.

*Method note: this article uses one CRM vendor's documentation to illustrate how automated owner assignment can leave work unassigned. Other CRMs have similar behaviour, so check the documentation for the system you use. The scenario is illustrative.*
