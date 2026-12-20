---
hub: impact
record_id: CPS-167
slug: critical-suppliers-unproven-continuity-arrangements-supplier-downtime-becomes-your-downtime-cost
title: Critical Suppliers With Untested Continuity Plans: When Their Outage Becomes Yours
description: A business can invest in its own backup power, internet failover and recovery plan and still stop trading when a payroll bureau, hosting partner or payment provider goes down with no working fallback.
lead: A business can invest in its own backup power, internet failover and recovery plan and still stop trading when a payroll bureau, hosting partner or payment provider goes down with no working fallback.
category: Business Continuity
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Business Continuity
commercial_domain: Business Continuity
primary_pain: Critical suppliers are relied on daily but nobody has confirmed, in writing or by test evidence, that they can keep delivering during a disruption
primary_cost_mechanism: Lost trading days and margin when a supplier fails, manual workarounds and reconciliation labour, penalties and obligations the business still carries, and weak contractual recourse capped at a fraction of the loss
sources:
  - I. Understand the risks | https://www.ncsc.gov.uk/collection/supply-chain-security/principles-supply-chain-security/understand-the-risks
  - III. Check your arrangements | https://www.ncsc.gov.uk/collection/supply-chain-security/principles-supply-chain-security/check-your-arrangements
related:
  - One backup method, no fallback: The financial cost of a single point of recovery | /impact/single-backup-method-no-recovery-fallback-cost/
  - When phones, email and payments all go down together: The cost of no fallback | /impact/no-alternative-communication-method-during-internet-outage-revenue-cost/
  - A Recovery Plan That Depends on One Person Is Not a Plan | /impact/recovery-plan-depends-on-one-employee-unavailable-person-financial-risk/
summary: A business can invest in its own backup power, internet failover and recovery plan and still stop trading when a payroll bureau, hosting partner or payment provider goes down with no working fallback.
layout: plain
---
## The payroll run that depended on someone else's server room

A Durban logistics business outsourced its payroll and time-and-attendance system to a specialist bureau. The arrangement worked well for six years. The bureau's sales pack mentioned "full disaster recovery", and nobody at the logistics firm ever asked what that meant. In the last week of the month, the bureau's hosting provider suffered a storage failure. The bureau's recovery site existed on paper, but its most recent copy of client data was nine days old and nobody there had rehearsed switching over. Drivers and warehouse staff were paid three days late, on estimated figures, and the finance team spent the following fortnight correcting overpayments and underpayments by hand.

The logistics firm had its own backup power, its own redundant internet line and a written recovery plan. None of it helped, because the system that failed was not theirs. Their continuity was only ever as strong as the weakest supplier they could not work without.

## Why supplier continuity is taken on trust

Most smaller businesses check a supplier's price, features and references before signing. Very few ask a critical supplier to show how it will keep delivering when something goes wrong, and fewer still ask for evidence that the plan has been tested. The reasons are understandable:

- **It feels like the supplier's problem.** If the supplier is a larger company, owners assume it must have resilience covered.
- **Contracts are signed on standard terms.** Service descriptions mention uptime and support hours, but continuity commitments are vague or absent.
- **Nobody owns the question.** Finance negotiates the price, operations uses the service and IT, if it exists, looks after internal systems. The supplier's resilience falls between them.
- **Asking feels awkward.** Requesting a recovery test report from a long-standing supplier can seem like a vote of no confidence.

The result is that a business can invest carefully in its own resilience while leaving its most important dependencies completely unexamined. An earlier piece on [choosing critical suppliers without a dependency check](/impact/critical-suppliers-chosen-without-dependency-check-vendor-failure-cost/) covers the selection decision. This article is about what happens afterwards: the supplier is already embedded, and nobody has confirmed that its continuity arrangements would actually work.

## Not all suppliers deserve the same scrutiny

The UK National Cyber Security Centre's supply chain guidance on [understanding supplier risks](https://www.ncsc.gov.uk/collection/supply-chain-security/principles-supply-chain-security/understand-the-risks) recommends grouping suppliers into risk profiles, using factors such as the impact on your operations of any loss, damage or disruption. It distinguishes basic commodities, such as stationery or cleaning, from critical services or products that need a different approach. That principle applies directly to continuity. A small business does not need detailed assurance from every vendor. It needs it from the handful whose failure would stop trading within a day: payment processing, payroll, the line-of-business system, hosting, telecoms, key logistics partners and, increasingly, the managed IT provider that holds the keys to everything else.

