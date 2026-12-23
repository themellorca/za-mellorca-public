---
hub: patterns
record_id: PAT-270
slug: why-automation-built-on-fragile-spreadsheets-often-breaks
title: Why Automation Built on Fragile Spreadsheets Often Breaks
description: A flow reads new orders from a shared workbook and works well, until someone renames a column or edits a row mid-run. Then orders are missed or duplicated, and staff start checking everything by hand.
lead: A flow reads new orders from a shared workbook and works well, until someone renames a column or edits a row mid-run. Then orders are missed or duplicated, and staff start checking everything by hand.
category: Spreadsheet Dependency & Shadow Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Spreadsheet Dependency & Shadow Operations
pattern_family: Spreadsheet Dependency & Shadow Operations
observable_condition: An automation that reads or writes a shared workbook fails intermittently after ordinary edits, and staff start checking its output by hand.
primary_identification: Automation on an unstable foundation: a freely edited shared workbook is used as the data store for an automated process, with unprotected structure, no unique keys and people editing during runs.
commercial_value_dimensions: Accuracy, customer experience, operational risk, return on automation and scalability
sources:
  - Excel Online (Business) - Connectors | https://learn.microsoft.com/en-us/connectors/excelonlinebusiness/
  - Overview of Excel tables - Microsoft Support | https://support.microsoft.com/en-us/office/overview-of-excel-tables-7ab0bb7d-3a9e-4b56-a3c9-6c94334e492c
related:
  - When Growth Turns a Useful Spreadsheet Into Technical Debt | /patterns/when-growth-turns-a-useful-spreadsheet-into-technical-debt/
  - The Operational Risk of Manual Version Control | /patterns/the-operational-risk-of-manual-version-control/
  - When Shared Spreadsheets Become Informal Databases | /patterns/when-shared-spreadsheets-become-informal-databases/
summary: A flow reads new orders from a shared workbook and works well, until someone renames a column or edits a row mid-run. Then orders are missed or duplicated, and staff start checking everything by hand.
layout: plain
---
## Observable condition

An IT hardware reseller in Centurion with around thirty staff automated its order handling last year. Sales reps add each confirmed order to a shared workbook. A flow picks up new rows, creates a task for the warehouse, emails the customer a confirmation and updates a status column. For a few months it felt like a breakthrough.

Then the failures began. A rep renamed the "Customer Email" column to "Email" and confirmations stopped. Someone typed a note into the status column while the flow was writing to it, and two orders were processed twice. A busy week pushed the file past a size the flow handled comfortably, and runs started timing out. Each time, the person who built the flow was called in to find out what had changed. Staff now say the automation "is temperamental", and the sales administrator checks every order by hand as well, just in case.

## Realisation

The realisation is that the automation was not the fragile part. It was built on a spreadsheet that people edit freely, and it assumed that the column names, the layout and the data would stay exactly as they were on the day it was built. Spreadsheets are designed to be changed at will. An automation that reads from one is relying on a structure that nobody has promised to keep.

Once staff stop trusting an automation and start checking its work, the business is paying for both the automation and the manual process it was meant to replace.

**Realisation prompt:** for each automation that reads or writes a spreadsheet, list the things a user could change in that file that would break it. Then ask whether any of those users know that.

## Identification

This is a pattern of automation on an unstable foundation. The visible symptom is an automation that fails intermittently after ordinary edits, followed by manual double-checking. The common assumption is that the automation tool is unreliable or was built badly. The structural cause is that a shared, freely edited workbook is being used as the data store for an automated process, so the structure the automation depends on is not protected, and people and automation edit the same file at the same time.

It sits beside [when poor data quality becomes an automation failure](/patterns/when-poor-data-quality-becomes-an-automation-failure/), which is about wrong or incomplete values. Here the values may be fine; it is the container that keeps changing under the automation.

## Diagnosis

