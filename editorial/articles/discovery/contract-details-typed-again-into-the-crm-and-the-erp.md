---
hub: discovery
record_id: DISC-068
slug: contract-details-typed-again-into-the-crm-and-the-erp
title: Contract details typed again into the CRM and the ERP, and why the copies drift
description: The same signed agreement is captured by sales and again by finance, and the two records soon disagree. How to capture contract fields once and let each system use them.
lead: The same signed agreement is captured by sales and again by finance, and the two records soon disagree. How to capture contract fields once and let each system use them.
category: Contracts & Obligation Management
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Contracts & Obligation Management
problem_domain: Contracts & Obligation Management
problem_owner: Contract administrator, legal operations lead or commercial manager, with the sales and finance administrators who capture contracts
budget_owner: Financial director, COO or general counsel
sources:
  - Sales agreements overview - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/sales-marketing/sales-agreements
  - Docusign Connect overview (webhooks) - Docusign - Documentation | https://developers.docusign.com/platform/webhooks/connect/
related:
  - Revenue recognition that starts from the invoice instead of the signed contract | /discovery/revenue-recognition-that-starts-from-the-invoice-instead-of-the-signed-contract/
  - When payment terms agreed in a contract never reach the finance system | /discovery/when-payment-terms-agreed-in-a-contract-never-reach-the-finance-system/
  - Why contract renewals surprise finance and operations | /discovery/why-contract-renewals-surprise-finance-and-operations/
summary: The same signed agreement is captured by sales and again by finance, and the two records soon disagree. How to capture contract fields once and let each system use them.
layout: plain
---
A managed IT services company in Johannesburg signs a three-year support agreement with a new client. The signed PDF comes back through the e-signature tool. A sales administrator opens it and types the start date, term, monthly fee, escalation percentage and billing contact into the CRM. A week later, someone in finance opens the same PDF and types the customer, fee, payment terms and VAT number into the accounting system so the first invoice can go out. Nobody checks that the two sets of entries agree. Six months later, the CRM shows a renewal date in March and the ERP is billing at a fee that ignores the annual escalation. Both were typed from the same document.

Re-keying contract details is so routine that it is rarely questioned. Yet each manual copy creates a new version of the truth, and the versions drift.

## What the buyer is trying to fix

People searching for this problem usually describe the symptoms: renewal dates that differ between systems, invoices that do not match the agreed price, a customer record with an old billing contact, or a backlog of signed contracts waiting for someone to capture them. The real goal is simpler. They want each contract fact captured once, by the right person, and then used by every system that needs it.

## Which facts are being copied

Contract metadata is the small set of fields that describe an agreement rather than its full text: the parties, start and end dates, term and renewal rule, notice period, fees and escalation, payment terms, service levels, and the internal owner. Different teams need different subsets. Sales needs renewal dates and contract value. Finance needs the billing entity, fees, payment terms and tax details. Delivery needs service levels and scope. The temptation is for each team to capture its own subset from the PDF. That is where the copies diverge.

## How systems are designed to share these facts

Business systems already have places for agreed terms. Microsoft's Dynamics 365 documentation on [sales agreements](https://learn.microsoft.com/en-us/dynamics365/supply-chain/sales-marketing/sales-agreements) describes a contract record with effective and expiration dates, quantity or value commitments, special prices and discounts, and payment and delivery terms. When a sales order is linked to the agreement, those terms are applied to the order automatically and fulfilment against the commitment is tracked. Confirmations are stored as versions, so changes are visible. The principle is that the agreement is a record the order inherits from, not a document someone reads before typing an order.

E-signature platforms, meanwhile, can notify other systems when a contract is completed instead of waiting for someone to download it. Docusign's developer documentation on [Connect webhooks](https://developers.docusign.com/platform/webhooks/connect/) explains that the service sends a notification to a listening application when an envelope changes status, such as when it is completed, and that preset configurations can send envelope documents and data to destinations including Salesforce. It also notes that polling for status is limited, and that failed notifications are retried with back-off for up to fifteen days. The practical meaning is that the moment of signature can trigger the update of the CRM and the finance system, with values taken from the signed document's fields rather than retyped.

Neither of these requires a large platform. A business on lighter tools can apply the same idea with a single contract record, a form that captures the agreed fields at signature, and an integration or scheduled import that passes those fields on.

## Who owns the problem

Day to day, the problem belongs to whoever administers contracts: a legal operations lead or commercial manager in larger businesses, a sales or finance administrator in smaller ones. The budget usually sits with the financial director, chief operating officer or general counsel. It is often noticed during renewal season, when the commercial team goes looking for upcoming renewals in the CRM and finance compares them against what it is billing.

## What it costs

There is the direct labour of typing the same contract more than once, and the larger labour of reconciling when the copies disagree. Then there is revenue leakage: escalations not billed, discounts left running past their end date, and renewals missed because the date in the CRM was wrong. The article on [contract terms that never make it into billing rules](/discovery/when-contract-terms-never-make-it-into-the-billing-rules/) looks at the billing side in more depth, and [when your CRM knows something your finance system does not](/patterns/when-your-crm-knows-something-your-finance-system-does-not/) covers the wider pattern.

## Root cause

The contract has no single structured record. The signed document is treated as the source, and every system builds its own copy from it. There is also usually no agreement about which system owns which field. Without that, a correction made in one place never reaches the others. The general principle is described in [one source of truth per fact](/insights/how-to-eliminate-repeated-data-entry-one-source-of-truth-per-fact/), and the supplier-side equivalent appears in [supplier information re-entered across systems](/patterns/why-supplier-information-is-re-entered-across-systems/).

## What good looks like

Every signed agreement produces one contract record with a defined set of fields. Each field has an owning system: renewal and contract value might be owned by the CRM, billing terms by the finance system, and the document itself by the contract repository. At signature, the agreed fields flow from the e-signature tool or contract record into the CRM and finance system automatically, or through a single controlled import. Changes to a contract go through an amendment that updates the record, not through edits in one system. A monthly check compares key fields across systems and flags differences for one person to resolve.

## Questions to ask yourself

- How many times is a new customer contract typed into a system before the first invoice goes out?
- If the renewal date in your CRM and the end date in your finance system disagree, which one is right, and who decides?
- Does your e-signature tool update any other system when a contract is completed?
- When a contract is amended, which systems are updated, and by whom?
- Do you have a list of the contract fields each team actually needs?

## Where Mellorca fits

Mellorca helps businesses define the contract fields each system needs, decide which system owns each one, and build the integration from signature to CRM and finance so that contracts are captured once. Where full integration is not yet worth it, a structured capture form and a controlled import achieve much of the benefit.

## Practical next actions

1. Take five recent contracts and record every place each one was typed in, by whom, and how long it took.
2. Compare the key fields for those contracts across your CRM and finance system and list the differences.
3. Agree a short list of contract fields and name the owning system for each field.
4. Add those fields to your e-signature templates or a capture form completed at signature, so they are entered once.
5. Use the e-signature tool's completion notification, or a daily import, to pass the fields to the CRM and finance system.
6. Run a monthly comparison of renewal dates, fees and payment terms across systems and resolve each difference at the source.
