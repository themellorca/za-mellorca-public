---
hub: impact
record_id: CPS-369
slug: finance-data-separated-from-operational-data-profit-understood-too-late-cost
title: Profit You See Weeks Too Late: When Finance and Operations Data Live Apart
description: When the accounting system knows totals and the operational systems know jobs, routes and sites, nobody can see which work makes money until weeks after it is done. By then the loss-making work has already been repeated.
lead: When the accounting system knows totals and the operational systems know jobs, routes and sites, nobody can see which work makes money until weeks after it is done. By then the loss-making work has already been repeated.
category: Finance
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Finance
commercial_domain: Finance
primary_pain: Financial and operational data are held in separate systems with no shared references, so profit by job, site or product line is understood only after the fact
primary_cost_mechanism: Losses on unprofitable work repeated for months, under-priced new work, senior time spent reconstructing profitability by hand and delayed decisions to reprice, re-staff or exit
sources:
  - Work with dimensions to track and analyze data - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/finance-dimensions
  - Analyze data by dimensions - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/bi-how-analyze-data-dimension
related:
  - Books Balanced, Problem Missed: The Cost of Finance That Only Keeps Records | /impact/finance-record-keeping-not-operational-control-delayed-insight-cost/
  - Cash Trouble You See Too Late: What Delayed Warning Costs | /impact/not-seeing-cash-flow-problems-until-urgent-cost-of-delayed-financial-warning/
  - Selling Price Set on Yesterday's Cost: The Margin Lost to Weak Product Cost Data | /impact/pricing-decisions-without-accurate-product-cost-data-landed-cost-margin-loss/
summary: When the accounting system knows totals and the operational systems know jobs, routes and sites, nobody can see which work makes money until weeks after it is done. By then the loss-making work has already been repeated.
layout: plain
---
## The contract that lost money every month

A Pretoria facilities-services company cleans and maintains about forty office buildings. Its operational data sits in a job-management app: which teams worked at which site, hours on site, materials issued, call-outs and overtime. Its financial data sits in the accounting package: invoices per client, payroll per month, purchases per supplier. The two never meet at site level. Each month the accountant closes the books and reports overall gross margin, which looks healthy. Only when a client asks for a price review does the operations manager spend two days exporting job records and matching them by hand to payroll and supplier invoices. The answer is uncomfortable: one large contract has lost money every month for most of a year, mainly through overtime and after-hours call-outs that were never billed. Every month of that year the business kept sending the same teams to the same building on the same terms.

## Two systems, two languages

The problem is not that either system is wrong. Each was set up for its own purpose. The accounting system records amounts against accounts such as revenue, wages, materials and fuel. Operational systems record work against things the business actually manages: jobs, sites, vehicles, routes, product lines, shifts and projects. Unless the two share common references, there is no reliable way to say what a particular job, site or product line earned after its costs.

The gap shows up in several familiar ways:

- **Costs are recorded without operational tags.** Wages, fuel and materials are posted as company-wide totals rather than against the job, site or vehicle that used them.
- **Revenue and cost arrive at different times and in different places.** Invoices go out from one system while costs land weeks later in another.
- **Allocation happens once a month, by hand.** Someone spreads overheads in a spreadsheet after month-end, using rules only they understand.
- **Each side distrusts the other's numbers.** Operations reports hours and output; finance reports rand; neither can reconcile the two quickly.

## What a shared structure looks like

Accounting systems have long had a way to carry operational detail. Business Central's documentation on [working with dimensions](https://learn.microsoft.com/en-us/dynamics365/business-central/finance-dimensions) describes values such as project, department, area or salesperson that are attached to entries, so a business can analyse results by those groupings without building a complicated chart of accounts. Default dimensions can be set on customers, vendors and items so that the right tags are filled in automatically, and a dimension can be made mandatory for certain accounts. The related guide on [analysing data by dimensions](https://learn.microsoft.com/en-us/dynamics365/business-central/bi-how-analyze-data-dimension) explains how analysis views group ledger entries by these tags and can update automatically as transactions are posted. Other accounting packages offer comparable features under names such as tracking categories, cost centres or classes.

