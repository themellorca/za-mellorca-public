---
hub: insights
record_id: INS-364
slug: how-to-clean-data-during-a-system-migration
title: How to Clean Data During a System Migration
description: A step-by-step method for cleansing data as part of a system migration: profile it, set rules, decide where each fix happens, merge duplicates and prove the result in trial loads.
lead: A step-by-step method for cleansing data as part of a system migration: profile it, set rules, decide where each fix happens, merge duplicates and prove the result in trial loads.
category: Data Management
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: Data Management
sources:
  - The Government Data Quality Framework | https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework
  - CRM data migration to Dataverse: Key insights and best practices - Power Platform | https://learn.microsoft.com/en-us/power-platform/architecture/key-concepts/data-migration
  - https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf | https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf
related:
  - How to Choose Where Business Data Should Live | /insights/how-to-choose-where-business-data-should-live/
  - Why Data Migration Is More Than Moving Records | /insights/why-data-migration-is-more-than-moving-records/
  - How to Design a Simple Business Database | /insights/how-to-design-a-simple-business-database/
summary: A step-by-step method for cleansing data as part of a system migration: profile it, set rules, decide where each fix happens, merge duplicates and prove the result in trial loads.
layout: plain
---
Clean data during a migration in six passes: profile what you have, agree the rules the new system needs, decide for each problem whether it is fixed in the old system, during transformation or after loading, merge duplicates with a clear rule for which values win, leave out what should not move, and prove the result in repeated trial loads. Doing it in that order keeps cleansing tied to the go-live date instead of turning into an open-ended tidy-up.

A migration is the best chance most businesses get to fix their data, because every record passes through someone's hands anyway. It is also a trap. Teams either load everything as it is and promise to clean up later, which rarely happens, or they try to perfect every record and miss the cutover date. The method below sits between those two.

## Step 1: Profile before you plan

Start by measuring the data rather than guessing at its state. Export the main record types, such as customers, suppliers, products and open transactions, and count the problems. The UK government's [Government Data Quality Framework](https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework) offers six dimensions that make a good checklist:

- **Completeness:** are essential values populated? For example, how many customers have no email address or VAT number?
- **Uniqueness:** does each real customer, supplier or product appear once?
- **Consistency:** do values agree across records and systems, such as the same customer name in accounting and in the CRM?
- **Timeliness:** is the data current enough, for example contact people who left years ago?
- **Validity:** are values in the expected format and range, such as postal codes with four digits and dates that are real dates?
- **Accuracy:** does the data match reality, such as the bank details a supplier actually uses?

A spreadsheet with filters is enough for most small businesses. The output is a short table: record type, problem, number of records affected. That table becomes the cleansing backlog and makes the size of the job visible early.

## Step 2: Let the new system set the rules

The new system decides what "clean enough" means, because it will reject or misbehave on data that breaks its rules. List its mandatory fields, required formats, permitted values and unique keys. A new accounting system might require a tax status on every customer; an inventory system might insist that unit of measure comes from a fixed list.

Then add the business rules the new system cannot check for you: every active debtor has a valid statement email, every product sold online has a weight, every supplier with payments due has verified bank details. Keep the list short and tied to things the business actually does after go-live.

## Step 3: Decide where each fix happens

This is the decision that saves the most time. Each problem in the backlog should be fixed in one of three places:

- **In the old system, before extraction.** Best for problems that need human judgement, such as merging two customer accounts with open balances, or confirming supplier bank details. People fix these in a familiar screen, and the fix is preserved if the migration is rerun.
- **During transformation.** Best for rule-based changes applied to many records at once, such as converting province names to a standard list, splitting full names into first name and surname, or trimming spaces from codes. Write the rule once and it runs on every trial load.
- **In the new system, after go-live.** Acceptable only for problems that do not block work on day one, with a named owner and a deadline.

The framework also advises using root cause analysis to solve data quality issues at source rather than applying temporary fixes. During a migration this means asking why each major problem exists. If the old system allowed free-text provinces, the new one should use a dropdown, or the same mess will be back within months. Common entry points for duplicates are covered in [how duplicate data gets into business systems](/insights/how-duplicate-data-gets-into-business-systems/).

