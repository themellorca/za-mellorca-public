---
hub: patterns
record_id: PAT-250
slug: why-clean-data-is-a-revenue-service-and-risk-issue-not-an-it-issue
title: Why Clean Data Is a Revenue, Service and Risk Issue, Not an IT Issue
description: Handing messy records to an IT provider for a clean-up rarely lasts, because errors are created by sales, service and finance in daily work. Accuracy belongs to the functions that feel the cost.
lead: Handing messy records to an IT provider for a clean-up rarely lasts, because errors are created by sales, service and finance in daily work. Accuracy belongs to the functions that feel the cost.
category: Data Quality, Ownership & Governance
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Data Quality, Ownership & Governance
pattern_family: Data Quality, Ownership & Governance
observable_condition: Data clean-ups are handed to IT or an IT provider, yet wrong, missing and duplicate records keep causing lost quotes, service failures and payment problems.
primary_identification: Data quality assigned to the wrong function: the business functions that create and rely on records are not accountable for their accuracy.
commercial_value_dimensions: Revenue, service quality, cash flow and regulatory risk
sources:
  - Section 16 Quality of information - POPIA | https://popia.co.za/section-16-quality-of-information/
  - Set up duplicate detection rules to keep your data clean - Power Platform | https://learn.microsoft.com/en-us/power-platform/admin/set-up-duplicate-detection-rules-keep-data-clean
related:
  - The Cost of Free-Text Data in Structured Processes | /patterns/the-cost-of-free-text-fields-in-structured-business-processes/
  - The Signs That Your Data Foundation Is Blocking Scale | /patterns/signs-your-data-foundation-is-blocking-scale/
  - When Manual Data Cleaning Becomes a Permanent Role | /patterns/when-manual-data-cleaning-becomes-a-permanent-role/
summary: Handing messy records to an IT provider for a clean-up rarely lasts, because errors are created by sales, service and finance in daily work. Accuracy belongs to the functions that feel the cost.
layout: plain
---
## Observable condition

A medical and dental supplies distributor in George with about forty staff sells to practices across the Garden Route and the Karoo. When the owner raised concerns about "messy data" at a management meeting, the response was unanimous: that is a job for the IT service provider. The provider was asked to "clean up the database" and spent two weeks merging obvious duplicates and deleting blank records.

Three months later little had changed. Sales reps still sent quotes to practice managers who had moved on. Reorder reminders went to closed practices. A dentist who had asked not to receive promotions was still on the mailing list because their details existed under two spellings. The debtors clerk spent hours each week matching payments to accounts with similar names. Each department felt the effects, but none of them saw the problem as theirs.

## Realisation

The realisation is that data quality is decided where the business does its work, not where the servers sit. Records go wrong when a rep captures a new practice in a hurry, when nobody updates a contact who has left, when a credit note is posted to the wrong account. IT can provide tools and run clean-ups, but it cannot know that a practice manager resigned last month or that two similar names belong to different businesses.

Treating clean data as an IT task puts responsibility with the people least able to act on it, and removes it from the people who feel the consequences.

**Realisation prompt:** think of the last three customer complaints, lost sales or billing disputes. For each, ask whether a wrong, missing or duplicated record played a part, and which department created or should have updated it.

## Identification

This is a pattern of data quality assigned to the wrong function. The visible symptom is repeated clean-up projects that do not last. The common assumption is that data quality is a technical matter of databases and software. The structural cause is that the business functions that create, use and benefit from records, such as sales, service and finance, are not accountable for their accuracy, so errors keep entering faster than IT can remove them.

It is related to [why the same data errors keep coming back every week](/patterns/why-the-same-data-errors-keep-coming-back-every-week/), which looks at repeated correction work. This pattern addresses the ownership question underneath it: whose job it is, commercially, to keep records right.

## Diagnosis

- **Responsibility sits with IT by default.** Because data lives in systems, problems with it are routed to whoever looks after the systems.
- **Creators are not owners.** The people who capture and update records are not measured on, or told about, their accuracy.
- **Costs land elsewhere.** A poor record created by sales becomes a problem for finance or service, so the creator never feels the effect.
- **Clean-ups without prevention.** Periodic purges remove errors but leave the capture habits unchanged.
- **No commercial measure.** Nobody tracks the lost quotes, returned deliveries or misallocated payments that bad records cause.

## Commercial impact

The commercial value at stake is revenue, service quality, cash flow and regulatory risk.

