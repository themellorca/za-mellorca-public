---
hub: discovery
record_id: DISC-479
slug: why-ap-has-to-guess-how-to-code-supplier-invoices
title: When coding supplier invoices depends on AP knowing the business
description: If accounts payable has to email managers to find out what an invoice was for, coding is guesswork. How defaults, purchase requests and approvals carry the context instead.
lead: If accounts payable has to email managers to find out what an invoice was for, coding is guesswork. How defaults, purchase requests and approvals carry the context instead.
category: Payments, Expenses & Spend Operations
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Payments, Expenses & Spend Operations
problem_domain: Payments, Expenses & Spend Operations
problem_owner: Accounts payable lead or finance operations manager
budget_owner: Financial director or CFO
sources:
  - Work with dimensions to track and analyze data - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/finance-dimensions
  - Record purchases with purchase invoices - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/purchasing-how-record-purchases
  - Approve or reject documents in workflows - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-use-approval-workflows
related:
  - Supplier statements that take days to reconcile by hand | /discovery/supplier-statements-that-take-days-to-reconcile-by-hand/
  - VAT checks done after supplier invoices are already in the workflow | /discovery/vat-checks-done-after-supplier-invoices-are-in-the-workflow/
  - Duplicate supplier invoices are caught after they are paid | /discovery/duplicate-supplier-invoices-are-caught-after-they-are-paid/
summary: If accounts payable has to email managers to find out what an invoice was for, coding is guesswork. How defaults, purchase requests and approvals carry the context instead.
layout: plain
---
A supplier invoice arrives for R38,400 from an events company. The accounts payable clerk at a Cape Town professional services firm looks at it for a while. Was this the client function in Stellenbosch, which should be charged to the client project? The staff year-end, which is an internal cost? Or the marketing breakfast, which belongs to the marketing budget? The invoice does not say. She sends an email to three managers, waits two days, gets one reply that says "probably the client one", and codes it there. In March the project manager queries why the project margin has dropped.

In many businesses invoice coding depends on what the AP team happens to know about the business. It works while the team is small and experienced. It breaks when suppliers, projects and cost centres multiply, or when the experienced clerk leaves.

## What the problem looks like

The symptoms are familiar to anyone who has run a payables function:

- Invoices sit in a queue while AP asks the business what they were for.
- The same supplier is coded to different accounts or cost centres from month to month.
- Management accounts show odd swings that are later traced to miscoded invoices and corrected with journals.
- Budget holders dispute costs charged to them because they never saw the invoice.
- A new AP clerk takes months to become reliable because the rules are in a colleague's head.

The underlying search a financial manager might type is something like "how to get managers to code their own invoices" or "AP doesn't know which cost centre to use". What they actually need is for the business context to travel with the purchase, so that coding is a check rather than an investigation.

## Why it becomes urgent

The trigger is often a discovery of spending that should not have happened: a personal expense put through as a supplier invoice, a subscription nobody approved, or a supplier paid for work that was charged to the wrong client. When the review begins, finance finds that coding was guesswork for a meaningful share of invoices, so nobody can say with confidence which budget a cost belongs to. Growth in the number of projects or branches has the same effect more slowly.

## How accounting systems expect context to arrive

Modern accounting systems separate the account (what kind of cost) from analysis codes (which department, project, branch or client). In Microsoft Business Central these are called dimensions. The vendor's documentation on [working with dimensions](https://learn.microsoft.com/en-us/dynamics365/business-central/finance-dimensions) explains that dimensions categorise entries, for example by project or department, so that you can analyse data without building a complicated chart of accounts. It describes default dimensions that are copied onto a document line when an account or vendor is entered, a "Code Mandatory" posting rule that prevents posting without a dimension value, and dimension combinations that block contradictory pairs. Other systems use tracking categories, cost centres or segments for the same purpose.

These features reduce guesswork only if the context is captured before the invoice arrives. The same vendor's guidance on [recording purchases](https://learn.microsoft.com/en-us/dynamics365/business-central/purchasing-how-record-purchases) recommends purchase orders where receipts need to be recorded, notes that you cannot invoice an order line that has not been received, and describes a setting that makes the supplier's invoice number mandatory. When a purchase order exists, the invoice inherits its account, dimensions and approver. When it does not, AP starts from a blank line.

