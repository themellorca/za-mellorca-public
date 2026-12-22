---
hub: impact
record_id: CPS-248
slug: hosting-contracts-not-reviewed-as-business-changes-legacy-pricing-unsuitable-service-levels-cost
title: Hosting Contracts Left Unreviewed: Paying Old Prices for the Wrong Service Levels
description: A hosting agreement signed years ago keeps renewing with annual increases while the business outgrows it. The result is legacy pricing, overage charges and support or recovery terms that no longer match how the business operates.
lead: A hosting agreement signed years ago keeps renewing with annual increases while the business outgrows it. The result is legacy pricing, overage charges and support or recovery terms that no longer match how the business operates.
category: Digital Infrastructure
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Digital Infrastructure
commercial_domain: Digital Infrastructure
primary_pain: Hosting and infrastructure contracts renew year after year without being compared with the business's current size, usage, risk and market alternatives
primary_cost_mechanism: Escalated legacy prices above current market rates, recurring overage and call-out charges, payments for unused services, and uncovered business losses because support, recovery and service credit terms no longer match the business's dependence on its systems
sources:
  - Amazon Compute Service Level Agreement | https://aws.amazon.com/compute/sla/
  - What are Azure Reservations? - Microsoft Cost Management | https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/save-compute-costs-reservations
related:
  - Unread Connectivity Contracts: Paying for Lines That No Longer Fit | /impact/connectivity-contracts-not-reviewed-performance-redundancy-price-cost/
  - Automatic software renewals: The cost of paying for yesterday's requirements | /impact/automatic-software-renewals-without-value-review-cost/
  - Buying Servers on a Supplier's Say-So: The Cost of Unmeasured Capacity | /impact/infrastructure-bought-on-vendor-recommendation-without-measuring-demand-unnecessary-capacity-cost/
summary: A hosting agreement signed years ago keeps renewing with annual increases while the business outgrows it. The result is legacy pricing, overage charges and support or recovery terms that no longer match how the business operates.
layout: plain
---
## A contract signed for a different business

An engineering consultancy in Port Elizabeth signed a hosting agreement in 2019, when it had twelve staff, one office and a project database that nobody outside the building used. The agreement covered two dedicated servers, a fixed bandwidth allowance, backups to the same data centre and office-hours support. It renewed automatically every year with an inflation increase. By 2026 the firm has forty staff across three offices, half of them working from site or from home, and clients log in to a project portal at all hours. The hosting arrangement has not changed. The firm pays a 2019 price, plus seven years of escalations, for a 2019 service level, and has been paying separate invoices for extra bandwidth and after-hours call-outs that a modern plan would include.

Nobody decided to keep the old contract. It simply never came up for review, because it never stopped working.

## How hosting contracts drift away from the business

A hosting or infrastructure contract is a snapshot of what the business needed, and what the market offered, on the day it was signed. Both change. Common signs of drift include:

- Prices based on hardware generations or bandwidth rates that the market has since moved past.
- Fixed allowances that the business now routinely exceeds, generating overage charges.
- Support hours that no longer match when the business operates.
- Backup and recovery terms that do not meet what the business now promises its own clients.
- Services the business no longer uses, still listed on the invoice.
- Automatic renewals and annual escalations that nobody has checked against current alternatives.

## The fine print that matters more as you grow

Two features of modern hosting agreements show why a periodic review pays off.

The first is how service levels actually work. Amazon's [Amazon Compute service level agreement](https://aws.amazon.com/compute/sla/) is a useful public example. It sets monthly uptime commitments and offers service credits, as a percentage of the bill, when they are missed. To receive a credit, the customer must open a support case with specific evidence by the end of the second billing cycle after the incident, and the credits are described as the customer's sole and exclusive remedy for unavailability. In other words, the agreement refunds part of the hosting fee; it does not compensate the business for lost sales or staff time. A business whose dependence on its hosted systems has grown since signing may find that its contract was never designed to carry that risk, and that it has not been claiming the credits it was entitled to.

