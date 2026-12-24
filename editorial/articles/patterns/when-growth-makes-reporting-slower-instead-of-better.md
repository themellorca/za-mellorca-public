---
hub: patterns
record_id: PAT-298
slug: when-growth-makes-reporting-slower-instead-of-better
title: When Growth Makes Reporting Slower Instead of Better
description: More branches, channels and transactions should mean better information. When reports refresh overnight, fail and drive staff back to spreadsheets, the reporting design has been outgrown.
lead: More branches, channels and transactions should mean better information. When reports refresh overnight, fail and drive staff back to spreadsheets, the reporting design has been outgrown.
category: Growth, Scale & Headcount Efficiency
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Growth, Scale & Headcount Efficiency
pattern_family: Growth, Scale & Headcount Efficiency
observable_condition: As branches, channels and transactions are added, reports refresh more slowly, fail more often and take longer to assemble, and managers return to private spreadsheets.
primary_identification: Reporting outgrown by volume: a data model, full-reload refresh approach and manual source connections designed for a smaller business degrade as volume and systems grow.
commercial_value_dimensions: Decision speed, management capacity, scalability and return on reporting investment
sources:
  - Configure incremental refresh and real-time data for Power BI semantic models - Power BI | https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview
  - Understand star schema and the importance for Power BI - Power BI | https://learn.microsoft.com/en-us/power-bi/guidance/star-schema
related:
  - When growth makes the business feel less efficient | /patterns/when-growth-makes-the-business-feel-less-efficient/
  - Why does revenue growth always require more admin staff? | /patterns/why-revenue-growth-requires-more-admin-staff/
  - Why Scale Requires Standardisation Before Automation | /patterns/why-scale-requires-standardisation-before-automation/
summary: More branches, channels and transactions should mean better information. When reports refresh overnight, fail and drive staff back to spreadsheets, the reporting design has been outgrown.
layout: plain
---
## Observable condition

A wholesale distributor of hardware and building supplies in Polokwane adopted a business intelligence dashboard three years ago. At the time it was a big step forward. The sales report refreshed every morning, the managing director could see margin by branch, and the monthly pack took two days to prepare instead of a week.

Since then the business has opened two more branches, added a trade e-commerce channel and doubled its product range. The dashboard now refreshes overnight and sometimes fails. Branch managers have started exporting their own data into spreadsheets because the shared reports are slow to open. The monthly pack takes five days again, and the finance manager spends most of the first week of each month checking that figures from the new channel match the accounting system.

## Realisation

The realisation is that reporting does not automatically improve as a business grows. More transactions, more locations and more systems should mean richer information, but if the reporting set-up was designed for a smaller business, growth makes it slower, more fragile and less trusted. The data is there; the structure that turns it into timely answers was not built for this volume.

Reporting tools are explicit about why this happens. Microsoft's guidance on [incremental refresh in Power BI](https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview) notes that transaction tables can grow exponentially, and that refreshing a large table in a single partition can take a long time and consume excessive resources. Its answer is to refresh only recent data rather than reloading everything each time.

**Realisation prompt:** compare how long it takes to produce your monthly pack, and how often reports fail to refresh, with the same measures two years ago.

## Identification

This is the pattern of reporting that slows down with growth. The visible symptoms are longer refresh times, failed overnight loads, slower dashboards, a monthly pack that takes longer to assemble and a rise in private spreadsheets. The common assumption is that the reporting tool is no longer good enough. The structural cause is usually that the data model, the refresh approach and the connections to source systems were designed for the original volume and the original set of systems, and were extended piece by piece as the business grew.

It is different from [why reporting delays become decision delays](/patterns/why-reporting-delays-become-decision-delays/), which looks at the cost of waiting for figures. This pattern explains why the wait gets longer as the business grows, even after an investment in reporting.

## Diagnosis

- **Full reloads every time.** Each refresh reloads the entire history rather than only what has changed, so refresh time grows with every month of trading.
- **Flat, wide tables.** Reports are built on large exported tables that mix customers, products and transactions, rather than a structured model.
- **New systems bolted on.** Each new branch, channel or system is added through another manual export or mapping, rather than a consistent connection.
- **Definitions drift.** Different branches or channels record the same thing differently, so figures need manual reconciliation before they can be reported.
- **Nobody owns the model.** The original report builder has moved on, and changes are made by whoever has time, adding complexity each time.

