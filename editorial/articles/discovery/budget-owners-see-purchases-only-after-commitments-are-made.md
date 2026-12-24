---
hub: discovery
record_id: DISC-034
slug: budget-owners-see-purchases-only-after-commitments-are-made
title: Budget owners only see purchases after the money is already committed
description: When a cost centre manager first sees spend on the monthly report, the decision has already been made. How to put budget checks and owners before the order, not after.
lead: When a cost centre manager first sees spend on the monthly report, the decision has already been made. How to put budget checks and owners before the order, not after.
category: Procurement & Supplier Operations
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Procurement & Supplier Operations
problem_domain: Procurement & Supplier Operations
problem_owner: Financial manager or financial controller
budget_owner: CFO or financial director
sources:
  - Budget control overview - Finance - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/finance/budgeting/budget-control-overview-configuration
  - Purchase requisition workflow - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-workflow
  - Purchase requisition overview - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-overview
related:
  - Purchases split across cost centres stall because nobody knows who approves | /discovery/purchases-split-across-cost-centres-stall-in-approval/
  - Low-value purchases stuck behind the same approvals as strategic spend | /discovery/low-value-purchases-wait-for-the-same-approvals-as-strategic-spend/
  - Suppliers start work before onboarding checks are finished | /discovery/suppliers-start-work-before-onboarding-checks-are-finished/
summary: When a cost centre manager first sees spend on the monthly report, the decision has already been made. How to put budget checks and owners before the order, not after.
layout: plain
---
The marketing manager of a consumer goods distributor in Johannesburg opened the October management accounts and found her budget was already overspent for the year. The cause was a series of commitments she had never seen: a trade show stand booked by a regional sales lead, a reprint of product brochures arranged by the product team, and a year-long agency retainer signed by the managing director's office. Each was charged to her cost centre because it was "marketing". Each had been approved by somebody. None had been approved by her, and she learned about them only when the invoices were posted.

The finance team could explain every line. What nobody could explain was why the person accountable for the budget was the last to know.

## The problem in plain language

Budget owners see requests only after commitments have been made. Orders are placed, contracts are signed and services start before the person responsible for the budget knows about them. By the time the spend appears on a report, the money is committed and the only remaining decision is how to explain the variance.

The symptoms are budget overruns discovered at month end, arguments about which cost centre should carry a cost, department heads who keep their own spreadsheets of "what I think I have spent", and forecasts that ignore orders already placed but not yet invoiced.

## What finance leaders are actually trying to solve

Finance leaders describe this as "managers do not own their budgets", "we find out about spend when the invoice arrives" or "how do we stop overspending before it happens". What they want is for the person who owns a budget to see and approve a commitment against it before the order goes out, and for everyone to be able to see how much of a budget is already committed, not just how much has been invoiced.

## How budget checks work before the invoice

Finance systems separate the stages of spending. Microsoft's [budget control overview](https://learn.microsoft.com/en-us/dynamics365/finance/budgeting/budget-control-overview-configuration) for Dynamics 365 Finance explains that budget control can check source documents such as purchase requisitions and purchase orders against available funds. A budget check on a requisition creates a reservation categorised as a pre-encumbrance, and a check on a purchase order creates an encumbrance. The business chooses whether the funds available calculation includes those reservations, which source documents are checked, and who has permission to exceed the budget. The same article notes that a budget manager can review a queue of unconfirmed purchase orders with budget warnings or errors.

The [purchase requisition workflow guidance](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-workflow) adds the ownership piece. It describes expenditure reviewers: requisitions can be routed automatically to the owner of the financial dimension being charged, such as the manager of a cost centre, rather than only up the requester's own reporting line. In its example, a cost shared between marketing and sales is reviewed by both department managers for their share. The [requisition overview](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-overview) confirms that a requisition's cost can be distributed across several accounts and dimensions such as cost centres and departments.

Together these features show the mechanism: if the request carries the cost centre, the budget can be checked and the budget owner can be asked before the order exists. If the request does not exist, or does not carry the cost centre, the first point at which the budget owner can see the spend is the invoice.

## Why this becomes urgent

