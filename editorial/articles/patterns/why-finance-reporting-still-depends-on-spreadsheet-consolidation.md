---
hub: patterns
record_id: PAT-169
slug: why-finance-reporting-still-depends-on-spreadsheet-consolidation
title: Why Finance Reporting Still Depends on Spreadsheet Consolidation
description: Group and multi-entity figures often exist only after one person rebuilds a large workbook. Here is why the ledgers do not fit together and how to make consolidation routine.
lead: Group and multi-entity figures often exist only after one person rebuilds a large workbook. Here is why the ledgers do not fit together and how to make consolidation routine.
category: Finance, Billing & Cash Flow
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Finance, Billing & Cash Flow
pattern_family: Finance, Billing & Cash Flow
observable_condition: Each month a group accountant exports several companies' trial balances into a large workbook that maps accounts, removes intercompany charges and builds the board pack, which arrives well into the next month.
primary_identification: Structural consolidation dependency: entities' charts of accounts, dimensions and intercompany rules were never designed to fit together, so the fit is made by hand in a spreadsheet each period.
commercial_value_dimensions: Decision speed, reporting reliability, finance capacity and key-person continuity
sources:
  - Consolidate data from multiple companies - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/finance-consolidated-company-reporting
  - What Is Power Query? - Power Query | https://learn.microsoft.com/en-us/power-query/power-query-what-is-power-query
related:
  - When Pricing Rules Live in People's Heads | /patterns/when-pricing-rules-live-in-peoples-heads/
  - Signs Your Financial Process Depends Too Much on Handoffs | /patterns/signs-your-financial-process-depends-too-much-on-handoffs/
  - When Finance Has to Ask Operations What Happened | /patterns/when-finance-has-to-ask-operations-what-happened/
summary: Group and multi-entity figures often exist only after one person rebuilds a large workbook. Here is why the ledgers do not fit together and how to make consolidation routine.
layout: plain
---
## Observable condition

A family-owned agricultural group in Mbombela runs three companies: a citrus packhouse, a transport company that moves the fruit, and a property company that owns the land and the cold stores. Each company keeps its own books. Two use the same accounting package with slightly different account lists; the transport company uses another product chosen by its previous manager.

At the end of every month the group accountant exports three trial balances to Excel. A mapping tab translates each company's accounts into the group's reporting lines. Another tab removes the rent the packhouse pays the property company and the haulage the packhouse pays the transport company, because those amounts are income in one company and cost in another. A third tab turns everything into the board pack.

The workbook works. It has worked for six years. But only the group accountant fully understands it, and the board pack arrives around the twelfth of the following month.

## Realisation

The realisation is that the spreadsheet is not the reporting tool. It is the place where the business does work its systems were never set up to do: aligning different account structures, removing transactions between related companies and turning ledgers into management lines.

That work happens every month, by hand, and depends on decisions that are written nowhere except in formulas. When a new account is opened in one company, the mapping silently misses it. When intercompany charges do not agree, someone has to find out why before the numbers can be trusted.

**Realisation prompt:** if your group accountant were away for the month-end, who could produce the consolidated figures, and how confident would the directors be in them?

## Identification

This is a pattern of structural consolidation dependency. The visible symptom is a large, fragile workbook that produces the group's figures. The common assumption is that spreadsheets are simply how finance teams report. The structural cause is that the entities' charts of accounts, reporting dimensions and intercompany rules were never designed to fit together, so the fitting is done manually each period.

It is related to [the hidden cost of combining figures from many workbooks by hand](/patterns/the-hidden-cost-of-combining-figures-from-many-workbooks-by-hand/), which looks at branch files and the effort of pasting them together. This pattern is about why the consolidation is needed at all: the structure of the entities and their ledgers.

## Diagnosis

- **Charts of accounts grew separately.** Each company added accounts as it needed them, so the same cost has different names and numbers in different books.
- **Mapping lives in a formula.** The rules that turn ledger accounts into reporting lines exist only in the workbook, with no owner and no change record.
- **Intercompany transactions are not tagged.** Charges between group companies are posted like any other income or cost, so they have to be found and removed by hand.
- **Dimensions are inconsistent.** One company tracks by farm, another by vehicle, a third not at all, so the group cannot see performance on a common basis.
- **Different systems, different calendars.** Companies close their books on different days, so the consolidation waits for the slowest one.

## Commercial impact

The commercial value at stake is decision speed, reporting reliability, finance capacity and continuity.

