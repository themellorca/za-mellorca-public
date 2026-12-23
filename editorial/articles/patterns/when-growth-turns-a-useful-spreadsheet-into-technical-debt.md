---
hub: patterns
record_id: PAT-269
slug: when-growth-turns-a-useful-spreadsheet-into-technical-debt
title: When Growth Turns a Useful Spreadsheet Into Technical Debt
description: A workbook built for two stores is copied for each new branch and linked into a summary. Now it is slow, the copies differ, and every month a day goes on checking totals that should simply add up.
lead: A workbook built for two stores is copied for each new branch and linked into a summary. Now it is slow, the copies differ, and every month a day goes on checking totals that should simply add up.
category: Spreadsheet Dependency & Shadow Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Spreadsheet Dependency & Shadow Operations
pattern_family: Spreadsheet Dependency & Shadow Operations
observable_condition: A spreadsheet built for a small operation has been copied for each new branch and linked into summary workbooks, and keeping the copies consistent takes more effort each month.
primary_identification: Spreadsheet technical debt: a design built for one site or small volume has been scaled by copying and linking, so each increase in size multiplies copies, links and undocumented variations.
commercial_value_dimensions: Scalability, accuracy, operational risk and continuity
sources:
  - Excel performance - Tips for optimizing performance obstructions | https://learn.microsoft.com/en-us/office/vba/excel/concepts/excel-performance/excel-tips-for-optimizing-performance-obstructions
  - Excel specifications and limits - Microsoft Support | https://support.microsoft.com/en-us/office/excel-specifications-and-limits-1672b34d-7043-467e-8e27-269d656771c3
related:
  - Why Teams Keep Creating Trackers for Things the System Should Track | /patterns/why-teams-keep-creating-trackers-the-system-should-handle/
  - Why Automation Built on Fragile Spreadsheets Often Breaks | /patterns/why-automation-built-on-fragile-spreadsheets-often-breaks/
  - The Cost of Rebuilding the Same Spreadsheet Every Month | /patterns/the-cost-of-rebuilding-the-same-spreadsheet-every-month/
summary: A workbook built for two stores is copied for each new branch and linked into a summary. Now it is slow, the copies differ, and every month a day goes on checking totals that should simply add up.
layout: plain
---
## Observable condition

A pharmacy group in Mbombela started with two stores and a workbook that tracked supplier rebates and stock transfers between them. It was simple and it worked. Over five years the group grew to seven stores. Each new store got a copy of the original workbook, adjusted a little for its own suppliers. A summary workbook links to all seven to calculate group rebates each month.

Today the summary takes several minutes to open and update. Two store workbooks have extra columns the others lack, so the links skip them. A formula added for a new supplier deal in one store was never copied to the others. Every month the bookkeeper spends a day checking that the totals make sense, and every new store means another copy, another set of links and another set of differences to remember.

## Realisation

The realisation is that the workbook did not fail. It succeeded, and its success was copied and extended long past the scale it was designed for. Each extension was a sensible shortcut at the time: copy the file rather than redesign it, add a column rather than restructure, link workbooks rather than combine the data. Like borrowing, each shortcut bought speed then and created a repayment later.

That repayment is the recurring effort the business now spends checking, reconciling and patching. It is paid every month and grows with every new store, product or customer.

**Realisation prompt:** list the regular tasks that exist only to keep your spreadsheets consistent with each other. Estimate how much time they took two years ago and how much they take now.

## Identification

This is a pattern of spreadsheet technical debt. The visible symptom is a growing amount of checking, reconciling and slow recalculation around spreadsheets that once worked well. The common assumption is that the spreadsheets have become messy and need a tidy-up. The structural cause is that a design built for one site or a small volume has been scaled by copying and linking, so every increase in size multiplies the copies, links and differences that must be maintained.

It overlaps with [when growth exposes systems that were good enough](/patterns/what-growth-reveals-about-systems-that-were-good-enough/), which looks at systems in general. This pattern focuses on how a single useful spreadsheet accumulates debt through copying and linking, and how to tell when the repayments have become larger than the original benefit.

## Diagnosis