Audit pressure is a frequent trigger, particularly findings about commitments made without authority or budgets exceeded without approval. Other triggers include a year of tight margins in which every rand of overspend matters, a board asking for spend forecasts that include orders already placed, the delegation of budget responsibility to department heads for the first time, and a new finance system that makes budget checking possible but has not been switched on.

## The economic consequence

The cost is loss of control over discretionary spend. Once a commitment is made, the business usually has to honour it, so overspend discovered after the fact is real money spent. Department heads cannot manage what they cannot see, so they either stop trusting budgets or build parallel trackers, which takes time and still misses commitments made by others. Forecasts are unreliable because they track invoices rather than commitments, so cash planning is surprised by bills that were predictable weeks earlier. And accountability weakens: if budget owners are routinely bypassed, nobody can fairly be held to their budget.

## The root cause

The main cause is that the approval route follows the requester's line manager rather than the budget being charged. A sales lead's manager approves a marketing expense, because the request goes up the sales line. The budget owner is never in the route.

A second cause is that requests do not carry the cost centre, or carry it only on the invoice, when accounts payable codes it. The pattern behind that is covered in [why accounts payable has to guess how to code supplier invoices](/discovery/why-ap-has-to-guess-how-to-code-supplier-invoices/). A third is that finance reports show actuals only, so commitments are invisible until invoiced. And some commitments, such as contracts signed by executives, bypass the purchasing route altogether.

## A practical intervention

Put the cost centre on the request. Make the budget line a required field when a purchase is requested, not something accounts payable works out later.

Route to the budget owner. Configure approvals so the owner of the cost centre being charged reviews the request, in addition to or instead of the requester's line manager. For shared costs, split the request and route each share.

Check the budget at request time. Where the finance system supports it, run a budget check when a request is submitted and again when the order is created, with clear rules on who may approve an overrun. Where it does not, give approvers a current view of budget, actuals and open orders.

Report commitments. Add open purchase orders to monthly budget reports, so department heads see budget, committed and actual side by side.

Bring contracts into the route. Require signed contracts and retainers to pass through the same request and budget owner review, a gap examined in [why finance cannot trace an invoice to its commercial approval](/discovery/why-finance-cannot-trace-an-invoice-to-its-commercial-approval/).

## Diagnostic questions

- Who approved the last five large purchases charged to your biggest cost centre, and was the budget owner among them?
- Do purchase requests carry a cost centre when they are submitted?
- Can department heads see orders that are placed but not yet invoiced against their budget?
- How many budget overruns last year were discovered only at month end?
- Do contracts and retainers pass through the same approval route as purchase orders?

## What good looks like

Every request names the budget it will be charged to. The owner of that budget reviews it before an order is placed, and the system shows how much of the budget is already committed. Overruns require an explicit decision by someone with authority to make it. Monthly reports show budget, commitments and actuals, and department heads trust them enough to stop keeping their own trackers.

## Where Mellorca fits

Mellorca helps finance teams redesign approval routes around budget ownership, switch on budget checks in the systems they already run, and build commitment reporting, through [digital operations improvement](/services/digital-operations-improvement/). Related reading sits under our [finance and revenue operations](/topics/finance-and-revenue-operations/) topic.

## Practical next actions

1. Pick your three largest discretionary cost centres and check who approved their last twenty purchases.
2. Make the cost centre a required field on every purchase request.
3. Change the approval route so the owner of the cost centre charged reviews each request.
4. Find out whether your finance system can check budgets on requests and orders, and test it on one cost centre.
5. Add open purchase orders to the monthly budget report for every department head.
6. Agree a rule that contracts and retainers follow the same request and budget owner review.

## Common questions

### Does the budget owner need to approve every small purchase?

No. Small routine items can be covered by a spending limit or a catalogue, with the budget owner seeing them in a monthly report. Budget owner approval matters most for larger or unusual commitments.

### What is the difference between committed and actual spend?

Committed spend is money promised through approved orders or contracts that has not yet been invoiced. Actual spend has been invoiced and posted. Showing both gives budget owners a truer picture of what remains.

### What if our system cannot run budget checks?

Give approvers a simple report of budget, actuals and open orders for the cost centre at the time they approve. It is less automatic, but it still moves the decision before the commitment.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. Budget control, expenditure reviewer and cost distribution features come from one ERP vendor's documentation, and other finance systems offer comparable options under different names. No savings figures are claimed.*