Decisions slow down. Directors who see last month's group position halfway through this month make pricing, funding and investment choices on old information.

Errors are hard to see. A missed account or an intercompany charge that does not agree can move reported profit, and a consolidated workbook has no built-in check to say something is wrong.

Capacity is consumed. Several days of skilled finance time each month go into rebuilding the same consolidation rather than analysing what it shows.

Continuity is at risk. The process depends on one person's knowledge, which becomes a problem at audit time, during leave and when that person moves on.

## Common misidentification

The first misreading is that the workbook needs tidying. A cleaner spreadsheet still has to be rebuilt every month from structures that do not fit.

The second is that the group needs a large enterprise system. Many groups can remove most of the manual work by aligning account structures and using the consolidation features their accounting software already offers.

The third is to blame the accountant for the delay. The time is spent on structural work the systems should be doing.

## Possibility

The possibility is a group where each company keeps its own books, but its accounts map to the group's reporting structure through a maintained table, intercompany transactions are identified when they are posted, and consolidated figures can be produced in hours rather than days.

[Microsoft's documentation on consolidating data from multiple companies in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/finance-consolidated-company-reporting) shows what this looks like in an accounting system: subsidiaries are set up as business units, data can be consolidated across different charts of accounts, fiscal years and currencies, the data can be tested for mismatched account numbers before consolidating, and a consolidated trial balance shows each unit alongside eliminations. The page also notes that elimination of transactions recorded more than once across companies is still a manual step, which is a useful reminder that good intercompany discipline matters whichever tool is used.

Where companies use different products, a repeatable data preparation tool can take over the export and reshaping. [Microsoft's overview of Power Query](https://learn.microsoft.com/en-us/power-query/power-query-what-is-power-query) describes saving transformation steps as a query that can be refreshed, rather than repeating one-off shaping each period.

## Intervention

Begin with the map, not the tool. Write down the group's reporting lines and agree, account by account, how each company's ledger maps to them. Store that map as a table with an owner and a rule that new accounts are mapped when they are opened.

Next, tag intercompany activity at source. Use dedicated intercompany accounts or a counterparty code so that charges between group companies can be found and eliminated automatically, and agree them between companies before month end.

Align dimensions where the board needs comparison, for example by site or product line, and agree a common closing timetable.

Only then automate. Use your accounting system's consolidation features if the companies share a platform, or a refreshable data preparation query if they do not. Keep the spreadsheet for analysis, not for building the numbers.

## Practical next actions

1. List every manual step in the current consolidation workbook and how long each takes.
2. Document the account mapping for each company as a maintained table with a named owner.
3. Create intercompany accounts or codes and agree intercompany balances before each close.
4. Agree a common closing calendar so no company holds up the group figures.
5. Check what consolidation or refreshable import features your current accounting software offers.
6. Run the new process alongside the old workbook for two months and reconcile the differences.

## Common questions

### Is it wrong to use Excel for group reporting?

No. Excel is a good place to analyse and present figures. The risk comes when it is the only place where account mapping and intercompany eliminations exist, with no owner or change record.

### Do all our companies need to be on the same accounting system?

It helps, but it is not essential. A shared reporting map, consistent intercompany coding and a repeatable import can produce reliable group figures from different systems.

### What is the first sign that the consolidation has become a risk?

When only one person can produce the figures, or when the numbers change after the board pack has gone out. Either means the logic is not visible enough to check.

## Diagnostic questions

- How many days after month end do directors see consolidated figures?
- Who maintains the account mapping, and how are new accounts added to it?
- Do intercompany balances agree before consolidation, or are differences forced?
- Could someone other than the current preparer rebuild last month's figures?

## Bottom line

When finance reporting depends on spreadsheet consolidation, the spreadsheet is usually covering for structures that were never designed to fit together. Fix the mapping, tag intercompany activity and align dimensions, and the consolidation becomes a routine step rather than a monthly rebuild. This is a core part of [data, reporting and visibility](/topics/data-reporting-and-visibility/), and an honest starting point is a [digital systems audit](/services/digital-systems-audit/) of how the entities' ledgers connect.

## Article summary

If your group or multi-branch figures only exist after one person rebuilds a workbook, your reporting depends on manual consolidation that your ledgers could largely do themselves. Aligning structures first makes the numbers faster, more reliable and less dependent on one person. [Explore our solutions](/solutions/) or [start a conversation](/contact/) so we can look at where your consolidation effort sits and how to reduce it.
