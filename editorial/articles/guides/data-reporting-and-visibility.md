---
hub: guides
record_id: GUIDE-0001
slug: data-reporting-and-visibility
title: Business Data and Reporting: The Complete Guide for Growing Businesses
description: Why reports disagree, where bad data comes from, and how a growing South African business gets numbers it can trust, step by step.
lead: Most reporting problems are data problems that started long before the report. This guide explains what good business data looks like, where it goes wrong, and the order in which to fix it so managers can trust the numbers.
category: Pillar guide
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Pillar guide
sources:
  - The Government Data Quality Framework - GOV.UK | https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework
  - Model relationships in Power BI Desktop - Power BI | https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand
  - What Is Power Query? - Power Query | https://learn.microsoft.com/en-us/power-query/power-query-what-is-power-query
  - What is Microsoft Dataverse? - Power Apps | https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro
  - Apply data validation to cells - Microsoft Support | https://support.microsoft.com/en-us/office/apply-data-validation-to-cells-29fecbcc-d1b9-42c1-9d76-eff3ce5f7249
  - Protection of Personal Information Act 4 of 2013 - South African Government | https://www.gov.za/documents/protection-personal-information-act
  - Section 16 Quality of information - POPIA | https://popia.co.za/section-16-quality-of-information/
related:
  - Why Your Reports Cannot Agree on the Same Number | /insights/why-your-reports-cannot-agree-on-the-same-number/
  - What a System of Record Is and Why It Matters | /insights/what-a-system-of-record-is-and-why-it-matters/
  - How to Stop Building Reports by Hand Every Week | /insights/how-to-stop-building-reports-by-hand-every-week/
summary: Most reporting problems are data problems that started long before the report. This guide explains what good business data looks like, where it goes wrong, and the order in which to fix it so managers can trust the numbers.
layout: plain
---
Every growing business reaches a point where the numbers stop being trusted. The monthly pack arrives late. Sales and finance bring different totals to the same meeting. Someone spends two days a month stitching spreadsheets together, and the directors still ask for "the real figure". This guide brings together everything Mellorca has published on data, reporting and management visibility, in the order a business should work through it.

The short answer is this: reports are the last step of a long chain, and most of what goes wrong with them happens earlier, when data is captured, stored and moved between systems. Fixing the report alone treats the symptom. Fixing the chain gives managers numbers they can act on without a second opinion.

## What good business data looks like

"Good data" is not a vague ideal. The UK government's [Data Quality Framework](https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework), drawing on the DAMA UK working group, describes six dimensions that any business can use:

- **Completeness:** the records that should exist do exist, and their essential values are filled in.
- **Uniqueness:** each customer, product or supplier appears once, not three times under slightly different names.
- **Consistency:** values do not contradict each other, within one system or across two.
- **Timeliness:** the data reflects the period it represents, and the delay between capture and use suits the decision it supports.
- **Validity:** values are in the expected range and format, such as a date stored as a date rather than as text.
- **Accuracy:** the data matches reality.

The same framework makes a point that matters for every business: data only needs to be good enough for the purpose it serves. A sales forecast and a payroll file need different levels of care. Our article on [what makes data good enough to operate with](/insights/what-makes-data-good-enough-to-operate-with/) turns that into a practical test.

## Why reports disagree

When two reports show different numbers for the same thing, there are usually only a few causes, and each has a different fix.

**Different definitions.** "Revenue" may mean invoiced, paid or booked. "Customer" may mean anyone who ever bought, or only active accounts. If each department answers differently, their totals cannot match. Our Impact analysis of [running a business without agreed definitions](/impact/no-agreed-definition-revenue-customers-leads-completed-work-inconsistent-metrics-cost/) shows what this costs in meetings and decisions.

**Different sources.** One report reads the accounting system, another the CRM, a third a spreadsheet exported last Tuesday. They were never going to agree. See [why your reports cannot agree on the same number](/insights/why-your-reports-cannot-agree-on-the-same-number/).

**Different timing.** A report built from a nightly sync shows yesterday; a live dashboard shows now. Both are correct and both look wrong to someone. Our analysis of [delayed system syncs](/impact/data-transferred-between-systems-on-delay-stale-information-decision-cost/) covers when that delay matters.

**Errors in the data itself.** Duplicates, missing values and typing mistakes flow straight into the totals. Most of these entered at capture, which is the next section.

## Where bad data comes from

Most data errors are created at the moment someone types a record, and nothing downstream knows they are wrong. The Pattern [why reporting problems often begin with data capture](/patterns/why-reporting-problems-often-begin-with-data-capture/) walks through a typical case. The usual causes are:

- **Free text where a choice is needed.** Customer and product names typed by hand produce many spellings of the same thing. See [how duplicate customer records are created](/insights/how-duplicate-customer-records-are-created/).
- **No validation at entry.** If a system accepts any date format, an empty required field or a negative quantity, it will receive them. Even a spreadsheet can restrict entries: Microsoft's guidance on [data validation in Excel](https://support.microsoft.com/en-us/office/apply-data-validation-to-cells-29fecbcc-d1b9-42c1-9d76-eff3ce5f7249) shows how to limit a cell to whole numbers, dates or a drop-down list.
- **The same fact captured in several places.** A sale recorded in the till, a spreadsheet and an email will drift apart. Our guide to [eliminating repeated data entry](/insights/how-to-eliminate-repeated-data-entry-one-source-of-truth-per-fact/) explains how to keep one source per fact.
- **No feedback to the people capturing data.** Errors surface weeks later in a report the person who made them never sees.

Adding more required fields is a common reaction, and it rarely helps. People fill them with whatever gets past the check. Our articles on [why required fields do not automatically create good data](/insights/why-required-fields-do-not-automatically-create-good-data/) and [why more fields usually do not fix data quality](/insights/why-more-fields-usually-do-not-fix-data-quality/) explain what works instead.

The government framework makes the same point from the other side: it asks organisations to solve data quality issues at source through root cause analysis, rather than applying temporary fixes again and again.

## Where data should live

Every important fact needs one home: one system that is the authority for it, which other systems read from rather than copy. That home is called the system of record. Our article on [what a system of record is and why it matters](/insights/what-a-system-of-record-is-and-why-it-matters/) explains the idea, and [how to choose where business data should live](/insights/how-to-choose-where-business-data-should-live/) helps decide it for customers, products, orders, stock and staff.

Trouble starts when two systems both act as the authority for the same data. Each accepts edits, and the two drift apart. See [what happens when two systems both think they own the same data](/insights/what-happens-when-two-systems-both-think-they-own-the-same-data/).

Spreadsheets deserve a special mention. They are excellent for analysis and quick models, and poor as a long-term database shared by a team. Our articles on [when a spreadsheet should become a database](/insights/when-a-spreadsheet-should-become-a-database/) and on the cost of [one spreadsheet doing three jobs](/impact/spreadsheet-as-form-database-workflow-errors-maintenance-cost/) set out the warning signs. Business application platforms can enforce rules a spreadsheet cannot: Microsoft describes [Dataverse](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro), for example, as including business rules, calculated columns and workflows that help ensure data quality, with role-based access to control who can change data. The same principles apply to whatever accounting, CRM or operations system you already run.

## Data quality is also a legal duty

For records about people, such as customers, employees and the contacts at the businesses you deal with, data quality is not only a reporting concern. South Africa's [Protection of Personal Information Act](https://www.gov.za/documents/protection-personal-information-act) sets conditions for processing personal information, and [section 16 on the quality of information](https://popia.co.za/section-16-quality-of-information/) requires the responsible party to take reasonably practicable steps to ensure personal information is complete, accurate, not misleading and updated where necessary, having regard to the purpose for which it was collected.

In practice that links the legal duty to the same fixes that improve reporting. Duplicate customer records, out-of-date contact details and records nobody can trace back to a source are a compliance weakness as well as a reporting one. Naming a system of record for customer and employee data, validating it at capture and giving people a way to correct it serves both purposes at once. This guide is not legal advice; for a specific question, speak to a qualified adviser.

## Why tools alone do not fix it

Reporting tools are powerful, and they are often bought in the hope that they will solve the problem. They help, but only at the end of the chain.

