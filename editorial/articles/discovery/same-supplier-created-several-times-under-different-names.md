---
hub: discovery
record_id: DISC-032
slug: same-supplier-created-several-times-under-different-names
title: The same supplier set up several times under different names
description: ABC Plumbing, A.B.C. Plumbing (Pty) Ltd and ABC Plumbing CPT are one business. How duplicate supplier records form, what they hide, and how to merge and prevent them.
lead: ABC Plumbing, A.B.C. Plumbing (Pty) Ltd and ABC Plumbing CPT are one business. How duplicate supplier records form, what they hide, and how to merge and prevent them.
category: Procurement & Supplier Operations
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Procurement & Supplier Operations
problem_domain: Procurement & Supplier Operations
problem_owner: Financial manager or accounts payable lead
budget_owner: CFO or financial director
sources:
  - Merge Duplicate Customers, Vendors, or Contacts - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-merge-duplicate-records
  - Register a new vendor - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/purchasing-how-register-new-vendors
  - Tax Invoices - South African Revenue Service | https://www.sars.gov.za/businesses-and-employers/tax-invoices/
  - FAQs for VAT vendors - South African Revenue Service | https://www.sars.gov.za/types-of-tax/value-added-tax/faqs-for-vat-vendors/
related:
  - Every department uses its own purchase request form | /discovery/every-department-uses-a-different-purchase-request-form/
  - When procurement treats strategic sourcing and routine buying the same | /discovery/strategic-sourcing-and-routine-buying-run-through-the-same-process/
  - Low-value purchases stuck behind the same approvals as strategic spend | /discovery/low-value-purchases-wait-for-the-same-approvals-as-strategic-spend/
summary: ABC Plumbing, A.B.C. Plumbing (Pty) Ltd and ABC Plumbing CPT are one business. How duplicate supplier records form, what they hide, and how to merge and prevent them.
layout: plain
---
A facilities services company with depots in Cape Town, Durban and Johannesburg asked its accounts payable clerk for total spend with its main plumbing contractor. The report showed R380,000 for the year. A buyer who had worked with the contractor for years thought the figure was far too low. A search of the supplier list turned up four records: ABC Plumbing, A.B.C. Plumbing (Pty) Ltd, ABC Plumbing CPT and ABC Plumbing & Maintenance. Each depot had created its own. Together they came to well over a million rand, which put the contractor in a different category altogether for negotiation and risk.

Nobody had done anything wrong on purpose. Each record was created by someone who needed to pay an invoice and could not find the supplier under the name they typed.

## The problem in plain language

One real supplier exists in the finance or purchasing system as several records, under slightly different names, codes or addresses. Invoices, orders and payments are spread across them. Reports show several small suppliers where there is actually one large one, and checks that depend on supplier identity, such as duplicate invoice detection or bank detail controls, can be bypassed without anyone noticing.

## What finance and procurement leaders are actually trying to solve

Leaders describe it as "our supplier list is a mess", "we cannot get a true spend figure per supplier" or "how do I clean up duplicate vendors". What they want is a supplier list where each real business appears once, a way to merge the history of the duplicates, and a creation process that stops new duplicates appearing as soon as the clean-up is finished.

## How duplicate supplier records form, and how systems handle them

The vendor documentation is candid that this happens in normal use. Microsoft's article on [merging duplicate customers, vendors or contacts](https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-merge-duplicate-records) in Business Central says that, over time, as different people create new records or as records are created during data migration, there is a risk of duplication. It describes a merge function that compares the two records field by field, lets the user choose which values to keep and moves related entries to the surviving record. It warns that a merge cannot be undone and that only users with a specific permission can perform it. It also offers a practical test: if the comparison shows only a few differing fields, the records are probably duplicates; if it shows many, they probably are not.

The same vendor's guide to [registering a new vendor](https://learn.microsoft.com/en-us/dynamics365/business-central/purchasing-how-register-new-vendors) shows another side of the problem: once a vendor has posted transactions, its card cannot simply be deleted, because the ledger entries may be needed for audit. Duplicates therefore cannot be tidied away by deletion; they have to be merged or blocked.

