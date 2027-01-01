---
hub: insights
record_id: INS-440
slug: how-to-calculate-the-cost-of-poor-data
title: How to Calculate the Cost of Poor Data
description: Poor data costs money through correction, failed processes, bad decisions and compliance risk. How to measure quality on the fields that matter, trace each defect to its consequence and put a credible figure on it.
lead: Poor data costs money through correction, failed processes, bad decisions and compliance risk. How to measure quality on the fields that matter, trace each defect to its consequence and put a credible figure on it.
category: Data Quality
published_date: 2027-01-01
updated_date: 2027-01-01
eyebrow: Data Quality
sources:
  - The Government Data Quality Framework | https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework
  - Section 16 Quality of information - POPIA | https://popia.co.za/section-16-quality-of-information/
related:
  - How bad CRM data gets created | /insights/how-bad-crm-data-gets-created/
  - What a Practical Data Dictionary Looks Like | /insights/what-a-practical-data-dictionary-looks-like/
  - Why More Fields Usually Do Not Fix Data Quality | /insights/why-more-fields-usually-do-not-fix-data-quality/
summary: Poor data costs money through correction, failed processes, bad decisions and compliance risk. How to measure quality on the fields that matter, trace each defect to its consequence and put a credible figure on it.
layout: plain
---
Everyone agrees that poor data is bad for business. Few businesses can say what it costs them. Without a number, data quality work competes poorly with other priorities: it sounds like housekeeping, while a new feature or a sales campaign sounds like growth. Yet the cost of poor data is real and often large. It shows up in time spent correcting records, deliveries sent to the wrong place, invoices that go unpaid, reports nobody trusts and automations that cannot run.

This article sets out a practical way to calculate the cost of poor data for your business, focused on the data that matters and on consequences you can actually count.

## Start with the data that drives work

Not all data matters equally. A missing middle name rarely costs anything. A missing delivery contact, an incorrect VAT number or a duplicate customer record can cost a great deal. Begin by listing the fields that drive important work: customer contact and billing details, delivery addresses, product codes and prices, payment terms, tax numbers, employee banking details. Those are the fields worth measuring.

## Measure quality on those fields

The UK Government's [Data Quality Framework](https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework) describes six dimensions of quality that make useful checks:

- **Completeness:** are required values filled in?
- **Uniqueness:** does each customer, product or supplier appear only once?
- **Consistency:** do values agree across systems?
- **Timeliness:** is the data current enough for its use?
- **Validity:** are values in the expected format and range?
- **Accuracy:** does the data reflect reality?

For each important field, run simple checks. What percentage of active customer records lack a billing email? How many duplicate customer records exist? How many products have different prices in the CRM and the accounting system? Most of these can be answered with an export and a spreadsheet. Accuracy is harder to check at scale; sample a few dozen records and verify them against source documents or the customer.

## Trace each defect to its consequence

A quality score on its own is not a cost. The cost comes from what happens because of the defect. For each type of defect, ask what it causes downstream:

- A missing billing email means invoices are not delivered, payment is delayed and someone has to chase.
- A duplicate customer record means split histories, incorrect credit decisions and duplicated marketing.
- An inconsistent price means quote disputes, credit notes and margin leakage.
- An invalid tax number means rejected invoices and correction work.
- An outdated delivery address means failed deliveries and redelivery costs.

Our article on [tracing bad data back to the workflow that created it](/insights/how-to-trace-bad-data-back-to-the-workflow-that-created-it/) covers the reverse direction: finding where the defect starts.

## Count and cost the consequences

For a representative period, count how often each consequence occurs. Many are visible in systems: bounced emails, credit notes, returned deliveries, merged records, rejected submissions. Then estimate the cost of each occurrence:

- **Correction time:** minutes spent per occurrence across everyone involved, at loaded hourly rates.
- **Direct costs:** redelivery fees, credit notes issued, discounts given, payment fees.
- **Cash delay:** extra days to payment multiplied by invoice value and your cost of finance.
- **Lost revenue:** where evidence supports it, such as customers who stopped ordering after repeated errors.

Add these up per defect type and annualise.

## Include the costs that block improvement

Poor data also stops the business doing things it wants to do. Automations cannot be built because the data is too inconsistent. Reports cannot be trusted, so managers maintain their own spreadsheets. AI tools produce poor answers because the records they draw on are incomplete. The Data Quality Framework notes that poor quality data weakens evidence, undermines trust and impedes effective decision-making. These costs are harder to put in rand, but they should be listed, because they are often the reason a data quality investment is worth making.

## Do not forget compliance

In South Africa, data quality is partly a legal matter. [Section 16 of POPIA](https://popia.co.za/section-16-quality-of-information/) requires a responsible party to take reasonably practicable steps to ensure personal information is complete, accurate, not misleading and updated where necessary, having regard to the purpose for which it was collected. Persistent errors in customer or employee records are therefore a compliance exposure as well as an operational cost. Note any such exposure in your assessment without attempting to put an invented figure on it.

## A worked illustration

Consider a hypothetical Durban industrial supplies business with about 2,000 active customers. Checks showed that 14 percent lacked a billing email, around 120 were duplicates, and 6 percent of products had different prices in its CRM and accounting system. Over a month, it traced 46 undelivered invoices, 19 credit notes for price disputes and 11 failed deliveries to these defects. Using its own staff costs, credit note values, courier fees and the average extra days to payment, it arrived at a monthly figure that comfortably justified a short clean-up and new validation rules at capture.

## From cost to prevention

The point of the calculation is to direct effort. Rank defect types by cost and fix the most expensive first, preferably at the point of capture rather than through repeated clean-ups. Our guide on [cleaning data without creating a never-ending clean-up project](/insights/how-to-clean-data-without-creating-a-never-ending-cleanup-project/) covers how to do that sustainably.

Quantifying data problems is a standard part of a [digital systems audit](/services/digital-systems-audit/). For more, see our [data, reporting and visibility](/topics/data-reporting-and-visibility/) topic.

## Practical next actions

1. List the fields that drive important work, such as billing, delivery, pricing and tax details.
2. Run completeness, uniqueness, consistency and validity checks on those fields, and sample records for accuracy.
3. For each defect type, identify the downstream consequences it causes.
4. Count those consequences over a month and cost them in correction time, direct costs and cash delay.
5. List blocked improvements and compliance exposure separately without inventing figures.
6. Rank defect types by cost and fix the most expensive at the point of capture.

## Common questions

### How do we measure data quality without special tools?

Export the relevant records and use a spreadsheet to check for blanks, duplicates, invalid formats and mismatches between systems. Sample a few dozen records to check accuracy.

### Which data should we measure first?

Fields that drive money and customer commitments, such as billing contacts, delivery addresses, prices and tax numbers.

### Is poor data a legal issue in South Africa?

It can be. POPIA requires reasonable steps to keep personal information complete, accurate and up to date for its purpose.
