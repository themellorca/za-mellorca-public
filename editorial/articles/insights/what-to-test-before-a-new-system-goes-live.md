---
hub: insights
record_id: INS-361
slug: what-to-test-before-a-new-system-goes-live
title: What to Test Before a New System Goes Live
description: Testing a new system is more than clicking through screens. What to test before go-live: real processes end to end, migrated data, integrations, permissions, volumes, failure handling and the cutover itself.
lead: Testing a new system is more than clicking through screens. What to test before go-live: real processes end to end, migrated data, integrations, permissions, volumes, failure handling and the cutover itself.
category: Systems Implementation
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Systems Implementation
sources:
  - Test your Dynamics 365 solution before deployment - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/testing-strategy
  - Manage configuration and migration data for Dynamics 365 projects - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/data-management-configuration-data-migration
related:
  - What Belongs in an Implementation Plan | /insights/the-parts-of-a-sound-systems-implementation-plan/
  - How to Migrate Systems in Stages | /insights/how-to-migrate-systems-in-stages/
  - Why Big-Bang System Replacements Are Risky | /insights/why-big-bang-system-replacements-are-risky/
summary: Testing a new system is more than clicking through screens. What to test before go-live: real processes end to end, migrated data, integrations, permissions, volumes, failure handling and the cutover itself.
layout: plain
---
A Polokwane distributor replaced its old accounting and stock system with a modern cloud platform. The supplier demonstrated every screen, the finance team tried capturing invoices, and everything looked fine. Go-live was on the first of the month. On day two, the warehouse discovered that picking slips did not show bin locations. On day four, the first debtor statements went out with opening balances that did not match the old system. On day eight, a sales rep discovered she could see and edit supplier bank details. None of these issues was complicated. All of them would have been caught by testing the right things.

Testing before go-live is the cheapest point at which to find problems. Afterwards, every defect costs more, because it affects real customers, real money and staff confidence in the new system.

## Test processes, not screens

The most common testing mistake is checking that each screen works without checking that the business process works. A new order screen may function perfectly while the order still fails to reach the warehouse, generate the right invoice or update stock.

Microsoft's implementation guidance on [testing a new business system before deployment](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/testing-strategy) recommends defining test scope from your business processes and requirements, and always connecting test cases to the business processes being validated. Start with your list of core processes, such as quote to cash, purchase to pay, receive to stock and month-end close, and write a test for each that follows real work from start to finish.

## The types of testing that matter

The same guidance lists the common types of testing. For a small or mid-sized business, these translate into practical questions:

- **Unit testing:** does each configured form, field, rule and automation do what it should?
- **Integration testing:** does data flow correctly to and from the systems this one connects to?
- **System testing:** does the whole solution work together, including performance and usability?
- **User acceptance testing:** can the people who will use it do their real work with it?
- **Regression testing:** after a fix or change, does everything that worked before still work?

It also stresses non-functional requirements: performance, usability, operability, disaster recovery and business continuity. These are often skipped and frequently cause the worst go-live surprises.

## Test with realistic data

Testing with three neat sample customers proves very little. Use a copy of real data, appropriately protected, that includes your awkward cases: customers with multiple delivery addresses, products with unusual units of measure, foreign currency suppliers, credit notes, partial deliveries and VAT edge cases. The issues that hurt after go-live almost always involve real-world messiness that test data did not include.

## Test the migrated data

Data migration deserves its own testing. Microsoft's guidance on [configuration and migration data](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/data-management-configuration-data-migration) recommends testing and verifying migration at least once in both the system integration and user acceptance testing environments, and validating data quality and accuracy after loading. In practice, that means:

- Reconcile totals: debtor and creditor balances, stock quantities and values, and general ledger balances should match the old system at the cut-off date.
- Spot-check individual records: pick twenty customers, suppliers and products and compare them field by field.
- Check open transactions: unpaid invoices, open orders and outstanding purchase orders should all be present and correct.
- Run a full trial migration, timed, so you know how long the real one will take.

Our article on [what a migration should include beyond moving records](/insights/what-a-crm-migration-should-include-beyond-moving-records/) covers the wider preparation.

## Test permissions deliberately

Permissions are easy to get wrong and rarely tested, because testers usually work with administrator access. Log in as each role and confirm that people can do what they need and nothing more. Pay particular attention to sensitive areas: bank details, pricing, payroll, credit limits and approval rights. Try things a role should not be able to do and confirm they are blocked.

## Test integrations under real conditions

Integrations should be tested with the real connected systems, or with their test environments, not just with simulated responses. Confirm records flow both ways where they should, that duplicates are not created on retry, and that failures are reported somewhere a person will see them. Our guide on [integrating a new platform into an existing business](/insights/how-to-integrate-a-new-platform-into-an-existing-business/) lists the integration checks in more detail.

## Test volume and timing

A process that works for five orders may struggle with five hundred. Test month-end processes with month-end volumes. Run the reports managers depend on with a full year of data. Check that scheduled jobs finish in the time available, and that the system responds acceptably when many people are using it at once.

## Test what happens when things go wrong

Deliberately create failures: reject a payment, cancel an order halfway, lose a connection to an integrated system, enter invalid data. Confirm the system handles each one sensibly and that staff know what to do. Also confirm that backups exist and that a restore has been tested.

## Rehearse the cutover

The go-live itself is a process that needs testing. Microsoft's guidance describes a final test cycle that confirms production readiness and includes a mock cutover to simulate the deployment. Write the cutover plan step by step, with owners and timings, then rehearse it. Include the decision points: what must be true to go ahead, and what would make you delay. Our article on [implementing a new system without disrupting operations](/insights/how-to-implement-a-new-business-system-without-disrupting-operations/) discusses cutover options.

## Agree what "ready" means

The same guidance makes a useful point about sign-off: it does not mean the system is perfect or bug-free; it means it is good enough to run the business safely. Agree exit criteria in advance, for example no open critical defects, all core processes passed, balances reconciled and key users trained, so the go-live decision is based on evidence rather than deadline pressure.

## What the distributor would have caught

An end-to-end test of order to dispatch would have exposed the missing bin locations. A reconciliation of debtor balances at cut-off would have caught the opening balance errors. Logging in as a sales rep would have revealed the access to supplier bank details. Three tests, perhaps a day's work, would have avoided a difficult first month.

## Practical next actions

1. List your core business processes and write an end-to-end test for each one using realistic, messy data.
2. Run at least one full trial data migration and reconcile balances, open transactions and a sample of individual records.
3. Test every user role for both required access and blocked access, especially around bank details, pricing and approvals.
4. Test integrations against the real connected systems, including retries and failure reporting.
5. Run month-end and reporting processes with realistic volumes and confirm scheduled jobs finish in time.
6. Write and rehearse the cutover plan, and agree go-live exit criteria before the testing starts.
