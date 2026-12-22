---
hub: insights
record_id: INS-240
slug: what-ai-ready-data-actually-means-for-a-normal-business
title: What AI-Ready Data Actually Means for a Normal Business
description: AI-ready data is not a platform purchase. It is records that are findable, defined, accurate enough, correctly permissioned and traceable for one named use. Five plain tests for owners.
lead: AI-ready data is not a platform purchase. It is records that are findable, defined, accurate enough, correctly permissioned and traceable for one named use. Five plain tests for owners.
category: Data Quality
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Data Quality
sources:
  - The Government Data Quality Framework | https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework
  - Section 16 Quality of information - POPIA | https://popia.co.za/section-16-quality-of-information/
  - Get ready for Microsoft Copilot with SharePoint Advanced Management - SharePoint in Microsoft 365 | https://learn.microsoft.com/en-us/sharepoint/get-ready-copilot-sharepoint-advanced-management
related:
  - How to Design Better Operational Data | /insights/how-to-design-better-operational-data/
  - How Duplicate Contacts and Companies Damage Operations | /insights/how-duplicate-contacts-and-companies-damage-operations-costs-and-controls/
  - How bad CRM data gets created | /insights/how-bad-crm-data-gets-created/
summary: AI-ready data is not a platform purchase. It is records that are findable, defined, accurate enough, correctly permissioned and traceable for one named use. Five plain tests for owners.
layout: plain
---
Ask three suppliers what "AI-ready data" means and you may hear about data lakes, vector databases and a platform migration. For a business with forty staff, an accounting package, a CRM, a shared drive and a few spreadsheets, that answer is not useful. Most owners need something plainer: a way to tell whether the information they already hold could be put in front of an AI tool without producing wrong answers, exposing something private, or creating a clean-up project that never ends.

This article offers a working definition and a short set of tests you can run on your own records. It deliberately avoids technology choices. If your data passes these tests for one specific use, it is ready enough for that use. If it fails, no platform will fix it for you.

## Ready for what? Start with one use

Data is never ready in general. It is ready for a purpose. The UK government's [Government Data Quality Framework](https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework) makes this point directly: it describes data quality as fitness for purpose and notes that the same data is unlikely to be equally fit for every use. A customer list that is good enough to send a newsletter may be nowhere near good enough to let an assistant quote prices or promise delivery dates.

So the first step is to name one job you want AI to help with. Examples that small and mid-sized businesses commonly consider include drafting replies to customer queries, summarising a client's history before a meeting, answering staff questions from internal policies, or flagging overdue accounts. Each one draws on different records, and each one has a different cost of being wrong. Write the use down in a sentence, including who will rely on the output and what they will do with it.

## The five tests for a normal business

Once the use is named, run the records it depends on through five questions. None of them needs a data scientist.

### 1. Can the tool find the right version?

Many businesses hold the same document in several places: the price list in the shared drive, an older copy attached to emails, a "final final" version on someone's desktop. A person usually knows which one is current. An AI tool does not. If it reads all three, it may quote last year's price with complete confidence. Data is ready on this test when each fact or document the use relies on has one agreed home, and superseded copies are archived or clearly marked. Our guide on [deciding which system owns which data](/insights/how-to-decide-which-system-owns-which-data/) covers how to settle this.

### 2. Does each field mean the same thing to everyone?

A field called "status" might mean payment status to finance and project status to operations. A "customer since" date might be the first quote or the first invoice depending on who captured it. People work around this ambiguity by context and by asking each other. A tool cannot. The test is whether the fields your use depends on have written definitions that staff actually follow. A short [practical data dictionary](/insights/what-a-practical-data-dictionary-looks-like/) is usually enough.

### 3. Is it accurate and current enough for this use?

