---
hub: impact
record_id: CPS-416
slug: incompatible-project-tracking-methods-fragmented-portfolio-visibility-cost
title: Four Teams, Four Tracking Methods: The Cost of Fragmented Portfolio Visibility
description: Jira for one team, a colour-coded spreadsheet for another and a Trello board for a third. When every team tracks projects its own way, leaders cannot see risk or capacity across the business without days of manual translation.
lead: Jira for one team, a colour-coded spreadsheet for another and a Trello board for a third. When every team tracks projects its own way, leaders cannot see risk or capacity across the business without days of manual translation.
category: Project Operations
published_date: 2026-12-31
updated_date: 2026-12-31
eyebrow: Project Operations
commercial_domain: Project Operations
primary_pain: Each team tracks projects in its own tool with its own status meanings and effort units, so leadership has no consistent view of risk or capacity across the portfolio
primary_cost_mechanism: Recurring labour spent translating team reports into a portfolio view, specialists double-booked across projects with resulting overtime and contractor cover, late warning of project trouble and investment decisions made without a view of committed capacity
sources:
  - Manage multiple plans with portfolios in Microsoft Planner - Microsoft Support | https://support.microsoft.com/en-us/planner/manage-multiple-plans-with-portfolios-in-microsoft-planner
  - What are team-managed and company-managed spaces? - Jira Cloud - Atlassian Support | https://support.atlassian.com/jira-work-management/docs/what-are-team-managed-and-company-managed-projects
  - Government Functional Standard GovS 002: Project Delivery | https://www.gov.uk/government/publications/project-delivery-functional-standard
related:
  - Projects That Outlive Their Purpose: The Cost of Sunk-Cost Momentum | /impact/projects-continuing-after-business-value-gone-sunk-cost-momentum-cost/
  - Starting Work Without a Defined Scope: The Cost of Rework and Runaway Projects | /impact/work-started-without-scope-or-success-criteria-rework-expansion-cost/
  - Deadlines slip when dependencies are hidden: What avoidable delay costs | /impact/project-deadlines-slipping-hidden-dependencies-avoidable-delay-cost/
summary: Jira for one team, a colour-coded spreadsheet for another and a Trello board for a third. When every team tracks projects its own way, leaders cannot see risk or capacity across the business without days of manual translation.
layout: plain
---
## Four teams, four versions of "on track"

A Gqeberha engineering services group has four teams running projects at the same time. The software team works in Jira with sprints and story points. The site installation team uses a shared Excel sheet with traffic-light colours. Marketing runs its campaigns on a Trello board, and the finance systems project lives in Microsoft Planner. Each method works well enough for the team using it. The trouble appears every month when the managing director asks a simple question: which projects are at risk, and where are our people committed next quarter? An assistant spends two days copying data from four tools into a slide deck. "Done" means something different in each one, the dates do not line up and two teams are counting the same engineers as available. By the time the deck reaches the leadership meeting, it is already a week out of date, and nobody fully trusts it.

## How incompatible tracking grows

Few businesses choose to run projects four different ways. It happens because each team picks what suits it, often for good reasons, and nobody sets a common minimum. The signs are easy to spot:

- **Different tools for the same job.** Projects live in a mix of task apps, spreadsheets, whiteboards and email folders, each set up by a different manager.
- **Different meanings for status.** One team's "in progress" covers planning and testing, another's means building only, and a third uses colours with no written definition.
- **Different units of effort.** Some teams estimate in hours, some in days, some in points and some not at all, so capacity cannot be added up.
- **No shared list of projects.** Leadership cannot see every active initiative in one place, so overlap and gaps go unnoticed.
- **Portfolio reporting by hand.** Someone has to translate each team's method into a common format every reporting cycle.

## Why tools alone do not fix it

Modern work-management tools can combine projects, but only when the underlying structure is consistent. Microsoft's support guidance on [portfolios in Microsoft Planner](https://support.microsoft.com/en-us/planner/manage-multiple-plans-with-portfolios-in-microsoft-planner) describes grouping multiple plans to track deliverables, milestones, percent complete and status in one place, with each plan as a row on a roadmap. It also lists limits: only premium plans can be added, and Azure DevOps and Project Online projects cannot be connected. A portfolio view therefore covers only the work that lives in compatible plans.

