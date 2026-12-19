---
hub: discovery
record_id: DISC-159
slug: customer-contact-details-disagree-between-crm-and-finance-system
title: Customer contact details that disagree between the CRM and the finance system
description: Sales updates a buyer's email in the CRM, finance keeps invoicing the old one. Why two customer records drift apart, what it costs in collections, and how to decide which system owns each field.
lead: Sales updates a buyer's email in the CRM, finance keeps invoicing the old one. Why two customer records drift apart, what it costs in collections, and how to decide which system owns each field.
category: Accounts Receivable & Collections
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Accounts Receivable & Collections
problem_domain: Accounts Receivable & Collections
problem_owner: Credit control or finance operations manager, jointly with the sales operations lead who owns customer records in the CRM
budget_owner: Financial director or managing director
sources:
  - Synchronization and data integration - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/admin-synchronizing-business-central-and-sales
  - Protection of Personal Information Act 4 of 2013 - South African Government | https://www.gov.za/documents/protection-personal-information-act
related:
  - Sales promises payment extensions that finance cannot see | /discovery/how-informal-payment-extensions-from-sales-undermine-collections/
  - Collections teams chase customers without a reliable priority queue | /discovery/collections-teams-chase-customers-without-a-priority-queue/
  - Disputes are tracked separately from invoice status | /discovery/why-invoice-disputes-live-in-email-while-the-ledger-says-overdue/
summary: Sales updates a buyer's email in the CRM, finance keeps invoicing the old one. Why two customer records drift apart, what it costs in collections, and how to decide which system owns each field.
layout: plain
---
A credit controller phones a customer about an invoice that is 45 days overdue. The person who answers says the accounts contact left in March, and that a new finance manager has been asking why no invoices have arrived since. The salesperson knew about the change. She updated the CRM weeks ago. The accounting system still holds the old name, the old email address and the old phone number, and every invoice, statement and reminder has been going to a mailbox nobody reads.

Nothing here is unusual. Most growing businesses hold customer details in at least two places: a CRM where sales and account managers work, and an accounting or ERP system where invoices are raised and payments are chased. The two copies start out identical and drift apart from the first day.

## Why the two records drift

Each team updates the copy it uses. Sales hears about a new buyer, a changed head office address or a new procurement portal, and records it in the CRM because that is where their pipeline and notes live. Finance hears about a new accounts payable clerk when a payment remittance arrives, and records it in the accounting system because that is where the debtor sits. Neither team is doing anything wrong. They are each maintaining the record they own in practice, without anyone having agreed who owns what.

The drift is worst for the fields that matter most to collections: the billing contact, the email address invoices are sent to, the customer's purchase order requirements, the registered company name and the VAT number. These fields rarely matter to a sales conversation, so sales has little reason to check them. They matter enormously to whether an invoice is accepted and paid.

## Integration does not settle ownership on its own

Connecting the CRM to the finance system helps, but only if someone decides the rules. Microsoft's documentation on [synchronisation between Business Central and Dataverse](https://learn.microsoft.com/en-us/dynamics365/business-central/admin-synchronizing-business-central-and-sales) is a useful illustration of how these integrations actually behave. Customers in the finance system map to accounts in the CRM, and the standard mapping can run in both directions. Contacts only synchronise when they meet filter conditions, for example a contact must be a person and must be linked to a company. Customers that are blocked in the finance system are filtered out by default.

The same page notes that synchronisation runs on scheduled jobs and does not guarantee real-time consistency between the two services. That is not a flaw; it is how most integrations between business applications work. But it means three things for collections. A contact captured without a company link may never reach finance. A change made in both systems between two sync runs needs a rule to decide which one wins. And a blocked or on-hold customer may stop syncing at exactly the moment collections most needs accurate details.

Whatever tools you use, the integration settings embody decisions about ownership. If those decisions were made by whoever set up the connector, rather than by finance and sales together, the drift will continue with more automation behind it.

## Why a billing model change brings it to the surface

