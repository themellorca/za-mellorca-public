---
hub: impact
record_id: CPS-240
slug: moving-to-cloud-without-long-term-operating-cost-comparison-cloud-not-automatically-cheaper-risk
title: Cloud Is Not Automatically Cheaper: The Cost of Moving Without a Long-Term Comparison
description: Many migrations are approved on a one-year comparison or a reseller's headline. Always-on workloads, growing storage, data transfer and a dollar-priced bill can make cloud cost more than the servers it replaced.
lead: Many migrations are approved on a one-year comparison or a reseller's headline. Always-on workloads, growing storage, data transfer and a dollar-priced bill can make cloud cost more than the servers it replaced.
category: Cloud and Infrastructure
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Cloud and Infrastructure
commercial_domain: Cloud and Infrastructure
primary_pain: Moving workloads to the cloud on the assumption that it will be cheaper, without a multi-year, workload-by-workload cost comparison
primary_cost_mechanism: Higher lifetime cost for always-on workloads, storage and data transfer growth, exchange-rate exposure on dollar-priced services, unbudgeted management effort, and decisions that are hard to reverse once on-site capacity is gone
sources:
  - Business Case in Azure Catalyst - Azure Catalyst | https://learn.microsoft.com/en-us/azure/migrate/concepts-business-case-calculation
  - Cost Optimization Pillar - AWS Well-Architected Framework - Cost Optimization Pillar | https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/welcome.html
  - The Cost of Cloud, a Trillion Dollar Paradox - Andreessen Horowitz | https://a16z.com/the-cost-of-cloud-a-trillion-dollar-paradox/
related:
  - Premium Cloud Tiers for Modest Workloads: The Cost of Overengineering | /impact/premium-cloud-services-workloads-that-do-not-need-them-overengineering-cost/
  - Paying Twice for Hosting: The Cost of Duplicated Environments | /impact/duplicated-hosting-environments-consolidation-infrastructure-cost/
  - Paying All Year for the Busiest Week: The Cost of Infrastructure Sized for Peaks | /impact/infrastructure-sized-for-rare-peak-demand-all-year-unused-capacity-cost/
summary: Many migrations are approved on a one-year comparison or a reseller's headline. Always-on workloads, growing storage, data transfer and a dollar-priced bill can make cloud cost more than the servers it replaced.
layout: plain
---
## The decision that was made on a slide

A Johannesburg engineering consultancy ran its project files, accounting database and design licensing server on two ageing physical servers in a back room. When one server's warranty expired, a reseller presented a migration proposal with a single headline: move everything to the cloud and stop buying hardware. The board agreed in one meeting. Nobody built a five-year comparison. Eighteen months later, the monthly cloud invoice was running at more than double the reseller's estimate, driven by large design files stored in premium storage, virtual machines left running around the clock for software that was only used in office hours, and data transfer charges every time a project archive was downloaded. The servers had been sold, the back room converted into a meeting space, and reversing the decision was no longer realistic.

Moving to the cloud was not the mistake. Making the move on the assumption that it would be cheaper, without comparing what the business would actually pay over the life of the decision, was.

## Why cloud gets treated as automatically cheaper

The belief has real foundations. Cloud removes large upfront hardware purchases, shifts spending from capital to operating budgets, avoids the cost of a server room and its power and cooling, and allows capacity to grow without a procurement cycle. For many smaller businesses with uneven workloads, it genuinely does reduce cost. The problem is that these advantages are often presented as if they apply to every workload, at every size, forever.

Several things push decisions in that direction:

- proposals compare the cost of new on-site hardware with the first year of cloud fees, not five years of each;
- the cost of running cloud services well, including monitoring, backup, security tooling and someone to manage spend, is left out;
- usage-based charges such as storage growth and data transfer are estimated optimistically or not at all;
- exchange-rate movements are ignored, although most cloud services are priced in US dollars;
- the people recommending the move are often paid on the migration itself.

## What a proper comparison includes

