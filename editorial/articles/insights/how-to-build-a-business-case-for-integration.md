---
hub: insights
record_id: INS-434
slug: how-to-build-a-business-case-for-integration
title: How to Build a Business Case for Integration
description: Integration projects compete for budget with things people can see. How to build a credible case: measure today's cost, compare real options, count risk, correct for optimism and plan to check.
lead: Integration projects compete for budget with things people can see. How to build a credible case: measure today's cost, compare real options, count risk, correct for optimism and plan to check.
category: Systems Integration
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Systems Integration
sources:
  - Time-Driven Activity-Based Costing | https://hbr.org/2004/11/time-driven-activity-based-costing
  - Green Book supplementary guidance: optimism bias | https://www.gov.uk/government/publications/green-book-supplementary-guidance-optimism-bias
related:
  - Batch sync vs real-time sync: Which does the business actually need? | /insights/batch-or-real-time-sync-how-fast-does-each-data-flow-need-to-be/
  - How to design integrations for change, not just for launch | /insights/how-to-design-integrations-that-survive-supplier-and-business-change/
  - How Often Should You Review Your Integrations? | /insights/how-often-should-you-review-your-integrations/
summary: Integration projects compete for budget with things people can see. How to build a credible case: measure today's cost, compare real options, count risk, correct for optimism and plan to check.
layout: plain
---
The finance manager of a Durban building supplies merchant wanted to connect the point-of-sale system in its four branches to its accounting package. Every evening, branch staff exported the day's sales and emailed a spreadsheet to head office, where two clerks re-captured the totals and reconciled them. The managing director's response to the proposal was reasonable: "It works now. What do we get for the money?" The finance manager's first answer, that integration was more modern and less error-prone, did not get the project approved. Her second answer, three weeks later, did.

A business case for integration has to make an invisible problem visible. Manual data transfer rarely appears as a line in the budget. It is spread across salaries, delays, errors and risk. The job of the business case is to gather those costs, compare them honestly with the cost of fixing them, and show what the business will check afterwards.

## Start with today's cost

The current state is the baseline against which every option is judged. Measure it rather than estimating it. For each manual transfer, record:

- **Time:** how long it takes per occurrence, how often it happens, and who does it.
- **Errors:** how often mistakes are made, how they are found, and how long they take to fix.
- **Delay:** how long information takes to reach the people who need it, and what decisions wait for it.
- **Risk:** what happens if the person who does it is away, and what could go wrong undetected.

The time-driven activity-based costing approach described in [Harvard Business Review](https://hbr.org/2004/11/time-driven-activity-based-costing) relies on informed managerial estimates rather than extensive employee surveys, which makes it practical for a small business. Multiply the time each activity takes by how often it happens and by the cost of the people doing it. Our guide on [calculating the real cost of a repetitive task](/insights/how-to-calculate-the-real-cost-of-a-repetitive-task/) walks through the arithmetic, and our piece on [why copying data between systems is more expensive than it looks](/insights/why-copying-data-between-systems-is-more-expensive-than-it-looks/) lists costs that are usually missed.

The merchant's finance manager found that the daily process took about three hours of branch time and five hours of head office time each working day, with roughly one significant reconciliation error a week that took half a day to trace. That was over 170 hours a month before counting errors.

## Include the costs of delay and error

Time is the easiest cost to see, but often not the largest. Ask what the delay costs: are stock decisions made on yesterday's numbers? Do credit limits get exceeded because payments are not visible until the next day? Are customers given wrong balances? Ask what errors cost: write-offs, rework, disputes and staff time spent investigating. Even rough figures for these belong in the case, clearly labelled as estimates.

## Compare real options, including doing nothing

A business case that compares "integrate" with "do nothing" invites the reply that doing nothing is free. Lay out three or four realistic options:

- **Do nothing:** keep the current process, and project its cost forward, including growth. If the business plans to open two more branches, the manual work grows with it.
- **Improve the manual process:** better templates, validation and checklists. Cheaper, but limited.
- **Use an existing connector:** many systems offer ready-made integrations or marketplace apps. Lower cost, but check whether they handle your specific needs.
- **Build or configure a custom integration:** more flexible, but with build and ongoing maintenance costs.

Our article on [when an integration platform is worth buying](/insights/when-an-integration-platform-is-worth-buying-and-when-it-is-not/) helps compare the last two.

## Count the full cost of each option

For each option, include more than the quote. Add subscription or licence fees, implementation, internal staff time for testing and change, training, ongoing monitoring and support, and a contingency for things that go wrong. Integrations also need maintenance when connected systems change their APIs or data formats, so budget an annual amount for that.

## Correct for optimism

Most business cases are too optimistic, and decision makers know it. The UK government's [supplementary guidance on optimism bias](https://www.gov.uk/government/publications/green-book-supplementary-guidance-optimism-bias) describes the tendency of appraisers to overstate benefits and understate costs and durations, and recommends explicitly adjusting estimates using evidence from comparable past projects. You do not need public-sector formality to apply the lesson. Add a realistic contingency to costs and timelines, discount benefits that depend on behaviour change, and say so openly in the case. A business case that shows its own adjustments is more credible than one that does not.

## Present benefits in the decision maker's terms

Hours saved only matter if the business uses them. Be specific about what happens to the freed time: does it avoid a planned hire, absorb growth without extra staff, or move people to higher-value work such as credit control? Present the case in terms the decision maker cares about: cash, risk, customer experience, capacity for growth. Our broader guide to [building a business case for systems improvement](/insights/how-to-build-a-business-case-for-systems-improvement/) covers framing for different audiences.

## Name the risks of the project itself

Integration projects have their own risks: the connector may not handle an edge case, data mapping may take longer than expected, the vendor may change their API. List the main ones with how you will reduce each, for example a pilot in one branch before rolling out to all four. A case that acknowledges risk earns more trust than one that ignores it.

## Decide how you will check the result

End the case with the measures you will review after go-live, and when. For the merchant: hours spent on daily sales capture, number of reconciliation errors per month, and the time by which head office has the previous day's sales. Set a review date three months after go-live. Committing to check the result makes approval easier, because the decision maker knows the claims will be tested.

## What got the merchant's project approved

The second version of the finance manager's case showed 170 hours a month of manual work, weekly reconciliation errors, and next-day visibility of branch sales. It compared four options, recommended an existing marketplace connector with a small amount of custom mapping, added 30 percent contingency to cost and time, and proposed a one-branch pilot. Freed clerk time was earmarked for credit control, where overdue debtors were a known problem. It included three measures to review after three months. It was approved at the next management meeting.

## Practical next actions

1. Measure the time, frequency, error rate and delay of every manual transfer the integration would replace, for at least two weeks.
2. Estimate the cost of errors and delayed information, and label those figures clearly as estimates.
3. Lay out at least three options, including doing nothing with its cost projected forward for planned growth.
4. Count the full cost of each option, including internal time, training, monitoring and annual maintenance.
5. Add explicit contingency to costs and timelines and discount benefits that depend on behaviour change.
6. State what will happen to freed time and list the measures and review date you will use to check the result.