The feature is not the hard part. The hard part is agreeing which operational units matter for profit decisions, using the same codes in the operational system and the ledger, and making sure every cost is tagged when it is recorded rather than reconstructed later.

## How late profit knowledge becomes money

The figures below are illustrative, for a services business with R36 million annual revenue across forty client sites. They are assumptions, not benchmarks.

### Loss-making work repeated

If three contracts run at a loss averaging R15,000 a month each, and the business only discovers this after ten months, it has absorbed R450,000 in losses that a monthly site-level view would have exposed within the first quarter.

### Pricing on the wrong basis

Without real job or site costs, new quotes are priced from old rates or averages. If new contracts are under-priced by 4% on R6 million of new annual work, the business gives away R240,000 a year before any work begins.

### Manual reconstruction

When someone has to rebuild profitability by hand for every review, at two to three days of a senior person's time each time and a dozen reviews a year, the cost runs to tens of thousands of rand in salary, and the answers are still weeks old.

### Slow decisions

Decisions to renegotiate, re-staff or exit a contract wait for the analysis. Every month of delay is another month of the same result.

## Why the split is tolerated

Overall profit is visible, so the business does not feel blind. Finance closes the books on time, operations hits its output targets, and the gap between the two belongs to nobody. Setting up shared codes needs agreement between departments and a little discipline at data entry, which always feels less urgent than this month's work. This is related to, but different from, [accounting records that do not match operations](/impact/accounting-records-not-matching-operations-reconciliation-decision-uncertainty-cost/): the numbers may reconcile perfectly in total and still say nothing about which work makes money.

## The commercial trigger point

Triggers include a large contract renewal or price review, a margin decline that nobody can explain, a decision to open or close a branch, a new service line whose profitability is unclear, or an owner asking which customers or sites to grow. These are the moments when [missing customer and product profitability](/impact/no-visibility-into-customer-product-profitability/) stops being an inconvenience and starts shaping decisions.

## What better looks like

A business that has closed this gap agrees a short list of operational units that matter for profit, such as site, job, vehicle or product line. The same codes exist in the operational system and the accounting system. Costs are tagged when recorded: timesheets carry the site, fuel cards carry the vehicle, purchase orders carry the job. Revenue and direct costs for each unit can be seen weekly or at least monthly without spreadsheet work, and overhead allocation rules are written down and applied consistently. Connecting the systems so the codes flow automatically is classic [systems implementation and integration](/services/systems-implementation-integration/) work, and the reporting side belongs to [data, reporting and visibility](/topics/data-reporting-and-visibility/).

## Practical next actions

1. **Choose your profit units.** Decide whether site, job, vehicle, product line or customer is the level at which you make decisions.
2. **Align the codes.** Use the same identifiers in the operational system and in your accounting system's dimensions or tracking fields.
3. **Tag costs at source.** Require the profit unit on timesheets, purchase orders, fuel and material issues.
4. **Write down the allocation rules.** Agree how shared costs are spread and apply the rules the same way every month.
5. **Test on one area first.** Run a site-level or job-level report for one branch or contract group and check it against reality.
6. **Review results monthly.** Look at the worst-performing units early and decide whether to reprice, re-staff or exit.

## Common questions

### Do we need a new ERP to see profit by job or site?

Often not. Many accounting packages already support dimensions or tracking categories; the work is in agreeing codes and tagging costs consistently.

### How detailed should profit reporting be?

Detailed enough to support the decisions you actually make, such as pricing a contract or staffing a site. Too many tags create data-entry burden without better decisions.

### Who should own the link between finance and operations data?

Finance usually owns the code structure and the allocation rules, while operations owns tagging work correctly at source. Both need to agree before anything is changed.
