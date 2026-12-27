---
hub: discovery
record_id: DISC-131
slug: accrual-inputs-arrive-in-a-different-format-from-every-department
title: Accrual inputs arrive in a different format from every department
description: Site managers send accrual information as WhatsApp photos, emailed quotes and their own spreadsheets. Why one accrual request format and a recurring journal shorten the close.
lead: Site managers send accrual information as WhatsApp photos, emailed quotes and their own spreadsheets. Why one accrual request format and a recurring journal shorten the close.
category: Finance Close & Reconciliation
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Finance Close & Reconciliation
problem_domain: Finance Close & Reconciliation
problem_owner: Financial controller or finance manager
budget_owner: CFO or financial director
sources:
  - Working with general journals to post directly to G/L - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/ui-work-general-journals
  - Apply data validation to cells - Microsoft Support | https://support.microsoft.com/en-us/office/apply-data-validation-to-cells-29fecbcc-d1b9-42c1-9d76-eff3ce5f7249
related:
  - When each system maps the chart of accounts differently | /discovery/chart-of-account-mappings-differ-across-source-systems/
  - Month-end close tasks that live in personal checklists | /discovery/close-tasks-tracked-in-personal-checklists/
  - Journal approvals in one place, supporting evidence somewhere else | /discovery/journal-supporting-evidence-stored-separately-from-approvals/
summary: Site managers send accrual information as WhatsApp photos, emailed quotes and their own spreadsheets. Why one accrual request format and a recurring journal shorten the close.
layout: plain
---
It is the second working day of the month at a facilities services company with contracts across Gauteng and the Western Cape. The financial controller has asked eleven site managers for the costs they incurred last month that have not yet been invoiced. By lunchtime the answers start to land. One manager sends a photo of a handwritten list on WhatsApp. Another forwards a supplier quote with "about this much was done" in the email body. Two send their own spreadsheets, one in rand including VAT and one excluding it. A project lead replies that the subcontractor "will invoice next week" with no amount at all. Four managers have not answered. The accountant spends the next day and a half turning these fragments into journal lines, phoning people to ask what each number means.

The accountant is not slow and the managers are not careless. Nobody ever told them what an accrual submission should contain, so each one invented a format.

## The problem in plain language

An accrual records a cost that belongs to the month just ended but has not yet been billed: contractor work completed, materials delivered without an invoice, utilities consumed, overtime worked. Finance usually cannot see these costs directly. It depends on the people who ordered or used the goods and services to say what happened. When those people send the information in whatever form is convenient to them, finance has to interpret, convert, check and re-key every item before it can post anything.

The symptoms are familiar. The close stalls on day two or three waiting for the last submissions. The same questions are asked every month: is this including VAT, which cost centre, is it a full month or a part? Accruals are posted as round estimates because the detail was missing. And the following month, when the real invoices arrive, nobody can tell which accrual they relate to, so reversals and actuals do not line up.

## What finance leaders are actually trying to solve

Financial controllers describe this as "chasing accruals", "managers never send what we need" or "every site does it differently". What they want is a single way for operational staff to report uninvoiced costs, with the fields finance needs filled in the first time, arriving early enough that the accrual journal can be prepared without a day of interpretation.

## How accrual mechanics depend on clean inputs

Most accounting systems already handle the posting side well. Microsoft's guide to [working with general journals in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/ui-work-general-journals) lists using recurring journals to post accruals as one of the standard uses of journals. It describes recurring methods where the amount is deleted after posting so it can be re-entered each period, and reversing methods that automatically post a balancing entry after the posting date, with a reversal date calculation field that controls when the reversal lands. In other words, the system can hold the accounts, dimensions and descriptions for each recurring accrual line and reverse it automatically next month. What it cannot do is decide the amount. That still comes from the people who know what was delivered.

The gap is therefore at the front of the process. If the input from a site arrives as a photo with no cost centre, the recurring journal line cannot simply be updated; someone has to work out where it belongs first. The fix is to make the input as structured as the journal that receives it. Even a simple spreadsheet template can do much of this. Microsoft's support article on [applying data validation to cells](https://support.microsoft.com/en-us/office/apply-data-validation-to-cells-29fecbcc-d1b9-42c1-9d76-eff3ce5f7249) explains how to restrict the type of data or values people can enter, offer drop-down lists, show an input message and display an error alert when someone enters something invalid. A template with a drop-down for cost centre, a date field for the service period and a clear VAT basis removes most of the questions finance asks each month.

## Why this becomes urgent

The usual trigger is close-cycle pressure. A board, a lender or a parent company asks for management accounts by working day five instead of day ten, and accruals turn out to be the slowest step. Other triggers include growth in the number of sites or projects, so the number of people submitting accruals doubles; a new auditor who questions the basis for round-number estimates; and a move to a new accounting system, which exposes how much of the accrual process lived in one accountant's head.