## Commercial impact

The commercial value at stake is decision speed, management capacity and the return on reporting investment. When reports slow down, decisions wait. Stock decisions are made on last week's position, pricing changes are reviewed late, and branch problems are discovered after the month closes.

Management capacity is consumed by assembly rather than analysis. Finance and branch managers spend days exporting, checking and reconciling data that the business already paid to automate. Private spreadsheets multiply, each with its own version of the truth, and meetings spend time arguing about which figure is right.

The return on the original reporting investment falls. The business pays for licences and support while the reports are used less, and the next proposal is often to replace the tool entirely, which repeats the cost without fixing the design.

## Common misidentification

The first misreading is that the reporting tool has been outgrown and must be replaced. A new tool on the same data structure tends to slow down in the same way.

The second is to add more reports. Each extra report on a strained model adds load and another set of numbers to reconcile.

The third is to blame users for building their own spreadsheets. Private workbooks are a symptom of slow or untrusted reports, not the cause.

## Possibility

The possibility is a reporting set-up that is designed to grow: a structured data model, incremental loading, consistent definitions and reliable connections to each source system. Microsoft's guidance on [star schema design](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema) explains why separating the things a business describes, such as products, customers and branches, from the events it records, such as sales and stock movements, produces models that are faster and easier to use. Fact tables grow over time; dimension tables stay comparatively small.

The same principles apply whatever tool is used. When the structure is right, adding a branch or a channel means adding rows and mappings, not rebuilding reports.

## Intervention

Start with an inventory of the reports that matter most to management, the sources each one draws on and how long each takes to refresh or assemble.

Agree definitions for the core measures, such as sales, margin and stock value, so that every branch and channel records them the same way.

Restructure the reporting model around core business entities and transaction events, and switch large tables to incremental refresh so that only recent data is reloaded.

Replace manual exports from new systems with direct, documented connections, and give one person ownership of the model, with a simple change log, so it does not degrade again.

## Practical next actions

1. Measure refresh time and monthly pack preparation time and compare them with two years ago.
2. List every source feeding management reports and mark which ones rely on manual exports.
3. Agree written definitions for your five most important measures across all branches and channels.
4. Ask whether your largest reporting tables reload full history on every refresh.
5. Assign an owner for the reporting model and keep a short record of every change.
6. Count the private spreadsheets used for management reporting and find out why each exists.

## Common questions

### Do we need a data warehouse to fix slow reporting?

Not always. Many smaller businesses can improve a great deal with a better structured model and incremental refresh; a warehouse becomes worthwhile when many sources and large volumes need consistent preparation.

### Why did reports work well at first and then slow down?

Because data volume and the number of sources grew while the model stayed the same. A design that copes with one year of one branch's data can struggle with five years across four branches and two channels.

### Should branch managers stop using their own spreadsheets?

Not until the shared reports are faster and trusted. Find out what each spreadsheet answers and build that into the shared model, then retire the spreadsheet.

## Diagnostic questions

- Is your monthly pack taking longer to produce than it did two years ago?
- How often do scheduled reports fail or finish late?
- Does adding a branch, channel or system require manual report changes?
- Do different parts of the business report the same measure differently?
- Who is responsible for keeping the reporting model fit for current volumes?

## Bottom line

Growth should give management better information, but a reporting set-up designed for a smaller business gets slower and less trusted as volume and systems multiply. Replacing the tool rarely helps. Restructure the model, refresh only what changes, agree definitions and give the set-up an owner, and reporting can keep pace with the business.

## Article summary

If your reports got slower as the business grew, the reporting design has been outgrown, not necessarily the tool. Designing for volume restores timely, trusted figures. Read more on [data, reporting and visibility](/topics/data-reporting-and-visibility/), see [how to tell when your reporting set-up has outgrown the business](/patterns/how-to-tell-when-your-reporting-set-up-has-outgrown-the-business/), or learn how a [digital systems audit](/services/digital-systems-audit/) maps the sources behind your figures. If this sounds familiar, [start a conversation](/contact/) about getting reporting back ahead of growth.