The best defence is an identifier that does not depend on spelling. In South Africa, SARS's guidance on [tax invoices](https://www.sars.gov.za/businesses-and-employers/tax-invoices/) requires a full tax invoice to show the supplier's name, address and VAT registration number. For VAT-registered suppliers, that number is a far more reliable key than a trading name. SARS also points businesses to a VAT vendor search, linked from its [FAQs for VAT vendors](https://www.sars.gov.za/types-of-tax/value-added-tax/faqs-for-vat-vendors/), which can be used to check a VAT number before a supplier record is created. Company registration numbers serve the same purpose for suppliers that are not VAT registered.

## Why this becomes urgent

New purchasing controls are the usual trigger. Preferred supplier lists, spend limits per supplier, duplicate invoice checks and approval rules all assume that one supplier equals one record. When they are introduced on top of a duplicated list, they quietly fail. Other triggers include a migration to a new finance system, an audit finding about payments to a supplier under several names, a request to report spend with black-owned or small suppliers for B-BBEE purposes, and a fraud scare involving supplier bank details.

## The economic consequence

The first cost is lost negotiating position. A supplier who looks like four small relationships is never reviewed as a major one, so volume discounts and contract terms are not pursued. The second is control failure. Duplicate invoice checks compare invoices against the same supplier record, so the same invoice entered against two records may pass both. Bank detail controls applied to one record do not protect the others, a risk covered in [supplier bank-detail changes that arrive by email and go unchecked](/discovery/supplier-bank-detail-changes-arrive-by-email-and-go-unchecked/). The third is reporting: supplier statements cannot be reconciled when invoices are spread across several accounts, and spend analysis understates concentration risk.

## The root cause

The root cause is usually that anyone who can process an invoice can also create a supplier, and the search they use before creating one is a name search. Names are written differently on invoices, quotes and websites, so the search misses the existing record and a new one is created. Branch and depot structures add to it, because each site creates records for local use. Data migrations add more, when records from an old system are loaded without matching against the new one.

A second cause is the absence of a required stable identifier. If the VAT or company registration number is optional, it is often left blank, and nothing stops a second record with the same number.

## A practical intervention

Find the duplicates. Export the supplier list with VAT numbers, registration numbers, bank details, email domains and addresses. Group records that share any of these. Review each group manually; shared bank accounts and VAT numbers are strong signals.

Merge or block. Use the system's merge function where it exists, choosing the most complete record as the survivor. Where merging is not possible, block the duplicates for new transactions and note the surviving code in their name.

Centralise creation. Allow only a small team, usually in accounts payable or procurement, to create or change suppliers. Everyone else requests a new supplier through a form, a principle discussed in [why supplier information is re-entered across systems](/patterns/why-supplier-information-is-re-entered-across-systems/).

Require identifiers. Make the VAT registration number or company registration number mandatory where it applies, check it with the SARS VAT vendor search, and search on it before any new record is created.

Monitor. Run a monthly report of suppliers created, and a quarterly duplicate check on shared bank accounts and identifiers.

## Diagnostic questions

- How many supplier records share the same VAT number, registration number or bank account?
- Who in the business can create a new supplier today?
- Is the VAT or company registration number a required field on the supplier record?
- Could you produce a reliable total spend figure for your ten largest suppliers?
- Do duplicate invoice checks compare across supplier records, or only within one?

## What good looks like

Each real supplier appears once, identified by a VAT or registration number. A small team creates and changes supplier records through a request form, checking identifiers first. Duplicate checks run regularly. Spend reports reflect true supplier relationships, and controls that depend on supplier identity work as intended.

## Where Mellorca fits

Mellorca helps businesses find and merge duplicate supplier records, set up a controlled supplier request route and connect identifier checks to the finance system, through [systems implementation and integration](/services/systems-implementation-integration/). Related reading on data that stays trustworthy sits under our [data, reporting and visibility](/topics/data-reporting-and-visibility/) topic.

## Practical next actions

1. Export the supplier list with VAT numbers, registration numbers and bank details, and group records that share any of them.
2. Review each group and choose a surviving record for every real supplier.
3. Merge or block the duplicates, noting the surviving code on each blocked record.
4. Restrict supplier creation to a small team and introduce a supplier request form for everyone else.
5. Make the VAT or company registration number mandatory where it applies and check it before creating a record.
6. Schedule a quarterly duplicate check on shared identifiers and bank accounts.

## Common questions

### Can we just delete the duplicate supplier records?

Usually not once they have transactions, because the ledger history must be kept for audit. Merging into a surviving record, or blocking the duplicate for new use, keeps the history intact.

### What about suppliers that are not VAT registered?

Use the company registration number for registered businesses, and an ID or other agreed reference for sole traders, with care for personal information. The aim is one stable identifier that does not depend on spelling.

### Is it a duplicate if a supplier has several branches?

Often it is one legal supplier with several addresses. Many systems let one supplier record hold several order or remit-to addresses, which keeps spend together without losing branch detail.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. Merge and vendor registration behaviour comes from one ERP vendor's documentation, and other systems offer similar features. Tax invoice requirements come from SARS guidance. No savings or fraud figures are claimed.*
