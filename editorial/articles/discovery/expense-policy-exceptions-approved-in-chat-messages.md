---
hub: discovery
record_id: DISC-242
slug: expense-policy-exceptions-approved-in-chat-messages
title: Expense policy exceptions approved in WhatsApp messages instead of the claim
description: Staff ask managers for exceptions on chat, then finance rejects the claim and chases screenshots. How to move exceptions into a pre-approval route linked to the claim and payroll.
lead: Staff ask managers for exceptions on chat, then finance rejects the claim and chases screenshots. How to move exceptions into a pre-approval route linked to the claim and payroll.
category: Payments, Expenses & Spend Operations
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Payments, Expenses & Spend Operations
problem_domain: Payments, Expenses & Spend Operations
problem_owner: Financial manager or expense administrator
budget_owner: Financial director or CFO
sources:
  - Can I add an expense with a policy violation to a report? - FAQ - Zoho Expense | https://www.zoho.com/us/expense/kb/expenses/policy-violated-reports
  - Configuring Approvals - User Guide - Zoho Expense | https://www.zoho.com/au/expense/help/custom-approval
  - FAQ: How are travel expenses for which I was reimbursed treated for PAYE purposes? - South African Revenue Service | https://www.sars.gov.za/faq/faq-how-are-travel-expenses-for-which-i-was-reimbursed-treated-for-paye-purposes/
related:
  - Software subscriptions slip through as expense claims | /discovery/software-subscriptions-slip-through-as-expense-claims/
  - Paying suppliers means approving the same payment twice, in ERP and bank | /discovery/approving-the-same-supplier-payment-twice-in-erp-and-bank/
  - Card and expense receipts that only turn up after month-end reminders | /discovery/card-and-expense-receipts-that-only-turn-up-after-month-end-reminders/
summary: Staff ask managers for exceptions on chat, then finance rejects the claim and chases screenshots. How to move exceptions into a pre-approval route linked to the claim and payroll.
layout: plain
---
A consulting engineering firm with offices in Pretoria and Durban moves to hybrid work. Engineers now travel between home, client sites and two offices, and stay over more often for project meetings. The expense policy, written when everyone worked from one office, says nothing about home-to-site travel, sets an accommodation limit that no longer matches city prices, and allows meal claims only on overnight trips. So engineers ask. "Can I claim the Airbnb, the hotel is full?" goes to a director on WhatsApp. "OK this once" comes back. A month later the claim reaches finance with a receipt above the limit and no explanation. The expense administrator rejects it, the engineer forwards a screenshot of the message, and finance has to decide whether a thumbs-up in a chat group is an approval.

The exception itself was reasonable. The way it was handled leaves no reliable record of who allowed what, and why.

## The problem in plain language

Every expense policy has exceptions. Some claims will exceed a limit for good reasons, and some situations the policy never anticipated. The problem is not that exceptions happen; it is that they are requested and granted in informal messages, outside the expense system. The approval lives in a manager's phone, the claim lives in the expense system, and nobody links the two.

The symptoms are claims rejected and then resubmitted with screenshots, expense administrators chasing managers to confirm what they agreed, the same exception granted to one person and refused to another, and a policy that never changes because nobody can see which exceptions keep recurring.

## What finance leaders are actually trying to solve

Financial managers and expense administrators describe this as "approvals happen on WhatsApp" or "we cannot prove who signed off that claim". What they want is a simple way for staff to ask for an exception inside the expense process, a recorded decision from the right person, a link between that decision and the claim, and a regular look at exceptions to decide whether the policy should change.

## How expense systems handle exceptions

Expense software is built to carry exceptions inside the claim. Zoho's knowledge base on [submitting reports with policy violations](https://www.zoho.com/us/expense/kb/expenses/policy-violated-reports) explains that an expense that breaks a policy can still be added to a report and submitted, that the approver is prompted about the violations, and that approving or rejecting the report is at the approver's discretion. The decision is made where the claim is, not in a separate conversation. The vendor's guide to [custom approval rules](https://www.zoho.com/au/expense/help/custom-approval) shows how routing can depend on the claim itself, with conditions such as department, project or report total, and an example that sends a report with more than three policy violations to a more senior manager in the submitter's reporting line.

The same principle applies in any expense tool: the exception, the justification and the decision are recorded on the claim, and the rules decide who must decide.

