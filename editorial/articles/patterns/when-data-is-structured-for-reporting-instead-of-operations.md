---
hub: patterns
record_id: PAT-271
slug: when-data-is-structured-for-reporting-instead-of-operations
title: When Data Is Structured for Reporting Instead of Operations
description: The fleet workbook is a colour-coded grid that looks perfect in the monthly pack. Dispatchers still scroll and read colours to find a free truck, and analysts retype it to answer anything new.
lead: The fleet workbook is a colour-coded grid that looks perfect in the monthly pack. Dispatchers still scroll and read colours to find a free truck, and analysts retype it to answer anything new.
category: Spreadsheet Dependency & Shadow Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Spreadsheet Dependency & Shadow Operations
pattern_family: Spreadsheet Dependency & Shadow Operations
observable_condition: Operational data is kept in a colour-coded grid shaped like the monthly report, so staff scroll, read colours or retype data to answer everyday questions.
primary_identification: Report-shaped data: data is stored in the layout of its final report, with time as columns, meaning in formatting and totals mixed with records, so it cannot be filtered, counted or connected without being rebuilt.
commercial_value_dimensions: Speed of daily decisions, analyst capacity, accuracy and scalability
sources:
  - Tidy Data - Journal of Statistical Software | https://www.jstatsoft.org/article/view/v059i10
  - Unpivot columns - Power Query | https://learn.microsoft.com/en-us/power-query/unpivot-column
related:
  - The Cost of Rebuilding the Same Spreadsheet Every Month | /patterns/the-cost-of-rebuilding-the-same-spreadsheet-every-month/
  - When Spreadsheet Access Becomes a Governance Problem | /patterns/when-spreadsheet-access-becomes-a-governance-problem/
  - When One Employee Understands the Workbook Nobody Else Can Touch | /patterns/when-one-employee-understands-the-workbook-nobody-else-can-touch/
summary: The fleet workbook is a colour-coded grid that looks perfect in the monthly pack. Dispatchers still scroll and read colours to find a free truck, and analysts retype it to answer anything new.
layout: plain
---
## Observable condition

A logistics company in Midrand runs about forty trucks and employs ninety people. Its fleet workbook looks impressive. Each truck is a row. Each week of the year is a column, grouped under merged month headings. Cells hold the client name or "M" for maintenance, coloured by depot. Subtotal rows show utilisation per depot, and the bottom of the sheet feeds a chart for the monthly management pack.

The dispatchers find it almost useless for their daily work. To see which trucks are free next Thursday they scroll sideways and read colours. To list every job for one client they search cell by cell. When the finance team wants revenue per truck, an analyst retypes the grid into a list. Every new week adds a column, and every formula that sums a range has to be extended by hand.

## Realisation

The realisation is that the workbook was designed to be looked at, not worked with. Its layout is the shape of the report the owner wanted to see: a grid, colour-coded and summarised. That shape is excellent for a glance at the end of a month. It is poor for the questions operations ask every day, which are about filtering, sorting, counting and updating individual records.

Because the report shape was used as the place where data is kept, every operational question now needs manual work to answer.

**Realisation prompt:** take your most used operational workbook and try to answer three everyday questions with a filter alone. If you need to scroll, read colours or retype data, the structure is serving the report, not the work.

## Identification

This is a pattern of report-shaped data. The visible symptom is data that looks tidy on screen but needs retyping, scrolling or colour-reading to answer simple questions. The common assumption is that staff need better Excel skills. The structural cause is that the data is stored in the layout of its final report, with time periods as columns, meaning held in colours, merged headings and subtotals mixed into the data, so it cannot be filtered, counted or connected to other systems without being rebuilt.

It differs from [when your dashboard is really a manually updated spreadsheet](/patterns/when-your-dashboard-is-really-a-manually-updated-spreadsheet/), which concerns how a dashboard is fed. This pattern is about the shape of the underlying data, which makes both operations and reporting harder.

## Diagnosis

- **Time as columns.** Each week or month is a new column, so the sheet grows sideways and formulas must be extended every period.
- **Meaning in formatting.** Colours, bold text and merged cells carry information that filters and formulas cannot read.
- **Totals mixed with records.** Subtotal rows sit among data rows, so sorting or filtering breaks them and counts include them by mistake.
- **Several facts in one cell.** A cell holding "Client A / late" stores two things, neither of which can be filtered cleanly.
- **No record per event.** There is no single row for each job, truck-day or transaction, so nothing can be linked to invoices or other systems.

