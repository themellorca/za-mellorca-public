---
hub: patterns
record_id: PAT-142
slug: why-client-setup-requires-multiple-departments-to-re-key-data
title: Why Client Setup Requires Multiple Departments to Re-Key Data
description: Sales, finance, service and technical teams each type the same new client into their own system. Why that happens, why the records drift apart and how to set up a client once.
lead: Sales, finance, service and technical teams each type the same new client into their own system. Why that happens, why the records drift apart and how to set up a client once.
category: Client Onboarding & Service Delivery
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Client Onboarding & Service Delivery
pattern_family: Client Onboarding & Service Delivery
observable_condition: When a new client is signed, sales, finance, the service desk and technical teams each type the same company details and contacts into their own systems, and within weeks the records disagree.
primary_identification: Fragmented master data at creation: no system is named as the source for client details and nothing carries them to the other systems, so each department builds its own version.
commercial_value_dimensions: Administrative capacity, billing accuracy, speed to service, data-protection risk and client experience
sources:
  - What is Microsoft Dataverse? - Power Apps | https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro
  - https://inforegulator.org.za/wp-content/uploads/2020/07/InfoRegSA-act-2013-004.pdf | https://inforegulator.org.za/wp-content/uploads/2020/07/InfoRegSA-act-2013-004.pdf
related:
  - Why Teams Recreate the Same Project Setup for Every Client | /patterns/why-teams-recreate-the-same-project-setup-for-every-client/
  - Why does winning a customer create an internal scramble? | /patterns/why-does-winning-a-customer-create-an-internal-scramble/
  - The Operational Pattern Behind Inconsistent Client Experiences | /patterns/the-operational-pattern-behind-inconsistent-client-experiences/
summary: Sales, finance, service and technical teams each type the same new client into their own system. Why that happens, why the records drift apart and how to set up a client once.
layout: plain
---
## Observable condition

A Pretoria IT managed-services provider signs a new client with sixty users. Sales enters the company details in the CRM. Finance types the same company name, VAT number, billing contact and address into the accounting system to set up the debtor account. The service desk creates the client again in its ticketing tool, along with the site addresses and key contacts. The technical team adds the client to its monitoring platform and the password vault. Payroll is untouched, but four departments have each typed the same facts.

By the end of the first month the records disagree. The accounting system has the registered address, the service desk has the branch address, the CRM has an old phone number and the monitoring tool spells the company name differently. A billing contact changes, and only one system is updated.

Each department did exactly what its process asked. The duplication is built into the way the business sets up a client.

## Realisation

The realisation is that the business does not have one client record. It has several, each owned by a different department, each created by hand from the same source material. Re-keying is not only slow. It creates multiple versions of the truth from the first day of the relationship, and every later change has to be repeated in every system to keep them aligned.

The cost does not stop at setup. Wrong invoices, misdirected tickets and missed renewals often trace back to a client detail that was correct in one system and not in another.

**Realisation prompt:** count the systems in which a new client's name, address and main contact are typed by hand during setup. Then check whether those systems agree for a client signed six months ago.

## Identification

This is a pattern of fragmented master data at the point of creation. The visible symptom is repeated typing across departments. The common assumption is that each department needs its own record in its own system. The structural cause is that no system is defined as the source for client details, and nothing carries those details from the source to the systems that need them.

It is related to [when client information is collected but not reused](/patterns/when-client-information-is-collected-but-not-reused/), which looks at information gathered from the client and then asked for again. Here the focus is internal: the same details being typed by several departments into several systems, and the drift that follows.

## Diagnosis

- **No source of record is named.** Nobody has decided which system owns the client's legal name, registration number, billing details and contacts.
- **Setup is a series of departmental tasks.** Each department is told about the new client, usually by email, and creates its own record when it gets to it.
- **Systems are not connected.** The CRM, accounting, service desk and technical tools hold overlapping fields with no integration or shared reference between them.
- **Changes are not propagated.** When a client updates a contact or address, the change is made where it was reported and not elsewhere.
- **Identifiers differ.** Each system assigns its own client code, so matching records across systems later requires manual comparison.

