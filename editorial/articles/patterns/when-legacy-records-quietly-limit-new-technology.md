---
hub: patterns
record_id: PAT-248
slug: when-legacy-records-quietly-limit-new-technology
title: When Legacy Records Quietly Limit New Technology
description: Years of combined fields, notes typed into phone numbers, reused codes and inactive accounts mean a modern platform cannot deliver the features it was bought for, and migrations keep slipping.
lead: Years of combined fields, notes typed into phone numbers, reused codes and inactive accounts mean a modern platform cannot deliver the features it was bought for, and migrations keep slipping.
category: Data Quality, Ownership & Governance
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Data Quality, Ownership & Governance
pattern_family: Data Quality, Ownership & Governance
observable_condition: A new system or feature cannot be fully used, or its migration keeps slipping, because existing records are unstructured, outdated or inconsistent.
primary_identification: Legacy records constraining new capability: years of records captured under looser rules were never cleaned, split or retired before new technology was adopted.
commercial_value_dimensions: Return on technology investment, speed, customer experience and risk
sources:
  - Anti-Corruption Layer Pattern - Azure Architecture Center | https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer
  - Section 14 Retention and restriction of records - POPIA | https://popia.co.za/section-14-retention-and-restriction-of-records/
  - Column data types in Microsoft Dataverse - Power Apps | https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields
related:
  - The Cost of Free-Text Data in Structured Processes | /patterns/the-cost-of-free-text-fields-in-structured-business-processes/
  - Why Staff Create Their Own Lists Because They Distrust the System | /patterns/why-staff-create-their-own-lists-because-they-distrust-the-system/
  - The Pattern Behind Conflicting Customer Records | /patterns/the-pattern-behind-conflicting-customer-records/
summary: Years of combined fields, notes typed into phone numbers, reused codes and inactive accounts mean a modern platform cannot deliver the features it was bought for, and migrations keep slipping.
layout: plain
---
## Observable condition

A building-supplies merchant in Polokwane with about a hundred staff and three yards chose a modern cloud system to replace the package it had used for fifteen years. The new platform promised online account statements for contractors, automatic delivery notifications by SMS, and credit checks built into the order screen.

The migration revealed what fifteen years had left behind. Customer addresses were stored in a single text field, sometimes with the contact person's name and a cellphone number added in brackets. Phone numbers included notes such as "call after 2". Several thousand accounts had not traded for years. Account codes had been reused when old customers closed. Product codes for discontinued lines were still active because old invoices referred to them.

The new system was ready. The SMS notifications could not run because phone numbers were not clean. Online statements could not be offered because email addresses were missing or shared. The go-live was delayed twice while staff cleaned records by hand.

## Realisation

The realisation is that new technology is limited by the records it inherits. Modern systems assume data is structured, current and consistent: one phone number in one field, one customer per code, one address split into parts. Legacy records were often created under different assumptions, by different people, for a system that tolerated almost anything.

The limitation is quiet. The new system works, but the features that justified buying it depend on data the business does not yet have in usable form.

**Realisation prompt:** list the three features you most want from your next system. For each, write down which existing fields it depends on, then inspect a random sample of fifty records.

## Identification

This is a pattern of legacy records constraining new capability. The visible symptom is a new system or feature that cannot be fully used, or a migration that keeps slipping. The common assumption is that the new technology is immature or the implementation partner is slow. The structural cause is years of records captured under looser rules, never cleaned or retired, which now cannot meet the structure the new capability requires.

It is related to [when poor data quality becomes an automation failure](/patterns/when-poor-data-quality-becomes-an-automation-failure/), which looks at automated workflows exposing everyday input problems. This pattern looks backwards: at the accumulated history of records and how it limits what any new system can do from day one.

## Diagnosis

- **Combined fields.** Addresses, names and contact details were stored together in single fields that new systems expect to be separate.
- **Notes in data fields.** Instructions and comments were added to phone, email or reference fields because there was nowhere else to put them.
- **Records never retired.** Inactive customers, suppliers and products remain, swelling every migration and confusing every search.
- **Reused codes.** Account or product codes were recycled, so history attached to one code may belong to two different entities.
- **Old rules baked in.** Workarounds for the old system's limits were treated as data rather than recorded as decisions.

