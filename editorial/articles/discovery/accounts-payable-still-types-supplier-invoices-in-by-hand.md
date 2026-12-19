---
hub: discovery
record_id: DISC-477
slug: accounts-payable-still-types-supplier-invoices-in-by-hand
title: Accounts payable still types supplier invoices into the system by hand
description: Supplier invoices arrive as PDFs and photos, and a clerk copies every field into the accounting system. Why manual capture persists, what it costs during an invoice backlog, and how to move to checked, automated capture.
lead: Supplier invoices arrive as PDFs and photos, and a clerk copies every field into the accounting system. Why manual capture persists, what it costs during an invoice backlog, and how to move to checked, automated capture.
category: Payments, Expenses & Spend Operations
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Payments, Expenses & Spend Operations
problem_domain: Payments, Expenses & Spend Operations
problem_owner: Accounts payable manager or finance operations lead
budget_owner: CFO
sources:
  - Invoice data extraction – Document Intelligence - Foundry Tools | https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/prebuilt/invoice
  - Tax Invoices - South African Revenue Service | https://www.sars.gov.za/businesses-and-employers/tax-invoices/
related:
  - Supplier statements that take days to reconcile by hand | /discovery/supplier-statements-that-take-days-to-reconcile-by-hand/
  - Expense claims are checked by hand against a written policy | /discovery/expense-claims-are-checked-by-hand-against-a-written-policy/
  - Supplier bank-detail changes arrive by email and go unchecked | /discovery/supplier-bank-detail-changes-arrive-by-email-and-go-unchecked/
summary: Supplier invoices arrive as PDFs and photos, and a clerk copies every field into the accounting system. Why manual capture persists, what it costs during an invoice backlog, and how to move to checked, automated capture.
layout: plain
---
At a Johannesburg engineering distributor, two accounts payable clerks start each morning with a shared mailbox of supplier invoices. Each PDF is opened on one screen while the supplier, invoice number, date, VAT amount, totals and order reference are typed into the accounting system on the other. Before month-end the queue reaches several hundred invoices. Suppliers phone to ask about payment, the clerks work late, and a typing slip on a VAT amount is found only when the VAT return is reconciled.

## The problem in plain language

Most supplier invoices are already produced by a computer. The supplier's system holds every field as data, prints it to PDF, and emails it. The buyer's accounts payable team then turns that document back into data by reading and typing. Every invoice is captured twice, once by each side, and the second capture is the slow, error-prone one. The work grows directly with invoice volume, so any increase in purchasing, a new branch or a new supplier group shows up as an accounts payable backlog.

## What the buyer is actually trying to solve

The accounts payable manager or finance operations lead looking at this problem is rarely asking for technology for its own sake. The questions are practical. How do we stop typing the same fields from every invoice? How do we keep accuracy when we stop typing? Which invoices can flow through without a person, and which still need a human check? And how do we clear the backlog without hiring for the peak?

## Evidence and system mechanism

### Invoice capture is the first step of automation, and the most critical

Microsoft's documentation for its [invoice data extraction model](https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/prebuilt/invoice) describes automated invoice processing as extracting key accounts payable fields from billing documents, including line items, for use in review and payment workflows. It states that the accounts payable process has historically been performed manually and is therefore time consuming, and that accurate extraction of key invoice data is typically the first and one of the most critical steps in invoice automation. The model accepts phone photos, scans and digital PDFs and returns structured fields such as invoice ID, customer, totals and line items as JSON, with confidence values in the output.

Two practical points follow. First, capture technology is now a commodity service that a mid-sized business can use without building anything from scratch. Second, extraction produces confidence levels, not certainty, so a well-designed process decides what happens to low-confidence fields instead of trusting every result.

### South African tax rules define the fields that must be captured correctly

