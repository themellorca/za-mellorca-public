---
hub: discovery
record_id: DISC-413
slug: data-migration-readiness-tracked-apart-from-process-readiness
title: Data migration readiness tracked apart from process readiness
description: The data team reports that migration is on track while the business reports that its new processes are ready. Then go-live arrives and the processes fail on the migrated data.
lead: The data team reports that migration is on track while the business reports that its new processes are ready. Then go-live arrives and the processes fail on the migrated data.
category: Project, Delivery & Change Operations
published_date: 2026-12-27
updated_date: 2026-12-27
eyebrow: Project, Delivery & Change Operations
problem_domain: Project, Delivery & Change Operations
problem_owner: Project sponsor, with business process owners and the data migration lead
budget_owner: CFO or COO
sources:
  - Manage configuration and migration data for Dynamics 365 projects - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/data-management-configuration-data-migration
  - Use the go-live checklist to make sure your solution is ready - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist
related:
  - Projects that close while operational defects are still open | /discovery/projects-that-close-while-operational-defects-are-still-open/
  - Project plans list tasks but not the evidence that work was accepted | /discovery/project-plans-list-tasks-but-not-the-evidence-that-work-was-accepted/
  - Project status stays green because teams report activity, not outcomes | /discovery/project-status-stays-green-because-teams-report-activity-not-outcomes/
summary: The data team reports that migration is on track while the business reports that its new processes are ready. Then go-live arrives and the processes fail on the migrated data.
layout: plain
---
A distribution company in KwaZulu-Natal is replacing its old accounting and stock system. Two workstreams report to the steering committee every fortnight. The data workstream says its trial loads are running cleanly: customer, supplier and item records go in with few errors. The process workstream says users have been trained and test scripts have passed. Both are green. In the final rehearsal, the first sales order on migrated data fails because half the customers were loaded without the price group that the new pricing process depends on. The test scripts had passed because testers used a handful of neat test customers created by the implementation partner.

Each workstream was ready on its own terms. The business was not ready, because nobody had tested the new processes on the data they would actually run on.

## The problem in plain language

In many system implementations, data migration and process readiness are planned, tested and reported as separate streams with separate owners. Migration readiness is measured by load success and error counts. Process readiness is measured by training completion and test scripts passed. Neither measure asks whether the real business processes work on the real migrated data. That question is answered for the first time at go-live, which is the most expensive moment to find out.

## What project sponsors are actually trying to solve

Sponsors search for things like "data migration go-live problems", "UAT with migrated data" or "why does our new system fail after cutover". What they want is a single readiness picture in which data and process are tested together, so that the go-live decision rests on evidence that the business can operate on day one.

## How implementation guidance connects the two

Vendor implementation guidance treats the two as linked. Microsoft's [guidance on configuration and migration data](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/data-management-configuration-data-migration) separates configuration data, such as currencies, tax codes and parameters, from migration data such as customers, products and open transactions. It notes that configuration requirements and dependencies are discovered as the solution is designed, gives the example that purchase orders depend on vendors and accounts being set up, and recommends testing migration at least once in both the system integration and user acceptance testing environments.

The same guide's [go-live checklist](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist) is explicit. Under user acceptance testing it lists testing with migrated data "to validate how data behaves in real life". Under data migration readiness it lists several test migrations before cutover, business sign-off on migration scripts, and checks that the migration fits within the cutover window. The checklist places data and process readiness side by side as conditions for the same decision.

## Who owns the problem and why it becomes urgent

The project sponsor owns the outcome, but the gap usually sits between a data lead, often on the supplier side, and business process owners who are not asked to validate data. Repeated delays are the common trigger: a go-live date moves once because migration is late, then again because users find that processes do not work with real records. Other triggers are a failed rehearsal, a finance team that cannot reconcile opening balances, and auditors asking how the business confirmed that migrated balances were complete.

## The economic consequence

