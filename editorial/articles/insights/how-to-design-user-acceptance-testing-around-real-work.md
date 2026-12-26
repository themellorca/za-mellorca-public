---
hub: insights
record_id: INS-362
slug: how-to-design-user-acceptance-testing-around-real-work
title: How to Design User Acceptance Testing Around Real Work
description: Supplier test scripts check that screens work, not that your team can run the business. Build acceptance tests from last month's real transactions, real roles and agreed expected results.
lead: Supplier test scripts check that screens work, not that your team can run the business. Build acceptance tests from last month's real transactions, real roles and agreed expected results.
category: Systems Implementation
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: Systems Implementation
sources:
  - Types of tests that implementation projects use - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/testing-strategy-test-types
  - Test your Dynamics 365 solution before deployment - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/testing-strategy
related:
  - What Belongs in an Implementation Plan | /insights/the-parts-of-a-sound-systems-implementation-plan/
  - How to Handover a Business System Properly | /insights/how-to-handover-a-business-system-properly/
  - Why Big-Bang System Replacements Are Risky | /insights/why-big-bang-system-replacements-are-risky/
summary: Supplier test scripts check that screens work, not that your team can run the business. Build acceptance tests from last month's real transactions, real roles and agreed expected results.
layout: plain
---
User acceptance testing is often the least designed part of a system project. The supplier sends a spreadsheet of test scripts, a few staff are released from their normal duties for an afternoon, they follow the steps, tick the boxes and sign. A month later the same staff discover that the system cannot handle the way they actually invoice their largest customer. The scripts tested what the system was configured to do. Nobody tested whether it could do the job.

Our article on [what to test before a new system goes live](/insights/what-to-test-before-a-new-system-goes-live/) lists the broad areas that need checking, from data migration to permissions. This piece focuses on one stage only: how to design the acceptance test so that it is built from the work your people really do, and so that the sign-off at the end means something.

## What acceptance testing is for

Microsoft's implementation guidance for Dynamics 365 gives a clear description of the purpose. Its page on [types of tests in implementation projects](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/testing-strategy-test-types) describes user acceptance testing as the final test before production, performed manually by business users, using customer data including migrated data, and serving as the closest test to running live operations. Its example has order processors, accountants and shippers running a real-life operation simulation with their own scenarios.

The emphasis is on the business user's question: can I run my part of the operation on this? That is different from "does each screen work?", which should already have been answered by functional and process testing before acceptance begins.

## Build scenarios from last month's real work

The most reliable way to make acceptance testing realistic is to stop inventing scenarios and harvest them instead. Take a recent period, such as the last full month, and pull out actual transactions: the orders, jobs, invoices, claims or bookings that your team processed. From these, select a test set that covers:

- **The common cases.** The ten or twenty transaction types that make up most of the volume.
- **The awkward regulars.** Customers with special pricing, split deliveries, retentions, multiple contacts or unusual payment terms.
- **The rare but costly cases.** Credit notes, cancellations after dispatch, write-offs, reversals and corrections.
- **The calendar events.** Month-end, year-end, statement runs, payroll cut-offs and anything that happens on a schedule rather than in response to a customer.

Real transactions bring the messy detail that scripted examples leave out: the long customer name that does not fit, the product code with a leading zero, the address with no street number. Because your staff remember these cases, they also know what the correct outcome should be. If your process documentation covers only the straightforward route, our guide on [documenting exceptions, not just the happy path](/insights/how-to-document-exceptions-not-just-the-happy-path/) will help you identify the cases most worth including.

## Test whole pieces of work, not single steps

Each scenario should follow a piece of work from start to finish across the roles that touch it. An order scenario might start with the sales administrator capturing it, move to the warehouse for picking, to dispatch, to accounts for invoicing and finally to the statement run. Each person performs their own step, in the system, signed in as themselves with their real role. This catches the problems that only appear between roles: a field that sales cannot see but dispatch depends on, an approval routed to the wrong person, a document that prints without the information the next step needs. If you do not yet have a simple picture of who touches each piece of work, our guide on [mapping a business workflow without making it complicated](/insights/how-to-map-a-business-workflow-without-making-it-complicated/) is a quick way to get one before writing scenarios.

Signing in with real roles matters. If testers all use an administrator account, the test will pass and go-live will fail the first time a clerk tries to do something their role does not allow.

## Choose the testers who do the job

Acceptance should be performed by the people who will live with the system: the clerks, coordinators and supervisors, not only managers or the project lead. The Microsoft guidance notes that business users doing acceptance testing should be trained on the solution and the new processes before they start, so that errors are not simply caused by unfamiliarity. Allow them real time away from their normal duties. Acceptance squeezed into a lunch hour produces ticks, not findings.

## Write down what "correct" looks like before testing

For each scenario, record the expected outcome before anyone runs it: the invoice total, the stock movement, the commission, the report line. Testers then compare what the system produced against what they expected. Without this step, people tend to accept whatever the system shows as long as no error message appears.

## Sort findings into three groups

Every issue found should be classified quickly, so that the team can decide what blocks go-live:

1. **Blocks the work.** We cannot run this part of the business correctly without a fix. Go-live waits.
2. **Workaround acceptable.** We can operate with an agreed manual step for a defined period, and the fix is scheduled.
3. **Improvement.** Nice to have, logged for later.

Be honest about workarounds. Each one is extra work for a real person on top of learning a new system. A long list of "acceptable" workarounds is often a sign the system is not ready.

## Agree what sign-off means

Microsoft's broader [testing strategy guidance](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/testing-strategy) makes a useful point about the final sign-off: it does not mean the solution is perfect or bug-free, but that it is good enough to operate the business safely and efficiently, with minor issues fixed later. Agree before testing starts who signs, on the basis of which scenarios, and what level of open issues is tolerable. Each area owner should sign for their part of the operation: the finance manager for invoicing and month-end, the warehouse supervisor for picking and dispatch, and so on. A single project signature hides who accepted what.

## A hypothetical example

Consider a hypothetical Port Elizabeth (Gqeberha) parts distributor moving to a new stock and invoicing system. The supplier's acceptance scripts covered thirty generic steps. The finance manager instead pulled sixty real transactions from the previous month, including two customers on consignment stock, a contract customer with tiered pricing and a month-end with back-dated credit notes. Staff ran them in their own roles over three days. They found that tiered pricing applied the wrong tier on split deliveries and that the month-end statement excluded credit notes dated in the prior period. Neither issue appeared in the supplier's scripts. Both were fixed before go-live.

## Practical next actions

1. Pull the actual transactions from a recent month and select a test set covering common, awkward, rare and calendar-driven cases.
2. Turn each into an end-to-end scenario that passes through every role that touches it.
3. Record the expected outcome of each scenario before testing begins.
4. Release the people who do the work to test, trained and signed in with their real roles.
5. Classify every finding as blocking, workaround acceptable or improvement, and limit the number of workarounds you accept.
6. Agree in advance who signs off each area of the operation and on what basis.