## Commercial impact

The commercial value at stake is administrative capacity, billing accuracy, speed to service and risk.

Setup takes longer than it should because it waits for each department in turn. A client may be live in the CRM but unable to log a ticket because the service desk has not created them yet.

Errors cost money and goodwill. A misspelt company name on a tax invoice, an invoice sent to a former contact or an escalation routed to the wrong site each lead to rework and an awkward conversation. The Impact note on [the pain of duplicated data entry](/impact/pain-employees-duplicated-data-entry/) describes how this repetitive work wears on the people doing it.

There is also a legal dimension when the records include personal information about client contacts. Section 16 of the [Protection of Personal Information Act](https://inforegulator.org.za/wp-content/uploads/2020/07/InfoRegSA-act-2013-004.pdf) requires a responsible party to take reasonably practicable steps to keep personal information complete, accurate, not misleading and updated where necessary. That is harder to show when the same contact is held in five versions.

## Common misidentification

The usual response is a data clean-up project: export everything, compare spreadsheets and correct the differences. Clean-ups help briefly, but if every new client is still typed into each system separately, the drift starts again the next day. The Insight on [how to clean data without creating a never-ending clean-up project](/insights/how-to-clean-data-without-creating-a-never-ending-cleanup-project/) explains why prevention matters more than correction.

Another response is to replace all the systems with one. Sometimes consolidation is right, but often each department's tool does its job well. The problem is the absence of a source and a flow, not the number of tools.

## Possibility

The possibility is a single client setup that starts in one place and reaches every system that needs it. One system is named the source for core client details. When a client is approved there, the accounting, service and technical systems receive the same details automatically or through one controlled step, with a shared client identifier that links the records. Changes are made once at the source and flow outward.

Shared data platforms are built for exactly this. [Microsoft's overview of Dataverse](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro) describes storing business data in shared tables used by several applications, with business rules and validation applied regardless of which app the data is entered through. Many CRM, accounting and service-desk products offer comparable integrations or connectors. The Insight on [one source of truth per fact](/insights/how-to-eliminate-repeated-data-entry-one-source-of-truth-per-fact/) sets out the design principle in more detail.

## Intervention

Start with a field map, not a software decision. List every field typed during client setup, every system that holds it and who types it. For each field, choose one source system and one owner.

Next, replace departmental setup emails with one setup record. Even before any integration, a single approved form that every department copies from, with one shared client code, reduces variation.

Then automate the highest-value flows, usually from the CRM or the setup form to accounting and the service desk, and decide how changes will be pushed after setup.

## Practical next actions

1. **Map the setup fields.** List every field entered for a new client, in which systems and by which department.
2. **Name a source per field.** Decide which system owns legal name, registration and VAT numbers, billing details and each type of contact.
3. **Introduce a shared client code.** Use one identifier across all systems so records can be matched without manual comparison.
4. **Replace setup emails with one approved record.** Have every department work from the same setup form until integration is in place.
5. **Automate one flow first.** Connect the source to the system with the most re-keying, often accounting, and measure errors before and after.
6. **Define how changes travel.** Agree where a client's change of address or contact is recorded and how it reaches the other systems.

## Diagnostic questions

- How many systems receive the same client details by hand during setup?
- Which system would you trust for a client's correct billing contact today, and why?
- Can you match a client's record in the CRM, accounting and service desk without searching by name?
- When a client changes a contact, how many places must be updated, and who checks that they were?
- How long after signature can a new client log their first service request?

## Article summary

When several departments re-key the same client details, the business creates competing versions of each client on day one. Naming a source for each fact, using a shared client code and letting setup flow from one record to every system reduces administration, prevents billing and service errors and makes it easier to keep client information accurate. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where the constraint sits in your own operation and how Mellorca may be able to help.