- **Scaling by copying.** Each new branch, product line or client gets its own copy, and the copies drift apart.
- **Linked workbooks.** Microsoft's guidance on [optimising Excel performance](https://learn.microsoft.com/en-us/office/vba/excel/concepts/excel-performance/excel-tips-for-optimizing-performance-obstructions) advises avoiding links between workbooks where possible, because recalculating one can mean recalculating all linked workbooks, and it recommends simple direct references so the values read from closed workbooks can be seen for debugging and auditing.
- **Formulas built for small ranges.** The same guidance warns that array formulas referring to whole columns are slow, that functions such as OFFSET and INDIRECT are volatile and recalculate every time, and recommends structured table references to allow for extra data.
- **Structure that cannot stretch.** Months as columns, sites as tabs and products as separate files all mean that growth adds more objects rather than more rows.
- **Undocumented variations.** Local changes made for good reasons are never recorded, so consolidation depends on someone remembering them.

## Commercial impact

The commercial value at stake is scalability, accuracy, operational risk and continuity.

Scalability is the clearest cost. Every new store adds a copy and a set of links, so the effort to keep the numbers right grows faster than the business. Growth that should spread overheads ends up adding them.

Accuracy suffers because inconsistent copies produce inconsistent totals. Rebates or costs may be under- or over-stated without anyone being sure.

Operational risk rises as files become slower and more fragile. Limits exist, too: Microsoft's list of [Excel specifications and limits](https://support.microsoft.com/en-us/office/excel-specifications-and-limits-1672b34d-7043-467e-8e27-269d656771c3) sets out boundaries such as rows per worksheet, fifteen-digit number precision and, for 32-bit Excel, memory constraints on Data Model workbooks. Few small businesses hit those limits, but the slowdown and fragility usually arrive long before.

Continuity depends on the few people who know where the variations are.

## Common misidentification

The first misreading is that a weekend spent tidying the spreadsheets will fix things. A tidy-up helps briefly, but if the design still scales by copying, the debt returns with the next store.

The second is to assume the only answer is a full ERP project. Sometimes it is, but often the first step is consolidating data into one structured table rather than buying new software.

The third is to blame the original author. The design was right for its time. The issue is that nobody revisited it as the business changed.

## Possibility

The possibility is a design that grows by adding rows, not files. One table holds all stores, with a store column. Rules that apply everywhere are calculated once. Local variations are recorded as data, such as a supplier terms table, rather than as edited formulas. Reports are generated from the single table rather than linked across workbooks.

From there, the business can make a clear decision about when the volume, number of users or need for control justifies moving the data into a database or business system, with the debt already partly repaid.

## Intervention

Start by mapping the debt. List the copies, links and local variations, and the recurring tasks that exist only to keep them in line. That map shows where the repayments are largest.

Agree a single structure for the data that all sites share, and record local differences as data. Consolidate one process at a time, starting with the one that costs the most monthly effort.

Replace links between workbooks with one table or with a refreshable query that combines the sources. Replace volatile and whole-column formulas in the files that slow down most.

Set a review point: when the next store or product line is added, check whether the design still scales before copying anything.

## Practical next actions

1. List every copy of your key workbooks and the links between them.
2. Record the recurring tasks needed to keep them consistent, and how long each takes.
3. Design one shared table structure with a column for site, branch or client.
4. Move local variations into a reference table instead of edited formulas.
5. Consolidate the most time-consuming process first and retire its copies.
6. Agree that no new copy is created for growth without a design review.

## Common questions

### How do we know when spreadsheet debt is too high?

A practical sign is when the effort to keep spreadsheets consistent grows with every new site, product or customer. If growth adds checking work rather than spreading it, the debt is too high.

### Can we fix this without leaving Excel?

Often, yes, at least as a first step. Consolidating copies into one table and replacing links with a refreshable query can remove much of the recurring effort.

### Should every spreadsheet be redesigned?

No. Focus on those that are copied, linked or used across sites, and on those whose upkeep takes the most time each month.

## Diagnostic questions

- How many copies of the same workbook exist across your branches or clients?
- How many workbooks link to other workbooks to produce a total?
- What checking work exists only because the copies might differ?
- How long does your most important workbook take to open and recalculate now compared with a year ago?
- What will you have to copy when you add your next branch or product line?

## Bottom line

A useful spreadsheet becomes technical debt when it is scaled by copying and linking instead of redesign. The repayments arrive as monthly checking, slow files and inconsistent figures, and they grow with the business. Redesigning so that growth adds rows rather than files repays much of that debt and prepares the ground for any later system decision.

## Article summary

If every new branch or product line means another copy of a workbook and more time reconciling them, the business is paying interest on spreadsheet debt. A single shared structure reduces that cost and makes growth easier to absorb. Our pages on [systems strategy and growth](/topics/systems-strategy-and-growth/) and our [digital systems architecture roadmap](/services/digital-systems-architecture-roadmap/) service explain how we plan this. If it sounds familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) about where your spreadsheets are holding back growth.