## Step 4: Merge duplicates with a survivorship rule

Duplicates need two decisions: how to detect them and which values survive the merge. Detection rules should start strict, such as the same company registration number, the same VAT number or the same email domain plus a similar name, and loosen only with human review. Survivorship rules decide, field by field, which record wins: perhaps the most recently updated phone number, the billing address from the account with the most recent invoice, and the credit limit from the finance-approved record.

Never merge records with open transactions automatically. Merging two debtor accounts with balances must be done in the old system or by finance, so the balances stay correct and the reconciliation still works.

## Step 5: Leave out what should not move

Microsoft's Power Platform guidance on [data migration](https://learn.microsoft.com/en-us/power-platform/architecture/key-concepts/data-migration) advises identifying and excluding nonessential data early and including validation and cleansing steps in the migration workflow. Typical exclusions are test records, customers with no activity for many years and no open balance, obsolete products with no stock, and contacts whose email addresses bounce.

Excluding records is also a privacy decision. Section 14 of the [Protection of Personal Information Act](https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf) says personal information must not be retained longer than necessary for its purpose, unless an exception such as a legal requirement applies, and section 16 requires reasonably practicable steps to keep personal information complete, accurate, not misleading and updated where necessary. A migration that carries across every old contact record makes both harder. Keep excluded data in a controlled archive only where there is a reason to, such as tax records, and record the decision.

## Step 6: Prove it in trial loads

Cleansing is not finished until clean data has loaded into the new system and worked. Run at least two or three trial migrations into a test environment. Each one produces three outputs: records rejected by the new system, records that loaded but broke a business rule, and the reconciliation totals. The rejection and exception lists go back to the owners of the data as named tasks, not to the project team as a general complaint.

Track the backlog numbers from Step 1 across each trial load. When the blocking problems reach zero and the remaining ones have owners and dates, cleansing is done for migration purposes. Set a freeze date shortly before cutover after which only urgent changes are made in the old system, so the final load matches what was tested.

## A hypothetical example

Consider a hypothetical Bloemfontein agricultural supplier moving 9,000 customer records to a new ERP. Profiling shows 1,400 likely duplicates, 2,100 customers with no activity in five years and no balance, and 600 with free-text provinces. The team merges 140 duplicates with open balances in the old system, with finance approving each; standardises provinces in the transformation script; and leaves the 2,100 dormant records in a read-only archive. The new system's dropdown prevents free-text provinces from returning. Three trial loads cut the rejection list from 900 records to 12, all fixed before the freeze.

Ongoing quality after go-live is a separate discipline, described in [how to clean data without creating a never-ending clean-up project](/insights/how-to-clean-data-without-creating-a-never-ending-cleanup-project/). More on keeping operational data trustworthy is in our [data, reporting and visibility](/topics/data-reporting-and-visibility/) topic, and our [systems implementation and integration service](/services/systems-implementation-integration/) can run the cleansing work alongside your team.

## Practical next actions

1. Export your main record types and profile them against completeness, uniqueness, consistency, timeliness, validity and accuracy.
2. List the new system's mandatory fields, formats and permitted values, and add a short set of business rules.
3. For each problem in the backlog, decide whether it is fixed in the old system, in transformation or after go-live, and assign an owner.
4. Write detection and survivorship rules for duplicates, and route any merge involving open balances to finance.
5. Agree exclusion criteria, considering POPIA retention and quality duties, and record what is archived and why.
6. Run repeated trial loads, send rejection lists to data owners, and set a freeze date before cutover.

## Common questions

### Should we clean data before or after migrating?

Mostly before and during, because the new system will reject or mishandle data that breaks its rules. Fixes needing judgement belong in the old system, rule-based fixes in transformation, and only non-blocking issues should wait until after go-live.

### How do we know when cleansing is finished?

It is finished for migration purposes when trial loads show no blocking rejections and every remaining issue has an owner and a date. Perfect data is not the goal; data the new system and the business can work with is.

### Is it safe to leave old records behind?

Often yes, and POPIA's retention condition supports not keeping personal information longer than necessary. Records needed for legal or tax reasons should go into a controlled archive with an owner rather than being deleted or migrated by default.