The second is how pricing commitments work. Microsoft's documentation on [Azure Reservations](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/save-compute-costs-reservations) explains that committing to one-year or three-year plans can reduce resource costs by up to 72% compared with pay-as-you-go prices, with the discount applied automatically to matching usage, and that reservations can be exchanged or, within limits, refunded. Discounts of that kind are only valuable when the commitment matches steady, predictable usage. A business still on flexible pricing for a workload that has run unchanged for years may be overpaying; one locked into a long commitment for a workload it has since moved elsewhere may be paying for nothing. Either way, the right answer changes over time and needs to be checked.

## How unreviewed contracts become cost

The figures below are illustrative.

### Legacy pricing

If the consultancy's hosting started at R14,000 a month and has escalated by 6% a year for seven years, it now costs about R21,000 a month. If a current equivalent service, sized to today's needs, costs R15,000, the gap is R72,000 a year.

### Overage and add-on charges

Fixed bandwidth or storage allowances set years ago are now exceeded most months. Add after-hours call-outs that a modern plan would include, and an extra R3,000 to R5,000 a month is common, or R36,000 to R60,000 a year.

### Unsuitable service levels

The less visible cost is risk. Office-hours support for a portal that clients use at night means overnight problems wait until morning. Backups kept in the same data centre may not survive a site-level incident. When an outage does occur, service credits cover a fraction of the monthly fee, while the business absorbs the rest of the impact.

### Paying for things no longer used

Old servers, IP addresses, licences and add-ons remain on invoices long after the workloads they supported have moved. Related patterns are covered in [supplier contracts renewing without review](/impact/supplier-contracts-renewing-without-review/) and [vendor price increases accepted without usage review](/impact/vendor-price-increases-accepted-without-usage-review-compounding-renewal-cost/).

## Why contracts are not reviewed

Hosting is treated as a utility. The invoice arrives, finance pays it, and nobody owns the question of whether it is still the right arrangement. Reviewing a technical contract requires someone who understands both the business's current needs and the market, and that person is rarely in-house. Switching providers feels risky and disruptive, so even when a review identifies savings, inertia wins. And renewal notice periods are often short and buried in the original agreement, so the window to renegotiate passes unnoticed.

## What a regular review looks like

A business that keeps its hosting fit for purpose sets a calendar reminder well before each renewal and notice deadline, and once a year compares four things: what it pays, what it uses, what it now needs, and what the market offers.

- **Cost:** total spend over the last twelve months, including overages and call-outs, not just the base fee.
- **Usage:** measured use of each service, and anything paid for but idle.
- **Requirements:** current availability, support hours, backup and recovery needs, data location and security obligations, including the expectations of key clients.
- **Market:** at least two alternative quotes or plan options, including the current provider's own newer plans.

The outcome is not always a change of provider. Often the existing provider will move the business to a current plan, remove unused items or adjust terms when shown the evidence. A [digital systems audit](/services/digital-systems-audit/) can produce this comparison, and the financial side of technology contracts is part of the [finance and revenue operations](/topics/finance-and-revenue-operations/) topic.

## The commercial trigger point

The clearest trigger is the next renewal or notice date: once it passes, the business may be committed for another year. Other triggers include significant growth, a new office, a shift to remote work, a key client asking about uptime or data protection, or an outage that revealed the support terms were not what everyone assumed.

## Practical next actions

1. **Find every hosting agreement.** List each contract with its start date, term, renewal date, notice period and escalation clause.
2. **Add up the true cost.** Total the last twelve months of invoices, including overages, add-ons and call-outs.
3. **Compare use with what you pay for.** Identify servers, services and allowances that are idle or consistently exceeded.
4. **Restate your requirements.** Write down current needs for availability, support hours, backups and recovery, and data location.
5. **Check your service credits.** Read how credits are claimed, and whether any recent incidents qualified.
6. **Get comparisons before the notice date.** Ask your current provider and at least one alternative to quote against your restated requirements.

## Common questions

### How often should hosting contracts be reviewed?

At least once a year and before every renewal notice date, and also whenever the business changes significantly. A short review each year is far less work than an emergency renegotiation.

### Do service credits compensate us for an outage?

Usually only partly. Credits are typically a percentage of the hosting fee and must be claimed within a set period, so they rarely cover lost sales or staff time.

### Is switching provider worth the disruption?

Sometimes, but not always. Often the best result is a better plan with the current provider, and evidence of alternatives is what makes that conversation productive.