Some exceptions also have tax consequences that an informal message will not flag. SARS explains in its [guidance on reimbursed travel expenses](https://www.sars.gov.za/faq/faq-how-are-travel-expenses-for-which-i-was-reimbursed-treated-for-paye-purposes/) that a reimbursement based on actual business kilometres is not subject to PAYE only if the rate does not exceed the prescribed rate per kilometre and the employee receives no other compensation for the travel, apart from parking or toll fees. If either condition is not met, the reimbursement becomes taxable, with PAYE due on the portion above the prescribed rate. A manager who agrees in a chat to pay a higher rate this month may not realise that payroll now needs to know.

## Why this becomes urgent

Hybrid work is a common trigger. When staff split time between home, offices and client sites, travel and meal patterns change faster than the policy, so the number of exception requests rises. Other triggers include rising accommodation and fuel costs that push routine claims over limits, a new manager who approves exceptions differently from the last one, and an audit or SARS query that asks for evidence of approval.

## The economic consequence

The direct cost is administration. Expense administrators spend time matching claims to messages, chasing confirmations and handling resubmissions, and staff wait longer to be reimbursed. There is a control cost: a screenshot is weak evidence, and exceptions granted informally can be misremembered or misused. There is a fairness cost, because inconsistent decisions frustrate staff and can affect morale. And there is a tax and compliance cost when exceptions change the tax treatment of a reimbursement and payroll never hears about it.

## The root cause

The root cause is that the expense process has no place for an exception before the claim is submitted, so people ask wherever is fastest. A second cause is a policy that has not kept up with how people now work, which turns ordinary situations into exceptions. A third is that nobody reviews exceptions as a group, so the policy is never adjusted to absorb the common ones. These sit alongside the problem of checking every claim by hand, discussed in [why expense claims are checked by hand against a written policy](/discovery/expense-claims-are-checked-by-hand-against-a-written-policy/), and the broader administrative load described in [why expense processing creates unnecessary administrative load](/patterns/why-expense-processing-creates-unnecessary-administrative-load/).

## A practical intervention

Create a pre-approval route. Let staff request an exception in the expense system, or a simple linked form, before they incur the cost. The request names the policy limit being exceeded, the amount and the reason.

Decide who approves which exceptions. Set clear rules: the line manager for small variations, a director or the financial manager for larger ones or for categories with tax consequences, such as mileage rates. Route automatically by amount and category.

Link the decision to the claim. When the claim is submitted, it should reference the approved exception, so the expense administrator can see the decision without asking.

Close the informal channel politely. Tell managers that exceptions granted in messages will not be accepted on their own, and give them a quick way to approve in the system from their phone.

Review exceptions quarterly. Report exceptions by policy rule, amount and department. Where the same exception is granted again and again, change the policy so it is no longer an exception. Share mileage-rate and allowance exceptions with payroll so tax treatment is correct.

## Diagnostic questions

- Where do staff ask for permission to exceed an expense limit today?
- Can your expense administrator see, on the claim, who approved an exception and why?
- Which policy rules generate the most exceptions, and when was the policy last updated?
- Does payroll know when a manager has approved a mileage rate above the prescribed rate?
- Do similar exception requests get the same answer regardless of which manager is asked?

## What good looks like

Staff request exceptions in the expense process before spending. The right person approves, according to clear rules, from wherever they are. The approval is attached to the claim, so finance does not chase. Exceptions with tax consequences reach payroll. Each quarter, the most common exceptions are reviewed and the policy is updated, so the number of exceptions falls and the policy matches how people actually work.

## Where Mellorca fits

Mellorca helps finance teams set up pre-approval routes, exception rules and reporting in their expense tools, and connect approvals to claims and payroll, through [business automation and AI workflows](/services/business-automation-ai-workflows/). Related reading sits under our [manual work and admin](/topics/manual-work-and-admin/) topic.

## Practical next actions

1. Collect last quarter's rejected and resubmitted claims and note how each exception was originally approved.
2. Set up a pre-approval request in your expense system or a linked form for spending above policy limits.
3. Write approval rules for exceptions by amount and category, including who approves mileage and allowance exceptions.
4. Require claims to reference an approved exception and stop accepting message screenshots as approval on their own.
5. Agree with payroll how approved mileage and allowance exceptions are passed on for correct tax treatment.
6. Review exceptions every quarter and update the policy rules that generate the most requests.

## Common questions

### Is a WhatsApp approval valid for an expense exception?

It shows that someone agreed, but it is weak evidence and is not linked to the claim. Recording the approval in the expense process gives a clear, consistent trail.

### Should every policy exception need senior approval?

No. Small variations can sit with the line manager. Senior approval is best kept for larger amounts and for exceptions with tax or compliance consequences.

### How do we stop exceptions becoming the norm?

Review them regularly and update the policy where the same exception keeps being granted. A policy that matches how people work produces fewer exceptions.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. Exception handling is described using one expense software vendor's documentation, and other tools offer similar features. The tax point summarises SARS guidance on reimbursive travel and is not tax advice; confirm treatment with your tax adviser.*