Many businesses live with inconsistent contacts for years because invoices are few and personal relationships fill the gaps. The problem tends to become visible when billing changes. Moving from once-off project invoices to monthly subscriptions, adding usage-based charges, or sending invoices by email instead of with the delivery all multiply the number of documents that depend on the right contact. A wrong address that once affected one invoice a quarter now affects twelve a year, plus statements and reminders.

The cost shows up in collections, not in the CRM. Invoices that never reach the right person are not disputed; they are simply not paid. Credit controllers spend their time tracing who the customer's finance contact is instead of chasing balances. Reminders go to former employees. When the right person finally sees the account, they receive several overdue invoices at once, which often triggers a query and a further delay. If you want to see how this kind of duplication grows across systems, the article on [customer data copied into too many applications](/discovery/customer-data-is-copied-into-too-many-applications-to-track/) traces the wider pattern.

## A data protection angle, not just an efficiency one

Customer contact details for named individuals are personal information. In South Africa the [Protection of Personal Information Act 4 of 2013](https://www.gov.za/documents/protection-personal-information-act) sets minimum conditions for processing personal information by private bodies, and the bulk of its operative sections have been in force since 1 July 2020. Sending invoices, account balances and payment reminders to someone who has left the customer's business is an avoidable disclosure, and keeping two copies that disagree makes it harder to answer the simple question of which details you hold and where they came from. The safer and more efficient answer is the same: one agreed owner for each contact field.

## Root cause: no field-level ownership

The symptom looks like a data quality problem, and teams often respond with a clean-up exercise. Clean-ups help for a few months. The underlying cause is that nobody has decided, field by field, which system is the master and which team is responsible for keeping it right. Without that decision, every update becomes a race between two teams.

A workable split in many small and mid-sized businesses looks like this:

- **Finance owns** legal entity name, registration and VAT number, billing address, the invoice delivery email, payment terms and credit status.
- **Sales owns** relationship contacts, decision makers, opportunity notes and the trading name customers use day to day.
- **Shared with rules**: the accounts payable contact person. Either team may learn of a change, but only one system records it, and the other receives it through the integration or a request.

The specific split matters less than the fact that it is written down, agreed and reflected in how the integration or manual process works.

## Diagnostic questions

- When an invoice bounces or a reminder reaches a departed employee, who is told, and which record do they update?
- Can you produce a list of customers whose billing email differs between the CRM and the finance system today?
- If your systems are integrated, who decided the sync direction for each field, and is that decision documented?
- Are new customer accounts created first in the CRM or in finance, and does the second system get every field it needs?

## What good looks like

Each customer has a billing contact that is captured at onboarding, held in one master system and visible, read-only, in the other. A bounced invoice email creates a task for the owner of that field rather than an informal message. A monthly comparison report flags differences between the two systems, and the number trends towards zero. Collections staff no longer start a call by asking who they should be speaking to. For the onboarding side of this, see [how to design better new-customer intake](/insights/how-to-design-a-new-customer-intake-that-collects-once-and-starts-right/), and for keeping relationship contacts current after a sale, [why contact roles go stale after the deal](/discovery/nobody-keeps-customer-contact-roles-current-after-the-deal/).

## Where Mellorca fits

Mellorca helps businesses map which customer fields each system should own, review existing CRM and accounting integrations against that map, and set up the sync rules, exception reports and simple workflows that keep the two in step. Where customer data is also flowing through several other connections, the work starts with a short audit of where the record is actually copied, as described in [why one customer record ends up in many connections](/discovery/why-one-customer-record-ends-up-flowing-through-many-different-connections/).

## Practical next actions

1. Export customer name, billing email, billing contact and VAT number from both the CRM and the finance system, and count how many customers differ on each field.
2. Agree a written field ownership map between finance and sales operations, naming the master system and the responsible team for every billing-related field.
3. Review your integration or manual update routine against that map, including sync direction, filters that exclude contacts, and what happens to blocked or on-hold customers.
4. Route bounced invoice and reminder emails to a shared mailbox and create a task for the field owner each time one arrives.
5. Add the billing contact and invoice delivery email as required fields when a new customer is set up, in whichever system is the master.
6. Run the comparison report monthly and review the count of mismatches with both teams until it stays close to zero.