Approval can carry context too. The documentation on [approval workflows](https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-use-approval-workflows) describes sending a purchase document for approval, approver amount limits set per user, delegation to substitutes when an approver is away, and overdue approval notifications. A budget holder who approves the coding as well as the amount turns the approval step into the point where the business confirms what the cost is for.

## The economic consequence

The costs are mostly hidden. AP time goes into asking questions rather than processing. Invoices miss payment runs, which can damage supplier relationships and forfeit early-settlement discounts where they are offered. Management accounts need correcting journals, which push back the close. Project and branch profitability becomes unreliable, so pricing and resourcing decisions rest on flawed numbers. And when spending is abused, weak coding makes it harder to see, because unusual costs are scattered across whichever accounts seemed closest.

## Root causes

It is tempting to blame the AP team, but the cause usually sits upstream:

- **Purchases are committed without a record of their purpose.** A manager agrees a quote by email, and the first document finance sees is the invoice.
- **The analysis structure is unclear.** Cost centres and projects overlap, or old codes are still active, so even a well-informed clerk has to make a judgement.
- **Defaults are missing.** Suppliers that always serve one department have no default code, so every invoice is coded from scratch.
- **Approval is about the amount only.** Managers approve "OK to pay" without confirming where the cost belongs.

## The practical intervention

The aim is to make AP the last check on coding, not the first decision. In practice that means four changes.

First, simplify the analysis structure. Agree a short list of departments, branches and project codes that reflect how the business is managed, and close codes nobody should be using.

Second, set defaults. For most small and mid-sized businesses, a large share of suppliers serve one function: the IT support company, the cleaning contractor, the courier. Give those suppliers default accounts and analysis codes so their invoices arrive pre-coded.

Third, capture purpose at the point of commitment for everything else. That can be a purchase order, a short purchase request form, or a reference the supplier must quote. The existing article on [purchase requests that arrive without enough information](/discovery/purchase-requests-that-arrive-without-enough-information-to-approve/) covers what such a request needs.

Fourth, route the remaining invoices to the budget holder for coding confirmation, not just payment approval, and make the coding fields mandatory so nothing posts without them. Where invoices still arrive through several inboxes, fix that first; see [why supplier invoices need one front door](/discovery/why-supplier-invoices-need-one-front-door-as-volume-grows/).

## Diagnostic questions

- What share of last month's supplier invoices needed AP to ask someone what they were for?
- How many correcting journals were posted at month-end to move costs between cost centres or projects?
- Do your top thirty suppliers by invoice count have default accounts and analysis codes?
- Can a new AP clerk code correctly from written rules, or only by asking colleagues?
- When managers approve an invoice, do they see and confirm the coding?

## What good looks like

Most invoices arrive pre-coded from a purchase order or supplier default. The rest go to the budget holder, who confirms the coding as part of approval. Posting is blocked if required analysis codes are missing. AP spends its time on matching and exceptions, and month-end reclassification journals become rare. Unusual spending stands out because costs land where they belong.

## Where Mellorca fits

Mellorca works with finance teams to review the analysis structure, set supplier defaults and posting rules in the accounting system, design a light purchase request or order step, and configure approval routing so budget holders confirm coding. Where invoice capture is still manual, we can automate extraction and matching; the starting point is covered in [accounts payable still typing supplier invoices by hand](/discovery/accounts-payable-still-types-supplier-invoices-in-by-hand/).

## Practical next actions

1. Sample fifty recent supplier invoices and record how many needed a question to the business before they could be coded.
2. Review your cost centre and project lists with department heads and close codes that are obsolete or overlapping.
3. Set default accounts and analysis codes for suppliers that always serve one function.
4. Make the key analysis codes mandatory on posting so invoices cannot be posted with blanks.
5. Introduce a simple purchase request or order step for non-routine purchases above an agreed value.
6. Change the approval step so budget holders confirm coding as well as payment, and track the number of month-end reclassification journals as a measure of progress.

*Method note: system features are described from Microsoft Business Central documentation as an example; other accounting systems offer comparable defaults, mandatory fields and approval routing. Figures in the opening example are illustrative.*