## How supplier downtime becomes your cost

The figures below are illustrative. They show the mechanism, not a benchmark for any particular business.

### Lost trading time

Suppose an online retailer earns an average of R40,000 in gross margin per trading day, and its e-commerce platform's hosting partner is unavailable for two business days with no failover. The direct margin lost is about R80,000 before counting any customers who shop elsewhere and do not come back. If the business has never estimated its [hourly cost of downtime](/impact/not-knowing-hourly-cost-of-downtime/), it cannot judge whether a supplier's recovery promises are adequate.

### Workarounds and rework

When a supplier fails, staff improvise. Orders are taken on paper, payments are captured in spreadsheets and records are re-keyed once the system returns. In the payroll example, two finance staff spent roughly 60 hours reconciling and correcting. At a loaded cost of R350 an hour, that is R21,000 of labour that produced nothing new.

### Penalties and obligations you still carry

Your customers, landlords, lenders and regulators hold you responsible, not your supplier. Late salary payments, missed delivery windows or late statutory submissions carry their own consequences, regardless of whose server failed.

### Weak recourse

Standard supplier terms commonly cap liability at a few months of fees and exclude indirect losses. A R6,000-a-month service that causes R150,000 of disruption may offer a credit worth a fraction of one month's fee. Without a contractual continuity commitment, the business absorbs almost the whole loss.

## Secondary consequences

Repeated supplier outages erode staff confidence and encourage shadow workarounds that persist long after the incident. Customers notice when a business cannot say when service will be restored. And because the root cause sits outside the business, the post-incident review is often skipped altogether, so the same exposure remains in place for the next failure.

## The commercial trigger point

The usual trigger is a first serious supplier outage, a supplier being acquired or restructured, or a large customer asking for evidence of your own continuity arrangements, including those of your key suppliers. Each of these exposes the gap. The cheaper moment to act is at contract renewal, when the business still has negotiating leverage and can ask for commitments as a condition of continuing.

## What proven continuity looks like

The NCSC's guidance on [checking supplier arrangements](https://www.ncsc.gov.uk/collection/supply-chain-security/principles-supply-chain-security/check-your-arrangements) recommends building assurance activities into supplier management: a right to audit where practical, external certifications or audits where justified, key performance indicators, and acting on what reviews find. For continuity, that translates into a short set of expectations for each critical supplier:

- a written description of how the service continues if its primary site, platform or key staff are unavailable;
- stated recovery time and recovery point commitments, in the contract rather than the brochure;
- evidence of a recent recovery test, even a summary letter, and the date of the next one;
- a named escalation contact and an agreed way of notifying you during an incident;
- a clear route to export your data if the supplier fails permanently.

Alongside this, the business keeps its own fallback for each critical supplier: what staff do in the first four hours, who decides when to switch to manual processes, and how records are caught up afterwards. This should sit within your own [written recovery plan](/impact/no-written-business-recovery-plan-improvising-during-crisis-financial-cost/) and be included when you [practise outage scenarios](/impact/never-practising-technology-outage-operations-confusion-prolonged-interruption-cost/).

## Practical next actions

1. **List the suppliers you cannot trade without.** Limit it to those whose failure would stop sales, payments, payroll or delivery within one business day.
2. **Estimate the daily cost of each one failing.** Use margin lost, overtime and penalties. Rough numbers are enough to rank them.
3. **Ask each critical supplier four questions in writing.** How do you continue if your main platform fails, how quickly, with how much data loss, and when did you last test it?
4. **Move continuity commitments into the contract at renewal.** Include recovery targets, incident notification and data export rights.
5. **Write a four-hour fallback for each critical supplier.** Name who decides to switch to manual processes and how records will be reconciled.
6. **Review once a year.** Re-ask the questions, record the answers and note any supplier whose response has weakened.

## Bottom line

A business that depends on a supplier has borrowed that supplier's resilience without seeing it. Asking for evidence costs a few emails and a firmer renewal conversation. Not asking leaves the cost of the supplier's worst day sitting, unpriced, on your own balance sheet.