Atlassian's documentation on [team-managed and company-managed spaces](https://support.atlassian.com/jira-work-management/docs/what-are-team-managed-and-company-managed-projects) in Jira makes a similar point from a different angle. Team-managed spaces are self-contained and can be set up by anyone on the team, while company-managed spaces, configured by Jira administrators, offer the ability to standardise workflows across spaces. Flexibility for each team and consistency across teams pull in opposite directions, and a business has to decide where it needs each. Formal portfolio guidance, such as the UK government's [project delivery functional standard](https://www.gov.uk/government/publications/project-delivery-functional-standard), treats portfolio governance and roles as a defined discipline rather than something that emerges from individual project tools.

## How fragmented tracking becomes a financial cost

The figures below are illustrative for a business of about 120 people running 15 to 20 projects at a time. They are assumptions to show how the cost builds, not benchmarks.

### Labour spent translating reports

If one coordinator spends two days a month and four project leads each spend half a day a month reconciling data for the portfolio report, that is about 32 hours a month. At an assumed loaded rate of R400 an hour, the reporting translation costs about R154,000 a year, without adding any information that the teams did not already hold.

### People committed twice

When capacity cannot be added up across teams, the same specialists are planned into overlapping projects. The result is missed dates, overtime and contractors brought in at short notice. A single month of contractor cover for a double-booked engineer can cost more than R60,000.

### Late warning of trouble

Because each team reports in its own terms, early signs of trouble in one project are hard to compare with others. Leadership learns of problems when they are already expensive to fix.

### Poor investment decisions

Without a reliable view of what is in flight, leaders approve new initiatives without knowing what they will displace, and keep funding low-value work because it is invisible in the overall picture.

## Why it is tolerated

Each team's method works for that team, so imposing a standard feels like forcing people to give up a tool they like. The cost lands in the reporting layer, usually on one coordinator or the owner, and is rarely measured. Some leaders also assume that buying one tool for everyone will solve it, then find adoption fails. The same visibility gaps appear in [weekly manual progress reporting](/impact/weekly-manual-progress-reporting-status-administration-payroll-cost/), [departments reporting different numbers for the same metric](/impact/departments-reporting-different-numbers-same-metric-meeting-decision-cost/) and [teams duplicating work on uncoordinated projects](/impact/teams-duplicating-work-uncoordinated-projects-wasted-effort-cost/).

## The commercial trigger point

The pressure usually builds when the business grows past a handful of projects, when a key person is double-booked and a customer deadline is missed, when the board or a funder asks for a reliable portfolio view, or when leadership plans a large investment and needs to know what capacity is really available.

## What better looks like

The business agrees a small common standard rather than one tool for everything. Every project appears on a single portfolio list with an owner, start and end dates, a status using shared definitions and an estimate of people committed. Teams can keep the working method that suits them, as long as these few fields are kept current, ideally pulled automatically from their tools. Status words have written meanings, so "at risk" means the same thing everywhere. The portfolio view is then generated rather than rebuilt by hand. Agreeing those common fields and connecting existing tools to one view is typical [systems implementation and integration](/services/systems-implementation-integration/) work, and it supports the wider aim of [data, reporting and visibility](/topics/data-reporting-and-visibility/).

## Practical next actions

1. **List every active project and where it is tracked.** Note the tool, the owner and the status method used for each.
2. **Agree a minimum common data set.** Owner, dates, status, budget and people committed are enough to start.
3. **Define status words once.** Write short definitions of on track, at risk and off track and use them in every team.
4. **Choose one effort unit for capacity.** Teams can plan internally in points or tasks, but report committed people-days to the portfolio.
5. **Connect rather than replace.** Pull the common fields from existing tools into one portfolio view where possible, before forcing a single tool.
6. **Measure the reporting effort.** Track the hours spent building the portfolio report before and after, so the saving is visible.

## Common questions

### Do all our teams need to use the same project tool?

Not necessarily. What matters is that every project reports the same few fields with the same meanings. A single tool helps, but a shared standard across compatible tools often works just as well.

### What should a minimum portfolio view include?

Each project's owner, start and end dates, status using shared definitions, budget and the people committed. That is enough to spot overlap, overcommitment and projects at risk.

### How do we avoid teams resisting the change?

Ask for the minimum, let teams keep the methods that work for them, and automate the reporting so the standard saves them effort rather than adding to it.
