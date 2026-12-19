---
hub: discovery
record_id: DISC-071
slug: standard-agreements-that-still-need-every-detail-typed-by-hand
title: Standard agreements that still need every detail typed by hand
description: The wording of routine agreements never changes, yet each copy is prepared by retyping names, fees and dates. How to generate standard agreements from the data you already hold.
lead: The wording of routine agreements never changes, yet each copy is prepared by retyping names, fees and dates. How to generate standard agreements from the data you already hold.
category: Contracts & Obligation Management
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Contracts & Obligation Management
problem_domain: Contracts & Obligation Management
problem_owner: Commercial manager or contracts administrator, with the operations or sales team preparing agreements
budget_owner: Financial director, managing director or general counsel
sources:
  - Word Online (Business) - Connectors | https://learn.microsoft.com/en-us/connectors/wordonlinebusiness/
  - Templates - Docusign - Documentation | https://developers.docusign.com/docs/esign-rest-api/esign101/concepts/templates/
  - Data replication - Docusign - Documentation | https://developers.docusign.com/docs/esign-rest-api/esign101/concepts/tabs/data-replication/
  - Electronic Communications and Transactions Act 25 of 2002 - South African Government | https://www.gov.za/documents/electronic-communications-and-transactions-act
related:
  - Contract details typed again into the CRM and the ERP, and why the copies drift | /discovery/contract-details-typed-again-into-the-crm-and-the-erp/
  - Nobody owns the obligations that start after a contract is signed | /discovery/nobody-owns-the-obligations-that-start-after-a-contract-is-signed/
  - Service levels promised in contracts that nobody turns into daily work | /discovery/service-levels-promised-in-contracts-that-nobody-turns-into-daily-work/
summary: The wording of routine agreements never changes, yet each copy is prepared by retyping names, fees and dates. How to generate standard agreements from the data you already hold.
layout: plain
---
A recruitment and staffing agency in Cape Town sends out about forty standard placement agreements a month. Each one starts as a Word document saved from last month's version. A consultant replaces the client name, registration number, physical address, contact person, fee percentage, guarantee period and start date, then sends it for signature. Every so often a field is missed. One agreement went out with the previous client's company name in the second paragraph. Another quoted last year's fee. The legal content of the agreement never changes, yet every copy is hand-made.

Standard agreements exist so that nobody has to draft from scratch. But if the details still have to be typed in by hand each time, the business has only standardised the wording, not the work.

## What people are trying to solve

Businesses searching for this problem describe it in practical terms: too much time spent preparing routine agreements, errors from copying old documents, customer details that already exist in the CRM being typed again, and signed agreements whose captured details do not match the system. What they want is for routine agreements to be generated from data that already exists, checked once, and sent for signature without retyping.

## Where the repetition comes from

Most standard agreements have three kinds of content. There is fixed legal wording, which rarely changes. There are variable commercial details, such as party names, registration and VAT numbers, addresses, fees, dates and terms. And there are optional clauses that apply only in some cases. The fixed wording is already standard. The repetition is in the variable details, which are usually stored somewhere else already, in the CRM, the quote, the onboarding form or the finance system, and then typed into the document by hand.

## How existing tools remove the typing

Document generation does not need specialist software. Microsoft's documentation for the [Word Online (Business) connector](https://learn.microsoft.com/en-us/connectors/wordonlinebusiness/) describes a Populate a Microsoft Word template action: you add named content controls to a Word template, such as plain text, drop-down lists and repeating sections for tables, and an automated flow fills them with values from other systems to produce a new document. The same page lists limitations worth knowing, including unsupported control types such as date pickers and check boxes, a file size limit, and that template creation on Mac is not supported.

E-signature platforms take a similar approach for the signing stage. Docusign's developer documentation on [templates](https://developers.docusign.com/docs/esign-rest-api/esign101/concepts/templates/) explains that a template is a reusable envelope definition with generic recipient roles rather than named people, and that envelopes created from it are pre-populated with the template's information. Its page on [data replication](https://developers.docusign.com/docs/esign-rest-api/esign101/concepts/tabs/data-replication/) describes how a value entered once fills every field that shares the same label, so a counterparty does not have to type the same company name on several pages.

These features do not remove the need for judgement on unusual deals. They remove the copying on the routine ones.

## The legal footing

South African businesses sometimes hesitate to move routine agreements fully online. The [Electronic Communications and Transactions Act 25 of 2002](https://www.gov.za/documents/electronic-communications-and-transactions-act) provides the framework for facilitating and regulating electronic communications and transactions in South Africa. Certain kinds of agreement carry specific formality requirements, so confirm with your legal adviser which of your standard agreements can be generated and signed electronically, and keep anything with special requirements on its own path.

## Who owns this and why it surfaces

The practical owner is the commercial manager or contracts administrator, sometimes the operations manager in a smaller business. The budget owner is usually the financial director or managing director, or general counsel where one exists. The problem becomes urgent as contract volume grows. At ten agreements a month, copying a previous document is manageable. At fifty, the errors and the time add up, and the business notices that routine agreements are waiting in someone's queue while deals stall.

## What it costs

There is the direct time spent preparing and checking each agreement, which scales with volume. There are errors that reach customers, such as wrong names, fees or dates, and the rework and occasional disputes they cause. There is slower time to signature, which delays starts and first invoices. And there is the downstream cost when details captured in the agreement differ from those in your systems, a pattern covered in [how one typing error becomes a disputed invoice](/insights/how-one-typing-error-becomes-a-disputed-invoice-and-a-wrong-report/). The wider cost of manual formatting work is set out in [hours lost to formatting documents by hand](/impact/formatting-documents-spreadsheets-by-hand-cost/).

## Root cause

Standard agreements were standardised as documents rather than as data. Variable fields were never named or linked to the system that holds them, so the only way to fill them is to type. Often the source data is itself incomplete, for example a CRM without registration numbers, which forces people back to email and old documents. The onboarding side of this is discussed in [onboarding new customers by email](/impact/manual-customer-onboarding-email-checklists-revenue-delay-cost/).

## What good looks like

Each standard agreement exists as one approved template with named fields for every variable detail and clearly marked optional clauses. The fields are filled from the system that holds the data, usually the CRM or quote, and the person preparing the agreement only checks and approves. The signing template uses roles and shared field labels so the counterparty enters any missing detail once. When the agreement is signed, the completed copy is stored with the customer record, as described in [gathering signed agreements in one place](/discovery/why-signed-agreements-end-up-scattered-and-how-to-gather-them/). Anything outside the template's options goes to legal for drafting.

## Questions to ask yourself

- How many of your standard agreements start as a copy of the last one sent?
- Which details in those agreements already exist in your CRM or finance system?
- How often has an agreement gone out with another customer's details or an old fee?
- Does every standard agreement have one approved master template, and who controls it?
- How long does it take from a deal being agreed to the agreement being sent for signature?

## Where Mellorca fits

Mellorca helps businesses turn standard agreements into data-driven templates, connect them to the CRM or quoting system that holds the details, and set up the signing and filing flow. We also look at the source data, because a template is only as good as the fields that feed it.

## Practical next actions

1. List your standard agreements and count how many of each are prepared per month.
2. For the highest-volume agreement, mark every variable detail and note which system already holds it.
3. Create one approved master template with named fields for those details, and retire copies saved from old agreements.
4. Fill missing source data, such as registration and VAT numbers, in the CRM so templates can be populated reliably.
5. Set up automated generation from the CRM or quote, followed by a human check before sending.
6. Confirm with your legal adviser which agreements can be generated and signed electronically, and route exceptions separately.