- **Structure is not protected.** Column names, table boundaries and sheet names can be changed by any editor, and the automation silently depends on all of them.
- **People and automation edit at once.** Microsoft's documentation for the [Excel Online (Business) connector](https://learn.microsoft.com/en-us/connectors/excelonlinebusiness/) states that simultaneous modifications by other connectors or manual edits are not supported, and advises against writing to one file from several clients concurrently because it can cause merge conflicts and inconsistent data.
- **Documented limits are not known to users.** The same page lists a 25 MB maximum file size, a file lock of up to six minutes after the connector is used, a default of 256 rows returned unless pagination is turned on, timeouts on complex formulas that can lead to rows being inserted more than once through retries, and updates that change only the first row when a key value matches several rows.
- **No unique key.** Rows are identified by position or by values that can repeat, so updates hit the wrong row.
- **No failure alert.** When a run fails, nobody is told, so problems are found by customers.

## Commercial impact

The commercial value at stake is accuracy, customer experience, operational risk and the return on automation.

Accuracy suffers when orders are duplicated or missed. Customers receive two confirmations or none, and stock is allocated twice.

The return on automation disappears when staff check everything by hand as well. The business carries the cost of maintaining the flow and the cost of the manual process.

Operational risk grows because each failure depends on the flow's builder to diagnose. If that person is unavailable, orders wait.

Scalability is limited because more orders mean a larger file, more concurrent edits and more chances to hit the connector's limits.

## Common misidentification

The first misreading is that the automation platform is unreliable. The connector's behaviour is documented; the problem is that the design ignores it.

The second is to add more error handling to the flow. That helps, but it treats the symptoms while users can still rename columns and edit rows mid-run.

The third is to abandon automation altogether. The idea was sound. What needs to change is where the data lives and how people interact with it.

## Possibility

The possibility is an automation that reads from a stable source. Orders are captured through a form or a list with fixed columns and validation, each with a unique key. The automation updates records that people do not edit at the same time. Failures raise an alert to a named person. Where a spreadsheet must remain, the data sits in a formal table, as described in Microsoft's [overview of Excel tables](https://support.microsoft.com/en-us/office/overview-of-excel-tables-7ab0bb7d-3a9e-4b56-a3c9-6c94334e492c), with protected headers, a key column and a rule that people do not edit while the flow runs.

With that foundation, staff can stop checking every order and the automation does the job it was built for.

## Intervention

List every automation that reads or writes a spreadsheet and note what it depends on: file, table, column names, key column and the people who edit the file.

For each, decide whether the spreadsheet should remain the source. Where it should not, move data capture to a form, a list or the business system, and let the automation read from there. Where it must stay, convert the data to a table, add a unique key, protect the header row and separate the input area people use from the area the automation writes to.

Add failure notifications and a simple run log. Agree who owns each automation and who must be told before the file structure changes.

Once runs have been reliable for a few weeks, stop the manual double-check, keeping a periodic sample check instead.

## Practical next actions

1. Inventory every automation connected to a spreadsheet and the structure it depends on.
2. Read the connector's known limitations and compare them with how each file is used.
3. Add a unique key column to every table an automation updates.
4. Move data capture to a form or list where people and the automation currently edit the same rows.
5. Set up failure alerts to a named owner.
6. Replace full manual checking with periodic sampling once runs are stable.

## Common questions

### Is it a mistake to automate anything that uses Excel?

No. Automations that read a well-structured table that people do not edit during runs can work well. The risk comes from automating a shared workbook that people change freely.

### What is the quickest way to make an existing flow more reliable?

Add a unique key, protect the header row and set up failure alerts. Those three steps remove many of the commonest breakages and make the rest visible.

### When should the data move out of the spreadsheet altogether?

When several people and automations write to the same file, when volumes approach the documented limits, or when failures still recur after the basics are fixed.

## Diagnostic questions

- Which automations read from or write to a spreadsheet?
- Can a user rename a column or sheet those automations depend on?
- Do people edit the file while automations are running?
- How do you learn that an automation run has failed?
- Are staff still checking the automation's output by hand?

## Bottom line

Automation built on a freely edited spreadsheet breaks because the spreadsheet is doing exactly what spreadsheets do: changing. Giving the automation a stable source with fixed structure, unique keys and failure alerts turns a temperamental flow into one people can trust.

## Article summary

If an automation keeps breaking after ordinary edits and staff check its work by hand, the foundation is the problem, not the idea. Moving the data into a stable structure restores the benefit of automating. Our pages on [AI and automation](/topics/ai-and-automation/) and our [business automation and AI workflows](/services/business-automation-ai-workflows/) service explain how we design reliable automations. If it sounds familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) about the automations you rely on.