The major providers' own tools show how many cost categories a fair comparison involves. Microsoft's guidance on [building a migration business case](https://learn.microsoft.com/en-us/azure/migrate/concepts-business-case-calculation) compares on-premises and cloud costs across compute, storage, network, security, facilities, labour and management, and presents year-over-year cash flow rather than a single snapshot. It even documents the assumptions behind each line, such as hardware depreciation periods and administrator workload. A small business does not need that tool, but it does need the same discipline: every category, over several years, with assumptions written down.

The AWS Well-Architected [cost optimisation guidance](https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/welcome.html) makes a related point about what happens after the move. It describes cloud financial management as planning and steering spend rather than reading the bill after the fact, and stresses expenditure awareness, matching resources to real demand and continuous optimisation. In other words, cloud costs are not fixed by the migration decision. They depend on how the environment is designed and managed every month afterwards.

## How the assumption becomes money

The figures below are illustrative, for a business of around 30 staff.

### Always-on workloads priced by the hour

A server workload that runs 24 hours a day, every day, at steady load is the case where cloud pricing is least forgiving. If an on-site server cost R120,000 to buy and roughly R25,000 a year to maintain, its five-year cost is about R245,000. An equivalent cloud virtual machine with storage and backup at R7,500 a month costs R450,000 over the same period, before data transfer. Commitment discounts and right-sizing can narrow that gap considerably, but only if someone plans for them.

### Storage and data transfer growth

Design files, video, scanned documents and backups grow every year. Storage that seemed cheap at migration can become the largest line on the bill, and charges for moving data out of the cloud are easy to overlook until staff start downloading archives regularly.

### Currency exposure

A dollar-priced bill that was affordable at one exchange rate can rise by 10 to 15 percent in a year without any change in usage. On-site hardware, once bought, is not exposed in the same way.

### Management effort that was never budgeted

Someone has to watch spend, apply discounts, remove idle resources and review architecture. If nobody does, waste accumulates, as described in [unused cloud resources](/impact/unused-cloud-resources-financial-waste/) and [cloud costs rising without explanation](/impact/cloud-costs-rising-without-explanation/).

## Scale changes the answer

The question is not only whether cloud is cheaper today but whether it remains so as the business grows. Andreessen Horowitz's analysis, [The Cost of Cloud, a Trillion-Dollar Paradox](https://a16z.com/the-cost-of-cloud-a-trillion-dollar-paradox/), argues that the cloud's benefits are greatest early in a company's growth and that at scale its costs can weigh heavily on margins. It describes cases where large, steady workloads were moved off public cloud with substantial savings, while stopping short of recommending wholesale repatriation and stressing that the answer varies by company. The scale of those companies is far beyond a South African mid-sized business, but the principle holds at any size: steady, predictable workloads and fast-growing data deserve a separate calculation from spiky, variable ones.

## The commercial trigger point

The right moment to run the comparison is before the migration is approved, typically when hardware warranties end or a major software upgrade is due. The second-best moment is at the first cloud contract or commitment renewal, when the actual usage data from a year of running is available. A business that has already migrated should treat that renewal as a chance to test whether the original assumption held. For businesses that moved without redesigning, the related problem is covered in [cloud migration without redesign](/impact/cloud-migration-without-redesign-old-infrastructure-patterns-cost/).

## What a sound cloud decision looks like

A sound decision compares at least five years of total cost for each major workload, on-site and in the cloud, using the same categories on both sides. It separates steady workloads from variable ones and considers a hybrid answer where it makes sense. It includes management effort, backup, security, data transfer and currency sensitivity. It sets a budget with alerts from day one and names a person responsible for reviewing spend monthly. And it records the assumptions so that, a year later, the business can see whether reality matched the plan.

## Practical next actions

1. **List each workload separately.** Note whether it runs all day, only in office hours or only occasionally, and how fast its data grows.
2. **Build a five-year cost for each option.** Include hardware, licences, power, support, backup, security, management time, storage growth and data transfer.
3. **Test currency sensitivity.** Recalculate the cloud figures at an exchange rate 15 percent weaker than today.
4. **Ask any reseller to show their assumptions in writing.** Compare their estimate with the provider's own pricing calculator.
5. **Set budgets and alerts before the first workload moves.** See [cloud spending without budgets or alerts](/impact/cloud-spending-no-budgets-alerts-unexpected-consumption-financial-risk/) for why this matters.
6. **Review actual against estimate after twelve months.** Use the result to adjust commitments, sizing or the placement of steady workloads.

## Bottom line

Cloud can lower cost, raise it or simply move it to a different budget line. The difference is decided by workload shape, data growth, currency and management discipline, not by the word "cloud". A business that compares the long-term numbers before moving keeps the benefits and avoids paying a permanent premium for an assumption.