## Commercial impact

The commercial value at stake is accuracy, speed, capacity and the ability to scale.

Speed suffers every day. Dispatchers take longer to find available capacity, and decisions about which truck to send wait on someone reading a grid.

Capacity is spent rebuilding data. Analysts retype or reshape the same information for each new question, and that work recurs every month.

Accuracy suffers when totals are accidentally summed twice, colours are misread or a formula range is not extended to the new column.

Scalability is limited because more trucks or clients mean a larger grid that is slower to read and harder to maintain, and the data cannot easily move into a fleet or ERP system later.

## Common misidentification

The first misreading is that the report is the problem and should be redesigned. The report may be fine. It is the storage that needs to change.

The second is to buy a dashboard tool. A dashboard built on report-shaped data inherits all of its problems, and someone still has to reshape the data first.

The third is to ask staff to stop using colours. Colours are a symptom: people use them because the structure gives them nowhere else to record a status.

## Possibility

The possibility is to keep data in an operational shape and produce the report from it. A long, simple list holds one row per event, such as one row per truck per day or per job, with columns for date, truck, client, depot and status. Operations filter and update that list directly. The management grid becomes a pivot or report generated from the list, so it can still look exactly as the owner likes.

This idea has a well-known formulation. Hadley Wickham's paper [Tidy Data](https://www.jstatsoft.org/article/view/v059i10), published in the Journal of Statistical Software, describes a structure in which each variable is a column, each observation is a row and each type of observational unit is a table, and argues that this consistent structure makes data easier to manipulate, model and visualise. Existing grids can be converted without retyping: Microsoft's documentation on [unpivoting columns in Power Query](https://learn.microsoft.com/en-us/power-query/unpivot-column) shows how a table with dates as columns is turned into attribute and value rows, and how a refresh picks up newly added date columns.

## Intervention

Choose one operational workbook that is causing daily friction. Define the event it records and design a list with one row per event and one column per fact. Replace colour codes with a status column that has a fixed set of values.

Convert the historic grid using an unpivot step rather than retyping. Check the totals against the old report.

Rebuild the management view as a pivot or report from the list, so the owner keeps the view they rely on. Train dispatchers or operators to filter and update the list directly.

Once the list has been stable for a few months, it is ready to move into a fleet, job or ERP system if the business needs one, because its structure already matches how systems store records.

## Practical next actions

1. Identify the operational workbooks whose layout matches a report rather than the work.
2. Define the single event each one records, such as a job or a truck-day.
3. Design a list with one row per event and status values instead of colours.
4. Convert historic data with an unpivot step and reconcile totals.
5. Rebuild the management view as a pivot or report from the list.
6. Retire the old grid once operations work from the list.

## Common questions

### Will managers lose the report view they like?

No. The same grid can be produced from the list as a pivot or report, often with less effort than before because it updates on refresh.

### Is a long list harder for staff to read?

It is less visual, but much easier to filter and sort. Most staff find that a filtered list answers their question faster than scanning a grid.

### Do we need special software to restructure the data?

Usually not. Excel tables and Power Query, which is built into current versions of Excel, are enough to convert and maintain the list.

## Diagnostic questions

- Does your key workbook gain a new column every week or month?
- Is any information held only in colours or merged cells?
- Are subtotal rows mixed in with data rows?
- Can operations answer their daily questions with a filter, or do they scroll and read?
- How often is the same data retyped to answer a new question?

## Bottom line

Data kept in the shape of its final report looks orderly but resists everyday use. Storing one row per event and generating the report from it serves both operations and management, removes recurring retyping and prepares the data for any future system.

## Article summary

If your teams scroll, read colours or retype data to answer simple questions, your workbook is shaped for reporting rather than operations. Restructuring it as a simple list keeps the report and makes the work faster and more accurate. Our pages on [data, reporting and visibility](/topics/data-reporting-and-visibility/) and our [digital operations improvement](/services/digital-operations-improvement/) service explain how we approach this. If it sounds familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) about how your operational data is structured.
