---
hub: insights
record_id: INS-415
slug: how-to-reduce-single-points-of-failure-in-digital-operations
title: How to Reduce Single Points of Failure in Digital Operations
description: A single point of failure is anything whose loss stops a business flow on its own. How to find them by walking each critical flow, which ones hide in accounts, people and spreadsheets, and how to remove them in order.
lead: A single point of failure is anything whose loss stops a business flow on its own. How to find them by walking each critical flow, which ones hide in accounts, people and spreadsheets, and how to remove them in order.
category: Process Improvement
published_date: 2026-12-29
updated_date: 2026-12-29
eyebrow: Process Improvement
sources:
  - Architecture strategies for performing failure mode analysis - Microsoft Azure Well-Architected Framework | https://learn.microsoft.com/en-us/azure/well-architected/reliability/failure-mode-analysis
  - Design principles - Reliability Pillar | https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/design-principles.html
related:
  - How to Reduce Spreadsheet-Based Reconciliation | /insights/how-to-reduce-spreadsheet-based-reconciliation/
  - How to Reduce Unnecessary Approvals | /insights/how-to-reduce-unnecessary-approvals/
  - How to Reduce Service Delivery Variability | /insights/how-to-reduce-service-delivery-variability/
summary: A single point of failure is anything whose loss stops a business flow on its own. How to find them by walking each critical flow, which ones hide in accounts, people and spreadsheets, and how to remove them in order.
layout: plain
---
A single point of failure is any component whose failure, on its own, stops something important. In digital operations it is rarely a server. It is more often a personal login that authorises five integrations, a spreadsheet that three automations read, the one person who knows how month-end works, or the only internet connection in the office.

Single points of failure are dangerous precisely because they are invisible until they fail. Everything works, every day, until the day it does not. Reducing them is one of the highest-value reliability activities a smaller business can undertake, and most of the fixes are inexpensive.

## Find them by walking the flow

The most reliable way to find single points of failure is to trace each critical business flow step by step and ask, at each step, "what does this depend on, and is there only one of it?" Microsoft's Azure Well-Architected guidance on [failure mode analysis](https://learn.microsoft.com/en-us/azure/well-architected/reliability/failure-mode-analysis) describes the same method: identify critical flows, follow each one to identify its dependencies including third-party services, and evaluate how each component could fail and with what effect.

Take an order-to-cash flow as an example. A customer places an order on the website. The order syncs to the order system. Stock is updated. An invoice is created in accounting. Payment is collected. At each step, list the systems, connections, accounts, files, devices and people involved. Then mark anything that exists only once and has no tested alternative.

Our guide to [mapping the flow of information between business systems](/insights/how-to-map-the-flow-of-information-between-business-systems/) describes how to draw this out.

## Where single points of failure hide

In smaller businesses, the most common ones fall into a few groups.

### Accounts and credentials

- One administrator for a critical platform.
- Integrations authorised by an individual's personal account.
- Two-factor authentication tied to one person's phone with no recovery codes stored safely.
- A domain or DNS account registered to a former employee or contractor.

### People

- The only person who can run payroll, reconcile the bank or fix the main integration.
- A contractor who built the automations and holds the only documentation.

### Data and files

- A spreadsheet that sits in the middle of an automated chain.
- Critical records held only in one vendor's platform with no export.
- A shared folder whose path is hard-coded into several automations.

### Infrastructure

- One internet line.
- One device that runs a scheduled job or holds a licence dongle.
- Network equipment with no backup power.

### Vendors

- A single payment provider for all card transactions with no alternative.
- A niche integration tool that nobody else in the market supports.

## Rank them before fixing

You will usually find more single points of failure than you can fix at once. Rank them on two dimensions: how likely is this component to fail or become unavailable, and how much harm does it cause when it does? A personal account authorising payment integrations is both likely to become a problem, because people leave, and harmful. A single cloud vendor's regional outage may be harmful but is much less likely. The Azure guidance explicitly advises prioritising by severity and likelihood and not over-investing in rare failure modes.

## Fixes, roughly in order of value

1. **Accounts first.** Add a second administrator to every critical platform. Move integrations to business-owned service accounts. Store recovery codes securely. Transfer domains and DNS to a business account. These changes are cheap and remove some of the most likely failures.
2. **People next.** Train a backup person for each critical system and have them actually operate it under supervision. Document the steps they need. Our article on [why key-person dependency is a systems problem](/insights/key-person-dependency-is-a-systems-problem/) covers this.
3. **Data copies.** Export critical records regularly to a location you control and test restoring them.
4. **Remove fragile intermediaries.** Replace spreadsheets that carry critical data between automations with direct connections or a proper data store.
5. **Infrastructure spares.** Add a second internet connection and backup power for network and payment devices. Move scheduled jobs off individual desktops.
6. **Fallbacks for vendor failures.** Where a vendor outage would stop a critical flow, define a manual or alternative path, such as a second payment method.

The AWS reliability [design principles](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/design-principles.html) include testing recovery procedures, not just assuming they work. Apply that to every fix: a second administrator who has never logged in, or a backup that has never been restored, is not yet a removed single point of failure.

## Prevent new ones

Single points of failure reappear as the business changes. A new automation built with someone's personal login, a new hire who becomes the only expert in a tool, a new spreadsheet in the middle of a process. Add a short check to your change process: does this change create anything that exists only once and that a critical flow depends on? If yes, decide deliberately whether to accept it.

## A hypothetical example

Consider a hypothetical Rustenburg mining services company that walked its invoicing flow and found seven single points of failure, including the financial manager's personal account authorising the bank feed, a spreadsheet of rates read by the invoicing automation, and one person who knew how to correct failed syncs. Over six weeks it moved the bank feed to a service account, moved the rates into the accounting system, trained a second staff member and documented the correction steps. When the financial manager went on extended leave later that year, invoicing continued without interruption.

This kind of work is central to [digital operations improvement](/services/digital-operations-improvement/). For broader context, see our [resilience and key-person risk](/topics/resilience-and-key-person-risk/) topic.

## Practical next actions

1. Choose your two or three most critical business flows and walk each one step by step.
2. At each step, list the systems, accounts, files, devices, vendors and people involved, and mark anything that exists only once.
3. Rank the single points of failure by likelihood and harm.
4. Fix account-related ones first: second administrators, service accounts, stored recovery codes and business-owned domains.
5. Train and test backup people, data restores and infrastructure spares.
6. Add a question to your change process asking whether a change creates a new single point of failure.

## Common questions

### What is a single point of failure?

It is any component, account, person or resource whose failure alone stops an important business flow, because there is no tested alternative.

### Can we eliminate all single points of failure?

Not economically. The aim is to remove the likely and harmful ones and to have fallbacks for the rest, accepting that rare failures may still cause disruption.

### How often should we look for them?

Do a full walk-through of critical flows once a year and check for new ones whenever a significant change is made.