## Commercial impact

The commercial value at stake is return on technology investment, speed, customer experience and risk.

Return on investment is delayed. Licences are paid from go-live, but the features that justified the purchase wait until the data can support them.

Speed suffers. Migrations slip, implementation costs rise, and staff spend weeks cleaning records under deadline pressure, often while running the business.

Customer experience lags behind promises. Notifications, self-service and personalised communication depend on accurate contact and account data.

Risk grows when old records are carried forward without question. [Section 14 of POPIA](https://popia.co.za/section-14-retention-and-restriction-of-records/) requires that records of personal information are not kept longer than necessary for the purpose, subject to legal and other exceptions, and that they are destroyed, deleted or de-identified once there is no longer authority to retain them. A migration that copies every old record across can move information that should already have been dealt with.

## Common misidentification

The usual misreading is that the new system is at fault. A different product would face the same records.

A second is to migrate everything as-is and plan to clean it later. In practice, poor data in a new system is harder to fix, because new processes and integrations immediately start relying on it.

A third is to treat cleanup as a one-off project. Without new capture rules, the same issues return within months.

## Possibility

The possibility is a migration, or any new technology adoption, that starts with a deliberate decision about which records to bring, in what shape, and under what rules. Inactive and unnecessary records are archived or disposed of according to retention requirements. Active records are split, cleaned and validated before they arrive.

Where the old system must keep running alongside the new one for a while, established architecture guidance helps. Microsoft's description of the [anti-corruption layer pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer) notes that legacy systems often have quality problems such as convoluted data schemas, and recommends a translation layer so that the new system is not forced to adopt the old system's data model. In the new platform, typed fields keep the improvement in place: Microsoft's documentation on [Dataverse column data types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields) sets out separate types for email, phone, URL, dates and lookups, so new records arrive in the expected structure.

## Intervention

Before any migration or major new feature, profile the existing data. Count inactive records, duplicates, combined fields and fields containing notes. This turns a vague worry into a work list with a size.

Decide what to retire. Agree a cut-off for inactive customers and products, check retention requirements, and archive or dispose of the rest rather than migrating it.

Clean what remains in the order the new features need it. If SMS notifications are the priority, phone numbers come first. Set up the new system with typed, validated fields so that cleaned data stays clean.

## Practical next actions

1. List the new capabilities you are buying and the existing fields each one depends on.
2. Profile those fields: count blanks, duplicates, combined values and notes stored as data.
3. Agree a cut-off for inactive records and a retention-checked plan to archive or dispose of them.
4. Split and clean the fields required by your first priority feature before migration.
5. Configure the new system with typed fields and validation so the clean-up holds.
6. Record decisions about old workarounds in a short document so they are not mistaken for data.

## Common questions

### Should we migrate all our history?

Rarely. Bring active records and the history you genuinely need for operations, legal or tax purposes. Archive the rest in a readable format, and dispose of personal information you no longer have authority to keep.

### Can the new system clean the data for us?

Some tools help with duplicates and formatting, but decisions about which record is correct, or what an old note means, need people who know the business. Plan time for that.

### When should data cleaning start?

Before the system is chosen, ideally. Profiling your data early shows how much work is involved and which features will be usable at go-live.

## Diagnostic questions

- How many of your customer and product records have not been used in the last three years?
- Do any fields contain more than one type of information, such as addresses with phone numbers?
- Have any account or product codes ever been reused?
- Which new features you want depend on fields that are often blank or inconsistent?
- Do you know which old records you are legally required to keep, and which you are not?

## Bottom line

New systems are built for structured, current data. Years of legacy records quietly cap what they can do. Profiling, retiring and cleaning records deliberately, before or alongside new technology, lets the business use the capabilities it paid for from the start.

## Article summary

If a new system or feature keeps being delayed or underused because of the state of your existing records, the limit is legacy data rather than the technology. Deciding what to retire, cleaning what matters first and enforcing structure in the new platform protects your investment and supports POPIA retention duties. Our page on [systems strategy and growth](/topics/systems-strategy-and-growth/) and our [systems implementation and integration](/services/systems-implementation-integration/) service explain how we approach migrations. If this sounds familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) about the records your next system will inherit.