[Power Query](https://learn.microsoft.com/en-us/power-query/power-query-what-is-power-query) is a data preparation engine that can connect to many sources and clean and reshape data before it is loaded into a report. That is a real improvement on cleaning by hand. But a transformation that repairs the same fault every month is a permanent cost, and it hides the cause from the people who could remove it. Our article on [how to automate reporting without hiding errors](/insights/how-to-automate-reporting-without-hiding-errors/) shows how to keep the warnings visible.

Data models have limits too. Microsoft's documentation on [model relationships in Power BI](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand) notes that relationships do not enforce data integrity. A well-built model still reports whatever it was given, including duplicates and records that do not match.

A dashboard is only as useful as the decisions it supports. Our article on [how to decide what should be on an operations dashboard](/insights/how-to-decide-what-should-be-on-an-operations-dashboard/) and the Impact analysis of [dashboards nobody acts on](/impact/dashboards-full-of-numbers-nobody-acts-on-reporting-without-accountability-cost/) cover how to keep reporting tied to action.

## What it costs to leave it

Poor data and slow reporting cost a business in three ways.

**Labour.** Skilled people spend days each period cleaning and assembling data instead of analysing it. Our Impact pages on [stitching spreadsheets together for management reports](/impact/manually-combining-spreadsheets-before-management-sees-performance-labour-delay-cost/) and on [the payroll cost of manual progress reporting](/impact/weekly-manual-progress-reporting-status-administration-payroll-cost/) show how to put a number on it for your own business.

**Late decisions.** When performance is only visible after month-end, problems are found weeks after they started. See [the cost of seeing performance only after the month closes](/impact/reporting-performance-only-after-month-end-late-problem-discovery-cost/) and [waiting weeks for management reports](/impact/waiting-weeks-for-management-reports-late-visibility-cost/).

**Hesitation and argument.** When directors know the numbers need adjusting, they delay decisions or argue about whose figure is right. Our analysis of [four departments bringing four numbers](/impact/departments-reporting-different-numbers-same-metric-meeting-decision-cost/) describes that meeting.

The cost grows with the business. Our article on [why data quality gets worse as a business grows](/insights/why-business-data-quality-declines-with-growth/) explains why a problem that was tolerable at one branch becomes expensive at ten.

## A worked example

The following is an illustrative example, not a client case. A Gauteng wholesaler of cleaning products runs three branches, an accounting package, a separate stock system and a CRM the sales team uses for quotes. Every month the directors receive a gross margin figure, and every month finance and sales argue about it.

Tracing one disputed month back through the chain shows four separate faults. Sales reports margin from quote values in the CRM, while finance reports it from invoices in the accounting package, so discounts agreed after the quote never reach the sales figure. Two of the branches record returned stock in the stock system on the day it arrives, the third at month-end, so cost of sales moves between months. Twelve customers exist twice in the accounting package because new accounts are typed by hand at each branch, which splits their purchases and hides the biggest accounts. And the analyst who builds the pack corrects product codes with a lookup table that only she understands.

None of these faults is in the report. Each was created upstream, and each has a plain fix: margin is defined once, as invoiced revenue less cost of sales, with the accounting package as its source; returns are captured on arrival at all three branches; new customers are chosen from one list, with a duplicate check before a new account is created; and the product codes are corrected at the source and the lookup table retired.

Once those four changes are made, the monthly pack can be assembled automatically and the argument has nothing left to argue about. The directors' meeting moves from "whose number is right" to "what do we do about the number", which is the point of reporting in the first place.

The same tracing exercise works in any business. It rarely takes more than a few days, and it turns a vague complaint about bad reports into a short list of specific, fixable faults.

## What managers should see, and how often

Good reporting is not more reporting. Our article on [what operational visibility actually means](/insights/what-operational-visibility-actually-means/) makes the case that managers need to see the state of the work that matters, early enough to act, not every number the systems can produce.

A useful test for each measure on a management report is whether it changes a decision. If nobody would act differently when it moves, it belongs in an analysis file, not on the front page. A short set of measures works better when each one has:

- **a definition** in the data dictionary, so it means the same thing in every meeting;
- **an owner,** the person who explains it and acts when it moves;
- **a rhythm** that suits it: cash and orders daily or weekly, margins and customer measures monthly;
- **a source,** the system of record it is read from, never a private copy.

When managers cannot read the numbers without someone explaining them, the report has failed even if the figures are right. Our Impact analysis of [reports that need a translator](/impact/managers-depend-on-employees-to-explain-numbers-reporting-without-usable-insight-cost/) covers that cost, and [why management has poor visibility into the business](/insights/why-management-has-poor-visibility-into-the-business/) traces the usual causes.

## How to fix it, in order

The order matters. Each step makes the next one easier, and skipping ahead usually means repeating work.

1. **Trace one disputed number.** Take the figure people argued about most in the last management meeting and follow it back to the screen where it was first typed. This single exercise usually reveals the main faults.
2. **Agree definitions.** Write a one-page data dictionary for the ten or so measures that matter most: what each means, which system is the source, and who owns it. Our article on [what a practical data dictionary looks like](/insights/what-a-practical-data-dictionary-looks-like/) gives a template.
3. **Name a system of record for each key fact.** Customers, products, orders, stock and staff each get one home. Other systems read from it.
4. **Fix capture.** Replace free text with lists, set formats and sensible required fields, and stop the same fact being typed twice. Our guide on [what data should be required at the point of capture](/insights/what-data-should-be-required-at-the-point-of-capture-and-what-can-wait/) helps decide what is essential.
5. **Clean what exists, once.** Remove duplicates and fill gaps in a bounded project with a clear end. See [how to clean data without creating a never-ending clean-up project](/insights/how-to-clean-data-without-creating-a-never-ending-cleanup-project/).
6. **Connect the sources and automate the report.** With definitions agreed and capture fixed, a report can refresh itself. Our article on [how to stop building reports by hand every week](/insights/how-to-stop-building-reports-by-hand-every-week/) covers the build.
7. **Add leading indicators.** Once the basics are trusted, add measures that warn before results arrive. See [how to design leading indicators](/insights/how-to-design-leading-indicators-instead-of-only-lagging-reports/).
8. **Close the loop.** Show the people who capture data the errors they cause, quickly and without blame, so the fixes stay fixed.

## Common mistakes

**Buying the tool first.** A new dashboard on top of disputed data produces disputed dashboards. Agree definitions and sources first, then choose the tool.

**Replacing the system to fix reporting.** A new CRM or ERP inherits the same capture habits and definitions unless those change too. Our Pattern on [why the same problems return after you replace the system](/patterns/why-the-same-problems-return-after-you-replace-the-system/) and the article [why your CRM is not the problem you think it is](/insights/why-your-crm-is-not-the-problem-you-think-it-is/) explain why.

**The never-ending clean-up.** Cleaning historical data without fixing capture means cleaning again next quarter. Fix capture first, then clean once.

**Tolerating private spreadsheets.** When the official report does not answer a manager's question, someone builds a private spreadsheet, and soon there are two truths. Our Impact analysis of [private analysis spreadsheets](/impact/employees-private-spreadsheets-official-reports-unanswered-questions-duplicated-reporting-cost/) shows how to treat them as a signal of a missing report rather than a discipline problem.

**Settling arguments by authority.** When teams disagree about the numbers, the most senior person's figure often wins. It is better to trace both figures to their source. See [what to do when teams disagree about the numbers](/insights/what-to-do-when-teams-disagree-about-the-numbers/).

## Data, reporting and AI

AI assistants and automations work from the data they are given. They summarise, forecast and act on duplicates, gaps and wrong definitions with the same confidence as on good data, and they can repeat an error far faster than a person. That makes the steps in this guide more important, not less, before AI is pointed at business data. Our articles on [why AI makes data quality more important, not less](/insights/why-ai-makes-data-quality-more-important-not-less/) and [why bad data becomes more dangerous when AI can take actions](/insights/why-bad-data-becomes-more-dangerous-when-ai-can-take-actions/) go further.

## Signs you need outside help

Most of these steps can be done in-house. It is worth getting help when the same argument about numbers has run for more than a few months, when nobody can say which system is the authority for customers or stock, when a planned system replacement is expected to fix reporting by itself, or when the person who understands the spreadsheets is about to leave.

A [Digital Systems Audit](/services/digital-systems-audit/) traces where your numbers go wrong and ends with a ranked plan, whether or not Mellorca does the rest. Our article on [what a digital systems audit should actually tell you](/insights/what-a-digital-systems-audit-should-actually-tell-you/) explains what to expect from one, from any provider.

For every article on this subject, see the [data, reporting and visibility](/topics/data-reporting-and-visibility/) topic page.

## Practical next actions

1. List the five figures your management team relies on most, and write down which system each one comes from.
2. For the most disputed of the five, trace one recent value back to the person and screen where it was first captured.
3. Draft a one-page data dictionary for those five figures and agree it with finance, sales and operations.
4. Name the system of record for customers, products and orders, and stop edits to the same data anywhere else.
5. Count the manual corrections made before your last report went out; each one is a capture rule waiting to be written.

## Common questions

### Why do our reports show different numbers for the same thing?

Usually because each report uses a different definition, a different source system or a different point in time. Agreeing one definition and one source for each key figure removes most of the disagreement.

### Will a new reporting tool fix our data problems?

Not on its own. Tools such as Power Query can clean data on the way into a report, but a rule that repairs the same fault every month hides the cause. The lasting fix is at capture and in agreeing where each fact lives.

### Where should a small business start?

Trace the most disputed number from your last management meeting back to where it was typed, then write a one-page data dictionary for your five most important figures. Those two steps show what to fix first.