The data quality framework lists six dimensions: completeness, uniqueness, consistency, timeliness, validity and accuracy. You do not need to score all six across the whole business. Pick the ones that would hurt this particular use. For a customer-reply assistant, timeliness and accuracy of contact details and order status matter most. For a meeting-summary tool, completeness of notes matters more. Take a sample of twenty or thirty records and check them by hand against reality. If a quarter are wrong, the tool will be wrong at roughly that rate, only faster and more convincingly.

There is also a legal angle for personal information. Section 16 of the Protection of Personal Information Act, as set out on [popia.co.za](https://popia.co.za/section-16-quality-of-information/), requires a responsible party to take reasonably practicable steps to keep personal information complete, accurate, not misleading and updated where necessary, having regard to the purpose for which it is used. Putting stale records into an AI-assisted process does not change that obligation. It tends to make failures more visible to customers.

### 4. Would the tool see only what the person using it should see?

This is the test businesses most often skip. Many AI assistants that work inside your existing systems inherit the permissions already set there. Microsoft's guidance on [preparing SharePoint for Copilot](https://learn.microsoft.com/en-us/sharepoint/get-ready-copilot-sharepoint-advanced-management), for example, says that Copilot and agents retrieve data while respecting existing permissions and sharing settings, and notes that SharePoint's default sharing settings are the most permissive option. In plain terms: if a salary spreadsheet was shared with "everyone in the organisation" three years ago and forgotten, an assistant can surface it to anyone who asks the right question.

Data is ready on this test when the folders, sites and records in scope have a known owner, sharing has been reviewed, and sensitive material such as HR files, banking details and disciplinary records is restricted to the people who need it. See our article on [giving AI the context it needs without giving it everything](/insights/how-to-give-ai-the-context-it-needs-without-giving-it-everything/) for a fuller treatment.

### 5. Can someone trace an answer back to its source?

When an assistant tells a staff member that a client is on a 30-day payment term, someone should be able to check where that came from. Data is ready on this test when records carry enough history to show who changed what and when, and when the tool can point to the document or record it used. Without this, errors cannot be corrected at the source, and the same wrong answer keeps coming back.

## What AI-ready data does not require

Owners are sometimes told they need to centralise everything, buy a new platform, or clean every record before starting. Usually none of that is true for a first, contained use. You do not need perfect data across the business. You need data that is good enough for one job, with known gaps, and a person checking outputs while you learn how often the tool gets things wrong. Our piece on [why AI readiness is really systems readiness](/insights/why-ai-readiness-is-really-systems-readiness/) explains why the surrounding systems usually matter more than the model itself.

Equally, unstructured material counts. Policies, proposals, email threads and meeting notes are often where most of the useful knowledge sits. The same five tests apply to them: one current version, consistent naming, reasonable accuracy, sensible access and traceability.

## A worked illustration

Consider a hypothetical plumbing and maintenance company with three branches that wants an assistant to draft responses to customer emails about job status. Running the five tests might show the following. Job status lives in the job-management system, which is good, but branch staff also keep a whiteboard that is more current. The status field has eight values, two of which mean roughly the same thing. A sample of thirty jobs shows six with a status that no longer matches what happened. The shared mailbox the assistant would read also contains supplier invoices with banking details. Nobody can say which version of the call-out fee schedule is current.

None of these problems is about AI. Each is an existing operational weakness that staff were absorbing through memory and phone calls. The company's first useful step would be to retire the whiteboard, merge the duplicate status values, correct the sample errors and find out why they happened, move supplier invoices to a separate mailbox and publish one fee schedule. After that, a supervised trial becomes reasonable.

## Practical next actions

1. Write down one specific AI use in a sentence, including who will rely on the output and what a wrong answer would cost.
2. List the records, documents and folders that use would draw on, and name an owner for each.
3. Check a sample of twenty to thirty records by hand for accuracy and currency, and note the error rate.
4. Review sharing and permissions on every folder or site in scope, and restrict sensitive material before any tool is connected.
5. Agree written definitions for the fields the use depends on, and archive or label superseded documents.
6. Run a supervised trial where a person checks every output, and log each error back to the record or document that caused it.
