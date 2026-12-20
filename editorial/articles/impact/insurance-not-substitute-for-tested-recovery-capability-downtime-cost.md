---
hub: impact
record_id: CPS-174
slug: insurance-not-substitute-for-tested-recovery-capability-downtime-cost
title: Insurance pays later, downtime costs now: Why cover is not a recovery plan
description: Some owners treat a cyber or business interruption policy as their recovery strategy. Insurance can reimburse certain losses, but it cannot restore systems, keep customers or shorten an outage on the day it happens.
lead: Some owners treat a cyber or business interruption policy as their recovery strategy. Insurance can reimburse certain losses, but it cannot restore systems, keep customers or shorten an outage on the day it happens.
category: Business Continuity
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Business Continuity
commercial_domain: Business Continuity
primary_pain: The business relies on cyber or business interruption insurance as its recovery strategy instead of maintaining a tested ability to restore operations
primary_cost_mechanism: Uninsured losses from exclusions, waiting periods and limits, prolonged downtime while claims are assessed, customer attrition that insurance cannot reverse, cash-flow strain before payouts, and higher premiums or reduced cover after a claim
sources:
  - Understanding cyber insurance policies | https://www.ncsc.gov.uk/guidance/cyber-insurance-guidance
  - Business Continuity Plan (BCP) - Disaster Recovery of Workloads on AWS: Recovery in the Cloud | https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html
related:
  - A Recovery Plan That Depends on One Person Is Not a Plan | /impact/recovery-plan-depends-on-one-employee-unavailable-person-financial-risk/
  - How long until we are back? The cost of not knowing your recovery time | /impact/not-knowing-recovery-time-after-major-outage-unplanned-downtime-cost/
  - When phones, email and payments all go down together: The cost of no fallback | /impact/no-alternative-communication-method-during-internet-outage-revenue-cost/
summary: Some owners treat a cyber or business interruption policy as their recovery strategy. Insurance can reimburse certain losses, but it cannot restore systems, keep customers or shorten an outage on the day it happens.
layout: plain
---
## The claim that did not reopen the shop

A specialist retailer in Durban North bought a cyber insurance policy after hearing about ransomware attacks on similar businesses. The owner felt the risk was handled. A year later, an attack encrypted the point-of-sale server and the online store's order database. The insurer's incident line responded quickly and appointed a forensic firm. But the backups had not been tested and turned out to be incomplete. Rebuilding took nine days. The policy's business interruption cover had a waiting period, and part of the loss fell outside what the policy covered. The claim eventually paid a portion of the costs. It did not bring back the customers who had switched to a competitor during the outage.

Insurance did what insurance does. It shared part of the financial loss. What it could not do was restore the business quickly, because that depended on preparation the retailer had not made.

## What insurance is designed to do

The UK National Cyber Security Centre's guidance on [understanding cyber insurance policies](https://www.ncsc.gov.uk/guidance/cyber-insurance-guidance) sets out the questions owners should ask. It distinguishes first-party cover for your own losses from third-party cover for claims made against you, and it warns that excluded losses are not paid. It advises checking business interruption cover for the triggering events, the waiting period and the indemnity period, and notes that losses from scams or fraud may need separate crime insurance. It also points out that many policies include useful support services, such as incident hotlines, forensic investigation, legal and public relations help.

Those services are valuable. But reading a policy this way makes one thing clear: insurance is a financial instrument with conditions, limits and timing. It is not a recovery capability.

## The gap between cover and recovery

Recovery is operational. It depends on backups that work, people who know what to do, an agreed order for restoring systems and credentials that can be reached. The AWS whitepaper on [business continuity planning](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html) describes how a business impact analysis should quantify the impact of disruption and determine how quickly each system needs to be available and how much data loss can be tolerated. It also notes that the cost of recovery should be weighed against the cost of the failure. That analysis is exactly what an insurance-only strategy skips.

Without it, the business does not know its recovery time, does not know whether its backups would restore, and does not know what the outage would cost per day. A policy cannot answer any of those questions on the day of an incident.

## How the gap becomes cost

The figures below are illustrative.

### Losses the policy does not pay

Exclusions, sub-limits, waiting periods and deductibles mean part of the loss usually stays with the business. If a policy has a 12-hour waiting period and the business loses R50,000 a day, the first half-day is uninsured before any other limit applies.

### Time that cannot be bought back

A payout months later does not shorten the outage. Every day of downtime risks customers who do not return, staff who lose confidence and contracts that are cancelled. The daily value at stake is the subject of [not knowing the hourly cost of downtime](/impact/not-knowing-hourly-cost-of-downtime/).

### Cash flow before the claim settles

Recovery costs, emergency equipment and overtime are paid now. Claims take time to assess and settle. A business with thin reserves can face a cash squeeze even if the claim is eventually successful.

### Higher premiums and harder renewals

After a claim, insurers may raise premiums, add conditions or ask for evidence of controls such as tested backups. A business that invested in recovery capability is usually in a stronger position at renewal.

## Why the misconception persists

Buying a policy is a single, visible action with a clear price. Building recovery capability is ongoing work with less obvious results. Owners who see cybersecurity as an IT issue, as discussed in [cybersecurity treated as an IT problem](/impact/cybersecurity-treated-as-it-problem-not-business-risk-operations-revenue-cost/), often see insurance as the business-level answer. And because untested backups look fine until they are needed, as described in [backups that are never tested](/impact/backups-never-tested-restore-financial-cost/), the weakness stays hidden.

## What better looks like

A well-prepared business treats insurance and recovery as complementary. It knows its critical systems, its recovery targets and its daily cost of downtime. Backups are tested. A short recovery plan exists and has been walked through. The insurance policy is read alongside that plan: the business knows what is covered, what is excluded, what the waiting period is and which support services it can call on. It uses the insurer's incident line as part of its response, not as the whole response. An independent [digital systems audit](/services/digital-systems-audit/) is a practical way to establish where recovery capability actually stands, and the subject belongs in wider [resilience and key-person risk](/topics/resilience-and-key-person-risk/) planning.

## Practical next actions

1. **Read the policy with a recovery lens.** Note the triggering events, waiting period, indemnity period, exclusions and support services, and ask your broker to explain anything unclear.
2. **Estimate your daily cost of downtime.** Compare it with what the policy would actually pay and when.
3. **Test a restore of your most critical system.** Confirm that backups work and record how long it takes.
4. **Write or update a short recovery plan.** Include who to call, the restore order and how to contact the insurer's incident line.
5. **Close the gaps the policy will not cover.** Prioritise the steps that shorten downtime, since time is what insurance cannot buy back.
6. **Review both every year.** Align policy renewal with a review of recovery capability.

## Common questions

### Is cyber insurance worth having if we have good backups?

It can be, because it may cover costs such as forensic investigation, legal advice and third-party claims that backups do not address. The two work best together rather than as alternatives.

### Will our insurer restore our systems for us?

Some policies give access to incident response specialists, but restoring systems still depends on your backups, documentation and access. Check exactly what support the policy includes.

### Can good recovery capability help at renewal?

Often, yes. Insurers commonly ask about controls such as backups and recovery planning, and being able to show tested capability can put the business in a stronger position.

Insurance can soften the financial blow of an incident. Only a tested recovery capability can shorten the outage itself, and on the day it happens, time is usually the larger cost.