Every slipped go-live extends the cost of consultants, parallel running and licences for two systems. When the problem is missed entirely, the cost moves into operations: orders that cannot be priced, invoices that go out wrong, stock that cannot be picked because locations were not migrated, and staff working around the new system with spreadsheets. Customers notice these failures first. Correcting data after go-live is also slower and riskier than correcting it before, because transactions have already been posted on top of it.

## The root cause

The first cause is how the project is organised. Data migration is often treated as a technical task handed to a specialist, while process design belongs to the business. Each stream has its own plan and its own definition of done, and the steering committee receives two separate status reports.

The second cause is test data. Test scripts are commonly run on clean, hand-made records because migrated data is not ready when testing starts. The tests prove that the process works on ideal data, which is not the data the business will use.

The third cause is that business owners are not asked to own their data. Nobody in sales is asked to confirm that every active customer has the attributes the new pricing process needs. A related problem, where migration is treated as moving records rather than preparing the business, is covered in [what a CRM migration should include beyond moving records](/insights/what-a-crm-migration-should-include-beyond-moving-records/).

## A practical intervention

Map each critical process to the data it needs. For each process that must work on day one, such as quoting, order entry, invoicing, purchasing, receiving and payroll, list the master data, configuration and open transactions it depends on. This creates a shared checklist that both streams work from.

Test processes on migrated data. Schedule at least one full cycle of user acceptance testing on a recent trial migration, not on hand-made test records. Treat failures as data issues or process issues and assign them accordingly.

Give business owners data sign-off. The person who owns each process signs off that the migrated data supports it, alongside the technical sign-off that the load succeeded.

Report one readiness view. Replace separate data and process status reports with one view per critical process: data loaded, data validated by the business, process tested on that data. Our guide to [the parts of a sound systems implementation plan](/insights/the-parts-of-a-sound-systems-implementation-plan/) sets out how this fits into the wider plan.

Rehearse end to end. In the final rehearsal, run real transactions through each critical process on the rehearsal data and record whether they complete.

## Diagnostic questions

- Has user acceptance testing been run on migrated data, or only on test records?
- For each day-one process, can you name the data it depends on?
- Who on the business side has signed off that migrated data supports their process?
- Does the steering committee see one readiness picture or two separate status reports?
- In the last rehearsal, did anyone process a real order, invoice or receipt on migrated data?

## What good looks like

Every critical process has a list of the data it needs. Trial migrations feed user acceptance testing, and failures are triaged as data or process issues. Business owners sign off their data. The steering committee sees one readiness view per process, and the go-live decision rests on evidence that the business ran its real processes on its real data during rehearsal.

## Where Mellorca fits

Mellorca helps businesses map processes to the data they depend on, plan testing on migrated data and build a combined readiness view, through [systems implementation and integration](/services/systems-implementation-integration/). Related reading on connecting systems and data sits under our [integration and disconnected systems](/topics/integration-and-disconnected-systems/) topic.

## Practical next actions

1. List the processes that must work on the first day after go-live.
2. For each one, list the master data, configuration and open transactions it depends on.
3. Schedule a user acceptance testing cycle on the most recent trial migration.
4. Name a business owner to sign off the data for each critical process.
5. Combine data and process status into one readiness report for the steering committee.
6. Run real transactions through each critical process in the final rehearsal.

## Common questions

### Why not test on clean data first and migrated data later?

Testing on clean data is useful early, to prove the process design. But at least one full test cycle must use migrated data, because that is where most go-live failures come from.

### Who should own data quality during migration?

The business owner of each process should own whether the data is fit for that process. The technical team owns whether the load ran correctly. Both sign-offs are needed.

### How many trial migrations are enough?

Enough that the last runs are clean, complete and fit within the cutover window. Microsoft's checklist recommends several test migrations before cutover rather than one.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. Migration and go-live checklist guidance comes from Microsoft's Dynamics 365 implementation guide; the principles apply to other business systems. No delay or cost figures are claimed.*
