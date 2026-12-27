---
hub: insights
record_id: INS-370
slug: how-to-measure-whether-a-new-system-is-actually-adopted
title: How to Measure Whether a New System Is Actually Adopted
description: Logins and licence counts cannot show whether a new system has replaced the old way of working. Use share of work, retention over months and the switch-off test instead.
lead: Logins and licence counts cannot show whether a new system has replaced the old way of working. Use share of work, retention over months and the switch-off test instead.
category: Systems Implementation
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Systems Implementation
sources:
  - https://static.googleusercontent.com/media/research.google.com/en//pubs/archive/36299.pdf | https://static.googleusercontent.com/media/research.google.com/en//pubs/archive/36299.pdf
  - Measuring digital take-up | https://www.gov.uk/service-manual/measuring-success/measuring-digital-take-up
related:
  - How to Measure System Adoption | /insights/how-to-measure-system-adoption/
  - When to Turn the Old System Off | /insights/when-to-turn-the-old-system-off/
  - What to Do When a New Platform Is Already Underperforming | /insights/what-to-do-when-a-new-platform-is-already-underperforming/
summary: Logins and licence counts cannot show whether a new system has replaced the old way of working. Use share of work, retention over months and the switch-off test instead.
layout: plain
---
A new system is actually adopted when the work it was meant to carry has moved into it and stays there after the launch support ends. Three measures show that: the share of all relevant transactions that now go through the new system rather than the old routes, whether the people who started using it are still using it months later, and whether the old spreadsheets, forms and groups can be switched off without anyone noticing. Login counts show none of these.

Most adoption reports are produced in the first month, when attention is highest. That is the least informative time to measure. The real test comes at three and six months, after the implementation partner has left and the champions have gone back to their day jobs.

## Why activity numbers flatter a new system

Researchers at Google made this point clearly in their paper on [measuring user experience at scale](https://static.googleusercontent.com/media/research.google.com/en//pubs/archive/36299.pdf), which introduced the HEART framework: Happiness, Engagement, Adoption, Retention and Task success. They found that a count of active users over a period gives no insight into how committed users are, and does not distinguish new users from returning ones. In a worst case, they note, the count could rise even with complete turnover of users from week to week. They also warn that raw counts rise as the user base grows and need to be normalised; ratios, percentages or averages per user are usually more useful.

Inside a business, the equivalent trap is the licence report. Forty licensed users who all logged in this month may include a team that logs in to look something up and then does the real work on paper.

## Measure 1: share of work, not number of users

The UK government's service manual on [measuring digital take-up](https://www.gov.uk/service-manual/measuring-success/measuring-digital-take-up) defines take-up as the percentage of people using a service online compared with other channels such as paper or telephone. You divide completed digital transactions by total transactions across all channels for the same period. The idea transfers directly to an internal system. For each type of work the system was meant to carry, count:

- the transactions completed in the new system, and
- all transactions of that type, from whatever source holds the full count.

For quotes, the full count might come from the accounting system's invoices. For service requests, it might be the call log plus the shared mailbox. For stock movements, it might be the delivery notes. The ratio is your take-up. A system with every licence active but 60% take-up still has a parallel process carrying four jobs in ten.

The GOV.UK guidance sets the baseline before launch and measures monthly, and counts transactions completed with someone else's help as digital. In a business, that means a job captured by the office on a technician's behalf still counts as in the system, but you should know how many of those there are, because a rising share is a sign the field app is not working for the field.

## Measure 2: retention after the launch support ends

The HEART paper separates Adoption, how many new users start using a product in a period, from Retention, how many users from one period are still using it in a later one. It notes that what counts as "using" can be defined as completing a key task, not just visiting, and that adoption and retention metrics are especially useful for new products and redesigns.

For a business system, define "using" as completing the core task the role exists to do in the system, not as logging in. Then track the people who were actively completing that task in the first month and check what share still are at three and six months. A drop around the time the project team leaves is common and tells you the system was being carried by support, not by its fit with the work.

## Measure 3: the switch-off test

The clearest proof of adoption is that the old way has stopped. List every tool the new system was meant to replace: spreadsheets, paper forms, WhatsApp groups, the old package. For each one, check when it was last updated and by whom. Then, with warning, make it read-only. If nobody objects within a month, that piece of work has moved. If someone does, they have just told you exactly what the new system is still missing. Our article on [why teams build their own trackers](/insights/why-teams-build-their-own-trackers/) explains what those side systems usually reveal.

## Use failure signals, not just success signals

The HEART authors suggest choosing signals that move only when the experience genuinely improves or worsens, and note that failure is sometimes easier to detect than success, for example abandoned tasks. Useful failure signals for a business system include records created and then deleted, the same customer captured twice, records entered days after the event, and spikes in "other" or "miscellaneous" in a status field. Each shows people fighting the system rather than working through it.

## An illustrative example

Consider a hypothetical East London, Eastern Cape, plumbing and maintenance firm that moved its job management onto a new platform. The supplier's dashboard showed all fourteen technicians active. Take-up, measured against invoices issued, was 71% in month one and 64% in month three. Retention of the core task, closing a job with photos in the app, fell from twelve technicians to seven over the same period. The switch-off test settled the question: when the office tried to retire the paper job card book, three technicians who handled multi-day insurance jobs objected, because the app could not hold more than one visit per job. The fix was a configuration change, and take-up passed 90% two months later. None of this was visible in the login figures.

## Report adoption in a form people can act on

Keep the report short: take-up for each type of work, retention of the core task at fixed checkpoints, and a list of old tools with their switch-off status. Break each figure down by team, because averages hide the one branch still on paper. Review it monthly for the first six months, then quarterly. Our guide on [measuring whether a workflow is improving](/insights/how-to-measure-whether-a-workflow-is-improving/) covers how to link these figures to outcomes such as turnaround time and errors. Related guidance is gathered on our [data, reporting and visibility](/topics/data-reporting-and-visibility/) topic page, and our [digital systems audit](/services/digital-systems-audit/) service includes an independent adoption check.

## Practical next actions

1. List the types of work the new system was meant to carry, and for each, find an independent source of the total count.
2. Calculate take-up for each type of work this month and set it as the baseline.
3. Define the core task for each role and record who was completing it in the system during the first month, so you can check retention at three and six months.
4. List every old tool the system was meant to replace, check when each was last updated, and schedule dated read-only switch-offs.
5. Track two or three failure signals, such as duplicate records and late entry, and review them by team each month.

## Common questions

### What take-up figure counts as adopted?

There is no universal threshold, so set a target for each type of work before launch and measure against it. What matters most is the trend and the reason for any gap, because the remaining share is work running through a parallel process.

### Why wait three to six months to judge adoption?

Early figures are lifted by launch attention, champions and partner support. Checking retention of the core task after that support has ended shows whether the system fits the work on ordinary days.

### Is it fair to switch off old tools if people still rely on them?

Give warning, make them read-only rather than deleting them, and treat any objection as a requirement to investigate. The aim is to find out what the new system is missing, not to force people into workarounds.