## The economic consequence

The direct cost is finance time: hours each month spent interpreting, converting and chasing rather than reviewing. The indirect costs matter more. Management accounts arrive later, so decisions wait. Estimated accruals that are too high or too low shift profit between months and make site or project performance look better or worse than it was. Unmatched reversals leave small balances on accrual accounts that someone eventually has to clean up. And when an auditor asks how an accrual was calculated, the answer is a WhatsApp message that may no longer exist.

## The root cause

The root cause is that the accrual request has never been designed. Finance asks an open question ("what costs do you have?") and gets open answers. There is no agreed list of fields, no cut-off, no defined owner per site and no link between what is submitted and the purchase orders or contracts already in the system. A secondary cause is that many accruals could be calculated without asking anyone at all, from open purchase orders, goods received records or contract schedules, but the business has never separated those from the genuinely unknown costs that need a manager's input. The wider pattern is described in [when finance has to ask operations what happened](/patterns/when-finance-has-to-ask-operations-what-happened/).

## A practical intervention

Define the minimum accrual record. Agree the fields every submission must contain: supplier, description, service or delivery period, amount, VAT basis, cost centre or project, and a reference such as a purchase order or contract number where one exists. Keep it short; the insight on [what data should be required at the point of capture](/insights/what-data-should-be-required-at-the-point-of-capture-and-what-can-wait/) applies directly.

Give managers one way to submit. Use a single template with validation, or a simple online form that writes into one list. Close the other channels: an accrual sent on WhatsApp is acknowledged and redirected to the form, not keyed by finance.

Set a cut-off and an owner. Name one person per site or department who submits, and a time on the last working day or first working day by which submissions are due. Publish who has submitted so the chasing is visible.

Calculate what can be calculated. Take recurring and predictable costs, such as rent, security contracts and fixed-fee services, out of the request entirely and hold them as recurring journal lines. Use goods received but not invoiced reports where purchase orders exist. Ask managers only for what finance genuinely cannot see.

Link the reversal to the actual. Put the supplier and reference on each accrual line so that when the invoice arrives, the reversal and the actual can be compared and differences explained.

## Diagnostic questions

- How many different formats did accrual information arrive in last month?
- How long does it take from the first submission to a posted accrual journal?
- Which accruals could have been calculated from purchase orders, contracts or receipts without asking anyone?
- Can you show an auditor the original submission behind each accrual line?
- Do accrual reversals and the matching invoices usually agree, and who checks?

## What good looks like

Operational managers submit uninvoiced costs once, in one format, with the fields finance needs. Predictable costs are posted from recurring lines without a request. The accrual journal is prepared from a single list on the first working day and reviewed rather than rebuilt. Each line carries a reference that ties it to the eventual invoice, and the evidence sits with the journal.

## Where Mellorca fits

Mellorca helps finance teams design the accrual request, build the submission form or template, and connect it to the recurring journals and purchase data already in the accounting system, through [business automation and AI workflows](/services/business-automation-ai-workflows/). More on related close problems sits under our [finance and revenue operations](/topics/finance-and-revenue-operations/) topic, and the broader pattern of [month-end feeling like an emergency](/patterns/why-month-end-feels-like-an-emergency-every-month/) shows where accruals fit in the close.

## Practical next actions

1. Collect last month's accrual submissions and list every format and every follow-up question finance had to ask.
2. Agree a minimum set of accrual fields with two or three operational managers, and build one template or form with drop-downs for cost centre and VAT basis.
3. Name a submitter for each site or department and set a fixed submission cut-off.
4. Move predictable monthly costs to recurring journal lines so they no longer need a request.
5. Add a supplier and reference to every accrual line so reversals can be matched to invoices next month.
6. After two closes, measure how long it now takes from cut-off to posted accrual journal.

## Common questions

### Should operational managers enter accruals straight into the accounting system?

Usually not. Managers know what was delivered but rarely know the accounts or posting rules, so it is safer for them to submit structured information that finance reviews and posts.

### What if a manager genuinely does not know the amount yet?

The template should allow an estimate with a short basis, such as hours worked or a quoted rate. A reasoned estimate is far more useful than a blank, and the basis helps explain any difference when the invoice arrives.

### Is a spreadsheet template good enough, or do we need new software?

A validated template is often enough to start. Move to a form or workflow tool when the number of submitters or the chasing effort makes a single shared list hard to manage.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. The journal mechanics come from one accounting system's documentation and the template controls from spreadsheet vendor guidance; other systems offer similar features. No time savings or accuracy figures are claimed.*