SARS sets out the [requirements for a valid tax invoice](https://www.sars.gov.za/businesses-and-employers/tax-invoices/). For supplies above R5,000 a full tax invoice must show the words "Tax Invoice", "VAT Invoice" or "Invoice", the supplier's name, address and VAT registration number, the recipient's name and address and VAT number where the recipient is a vendor, a serial number and date, a description and quantity of the goods or services, and the value, tax and consideration. Those fields are both what a clerk types and what an automated capture step must read, check and store, because input tax claims depend on them.

## Why this becomes urgent

The usual trigger is an accounts payable backlog. Volumes rise after a growth spurt, a new branch, a change of supplier base or a staff departure, and the team falls behind. Late processing then creates other problems: missed early-payment discounts, supplier statements that do not reconcile, purchase accruals estimated rather than known at month-end, and suppliers placing accounts on hold. A VAT review that finds capture errors is another common trigger, as is a finance system upgrade where the team realises it is about to migrate a manual process unchanged.

## Economic consequence

The labour cost is the most visible: every invoice consumes minutes of skilled finance time, and that time scales with volume rather than with judgement. The less visible costs often matter more. Typing errors on supplier, amount or VAT fields lead to wrong payments, duplicate payments and input tax that cannot be supported. Delays push invoices past their due dates and damage supplier relationships. Month-end close is slower because liabilities are not captured in time. And clerks who spend the day copying fields have less time to investigate the exceptions that actually need a person, such as price differences against the order or invoices with no matching delivery.

## Root cause

- **Documents treated as images, not data.** Invoices are processed as pictures to be read rather than as structured information that can be extracted or received electronically.
- **No validation rules after capture.** Without automatic checks against supplier master data, purchase orders and VAT rules, the only quality control is the person typing.
- **Supplier formats left unmanaged.** The business has never asked its largest suppliers for structured invoices or consistent layouts.
- **Purchase orders missing or incomplete.** Without an order and receipt to match against, every invoice needs a person to decide where it belongs.
- **Automation judged on perfection.** Past tools were rejected because they did not read every invoice correctly, instead of being designed to route uncertain fields to review.

## What good looks like

Invoices from all channels land in one place and are captured automatically. Each extracted field carries a confidence level, and the process sets thresholds: high-confidence invoices that match a supplier record, an approved order and the VAT rules go straight into the approval workflow, while anything below threshold or failing a check goes to a clerk with the uncertain fields highlighted. The largest suppliers send structured invoices or are asked to. Clerks spend their time on exceptions, supplier queries and reconciliation instead of copying. The team can report how many invoices passed without touching, why the others did not, and how long each step took.

This problem connects to [giving supplier invoices one front door](/discovery/why-supplier-invoices-need-one-front-door-as-volume-grows/), which is about where invoices arrive, and to [duplicate invoices caught after payment](/discovery/duplicate-supplier-invoices-are-caught-after-they-are-paid/) and [VAT checks done too late in the workflow](/discovery/vat-checks-done-after-supplier-invoices-are-in-the-workflow/), which are often symptoms of manual capture. Here the focus is on how invoice data gets into the system.

## Diagnostic questions

- What share of your supplier invoices is typed in by hand today?
- How long does an invoice wait between arrival and capture during your busiest week?
- How many capture errors were found in the last VAT period or supplier statement reconciliation?
- Which twenty suppliers make up most of your invoice volume, and in what format do they send invoices?
- What automatic checks run after an invoice is captured, before anyone approves it?

## Practical next actions

1. Measure current volume, capture time per invoice and error rate for one month, so improvement can be shown.
2. List the top suppliers by invoice count and ask them for structured or consistently formatted invoices.
3. Pilot automated capture on a representative sample of invoices and compare extracted fields with what clerks entered.
4. Set confidence thresholds and validation rules against supplier master data, purchase orders and SARS invoice requirements.
5. Route only low-confidence or failed invoices to clerks, with the uncertain fields highlighted.
6. Report weekly on touchless rate, exception reasons and backlog age, and adjust thresholds based on results.

## Where Mellorca fits

Mellorca helps finance teams design invoice capture with sensible confidence thresholds, validation rules and exception routing, and connects it to the accounting system they already use. This work sits within [business automation and AI workflows](/services/business-automation-ai-workflows/), usually starting with a measured pilot on real supplier invoices.

## Method note

This article draws on Microsoft documentation for invoice data extraction and on SARS guidance on tax invoice requirements. Extraction accuracy varies with document quality and layout, so results from any tool should be tested on a business's own invoices before thresholds are set. The opening example is illustrative.