Revenue leaks when quotes, reminders and offers go to the wrong person or to customers who no longer exist. Opportunities are missed without anyone knowing they existed.

Service quality falls when deliveries, calls and statements depend on outdated details. Customers experience the business as careless, even when the products and people are good.

Cash flow slows when payments cannot be matched, statements go to the wrong contact or disputes arise from duplicated accounts.

Regulatory risk is real for any business holding personal information. The [Information Regulator's POPIA page](https://inforegulator.org.za/popia/) explains that the Act prescribes eight conditions for the lawful processing of personal information, and that processing includes collection, recording and organisation. One of those conditions is set out in [section 16 of POPIA](https://popia.co.za/section-16-quality-of-information/), which requires reasonably practicable steps to ensure personal information is complete, accurate, not misleading and updated where necessary. Responsibility for that sits with the business, not its software provider.

## Common misidentification

The usual misreading is that a bigger clean-up or a new database will solve it. Without changes in how records are created and maintained, the same problems return.

A second is to treat data quality as a compliance chore. Compliance matters, but the strongest reasons to keep records right are commercial: sales, service and getting paid.

A third is to make one administrator responsible for everything. One person cannot keep pace with records created and changed across every department.

## Possibility

The possibility is that each business function owns the accuracy of the records it creates and relies on, with IT providing the tools that make accuracy easier. Sales owns customer contacts, finance owns account and payment details, operations owns delivery information. Each owner knows the commercial cost of errors in their area and has simple measures to track them.

Tools then support the owners rather than replace them. For example, Microsoft's documentation on [duplicate detection rules](https://learn.microsoft.com/en-us/power-platform/admin/set-up-duplicate-detection-rules-keep-data-clean) describes rules that flag records matching existing ones so duplicates can be caught when records are created. Similar features exist in most CRM and accounting systems; what matters is that a business owner decides how they are used.

## Intervention

Start by making the cost visible. For one month, ask each department to log every problem caused by a wrong, missing or duplicate record: a returned delivery, an unmatched payment, a quote to the wrong person.

Use that log to assign ownership. Each record type gets an owner in the function that creates it, with clear rules for capture and update. Ask IT or your provider to configure validation and duplicate checks to support those rules.

Make accuracy part of normal management. Review a few simple measures monthly, such as duplicates created, statements returned or payments unmatched, in the same meeting as sales and service figures.

## Practical next actions

1. Ask each department to log, for one month, every problem caused by an incorrect or duplicate record.
2. Estimate the effect of each logged problem in time, delay or lost sales, without inventing figures.
3. Assign an owner for each main record type within the function that creates it.
4. Agree simple capture and update rules with each owner, including what to do when a contact leaves.
5. Have IT or your provider set up validation and duplicate checks that support those rules.
6. Add two or three data accuracy measures to your regular management review.

## Common questions

### Does IT have no role in data quality?

IT has an important supporting role: configuring validation, duplicate checks and access, and running technical clean-ups. The business functions decide what correct looks like and keep records current.

### How do we get busy staff to care about data accuracy?

Show them the consequences in their own terms: lost quotes for sales, unmatched payments for finance, failed deliveries for operations. Accuracy improves when people see what errors cost their own work.

### Is POPIA the main reason to keep data clean?

It is one reason, and an important one for personal information. The day-to-day reasons are usually commercial: selling, serving customers and getting paid depend on accurate records.

## Diagnostic questions

- When data problems are raised, who are they sent to by default?
- How many recent complaints, disputes or lost sales involved a wrong or duplicate record?
- Who updates a customer record when a contact person leaves?
- Have previous clean-ups lasted, or did problems return within months?
- Do any of your management measures track the accuracy of core records?

## Bottom line

Clean data is not a technical nicety. It decides whether quotes reach buyers, deliveries reach customers and payments reach the right account, and it carries legal duties. Making the functions that create and use records accountable for them, with IT in support, is what keeps data clean after the clean-up ends.

## Article summary

If repeated data clean-ups never seem to last, the likely cause is that accuracy has been treated as an IT task instead of a business responsibility. Giving sales, finance and operations ownership of their records, supported by the right tools, protects revenue, service, cash flow and compliance. Our page on [sales and customer operations](/topics/sales-and-customer-operations/) and our [digital operations improvement](/services/digital-operations-improvement/) service explain how we approach this. If this sounds familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) about who owns the accuracy of your records.
