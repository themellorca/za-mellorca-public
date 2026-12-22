---
hub: impact
record_id: CPS-246
slug: infrastructure-bought-on-vendor-recommendation-without-measuring-demand-unnecessary-capacity-cost
title: Buying Servers on a Supplier's Say-So: The Cost of Unmeasured Capacity
description: Servers, storage and hosting plans are often sized from rules of thumb in a supplier's quote rather than from what the business actually uses. Years of capital, licences and support are then spent on capacity that sits idle.
lead: Servers, storage and hosting plans are often sized from rules of thumb in a supplier's quote rather than from what the business actually uses. Years of capital, licences and support are then spent on capacity that sits idle.
category: Digital Infrastructure
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Digital Infrastructure
commercial_domain: Digital Infrastructure
primary_pain: Servers, storage and hosting plans are bought according to supplier recommendations and rules of thumb, without measuring how much capacity the business actually uses
primary_cost_mechanism: Capital tied up in idle equipment, support, licensing, backup and power costs that scale with oversized specifications, monthly cloud charges for larger sizes than needed, and lock-in that delays cheaper alternatives
sources:
  - What is AWS Compute Optimizer? - AWS Compute Optimizer | https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html
  - Optimize virtual machine (VM) or virtual machine scale set (VMSS) spend by resizing or shutting down underutilized instances - Azure Advisor | https://learn.microsoft.com/en-us/azure/advisor/advisor-cost-recommendations
related:
  - Automatic software renewals: The cost of paying for yesterday's requirements | /impact/automatic-software-renewals-without-value-review-cost/
  - Is Owning Your Servers Really Cheaper? The Cost of Never Comparing | /impact/on-premises-ownership-assumed-cheaper-no-cost-comparison-financial-risk/
  - Infrastructure Only One Supplier Understands: The Cost of Dependency | /impact/infrastructure-only-one-supplier-understands-dependency-negotiating-power-cost/
summary: Servers, storage and hosting plans are often sized from rules of thumb in a supplier's quote rather than from what the business actually uses. Years of capital, licences and support are then spent on capacity that sits idle.
layout: plain
---
## A quote built on a guess

A property management firm in Durban is replacing its ageing office server. Three suppliers are asked to quote. The winning proposal recommends two new servers, a storage unit with 20 terabytes of space, a premium backup appliance and a five-year support contract, for a little under R600,000. The supplier's engineer spent an hour on site, asked how many staff there were and how fast the business expected to grow, and sized everything "with headroom for the future". Nobody measured how much processing, memory or storage the old server was actually using. Two years later the new servers are running at under 10% of their capacity, the storage is less than a fifth full, and the firm has moved its email and most of its documents to a cloud subscription anyway.

The supplier did nothing dishonest. It recommended what it would be comfortable supporting, with a generous margin so that it would never be blamed for poor performance. The firm had no measurements of its own to test that recommendation against.

## Why vendor recommendations lean large

Infrastructure suppliers, resellers and even internal IT staff have understandable reasons to oversize:

- An undersized system generates complaints and support calls; an oversized one generates none.
- Revenue and commission usually rise with the size of the order.
- Sizing is often based on rules of thumb such as users, branches or "expected growth" rather than observed demand.
- Specifications are frequently copied from a previous, larger customer or from the manufacturer's reference design.
- Nobody involved is accountable for the utilisation of the equipment after it is installed.

The buyer is the only party with a direct interest in matching capacity to demand, and the buyer is usually the party with the least information.

## Measuring is the norm in the cloud, and possible everywhere

The large cloud platforms build measured sizing into their own tools because they know their customers overbuy. Amazon's [AWS Compute Optimizer](https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html) analyses the configuration and actual utilisation of resources, by default over the previous 14 days and optionally up to 93 days, and recommends resizing, moving, stopping or deleting them, with graphs comparing current usage with the recommended size. Microsoft's [Azure Advisor guidance on underused virtual machines](https://learn.microsoft.com/en-us/azure/advisor/advisor-cost-recommendations) describes recommending shutdown for machines with very low processor and network use over a lookback period, and resizing to a cheaper size when the current load would fit, while keeping processor use on user-facing systems at a comfortable level on the new size. Advisor also lists sensible reasons a recommendation might not apply, such as capacity kept for planned traffic or for disaster recovery.

The principle carries over to on-premises equipment and hosted servers. Operating systems, hypervisors and hosting control panels all record processor, memory, disk and network use. A few weeks of those figures, covering a normal month-end or seasonal peak, tell you far more about what you need than a conversation about headcount.

## How buying without measuring becomes cost

The figures below are illustrative.

### Capital spent on idle capacity

If measured demand would have justified one server and modest storage at R250,000, the Durban firm spent roughly R350,000 more than it needed. Over a five-year life, that is R70,000 a year in capital tied up in equipment doing nothing.

### Costs that scale with the oversizing

Support contracts, software licences priced per processor core, backup storage, power and cooling all tend to grow with the size of the equipment. An oversized purchase carries an oversized running cost for its whole life. In the cloud the effect is immediate: a virtual server one size too large typically costs about twice as much every month.

### Lock-in that blocks better options

Once a large investment has been made, the business feels obliged to use it. Moving workloads to cheaper or more suitable services is postponed until the equipment has "paid for itself", which it may never do.

### Mis-sized in the other direction

Not every unmeasured purchase is too large. Guesswork can also leave a specific constraint, such as storage speed or memory, too small while everything else is oversized, so the business pays for capacity it does not use and still suffers slow performance. Related patterns are covered in [overprovisioned server capacity](/impact/overprovisioned-server-capacity-cost/) and [infrastructure sized for rare peaks](/impact/infrastructure-sized-for-rare-peak-demand-all-year-unused-capacity-cost/).

## Why it keeps happening

Infrastructure purchases are infrequent, so few businesses build the skill to evaluate them. The decision is often made under time pressure when old equipment fails or a support contract ends. Comparing three quotes feels like due diligence, but if all three suppliers size by the same rule of thumb, the comparison only tests price, not need. And finance teams can check that a purchase is within budget, but rarely have the information to question whether the specification is right.

## What a measured purchase looks like

A business that buys on evidence collects utilisation figures from its current systems for at least a month, including a busy period. It writes a short requirements statement: current peak use, expected growth with a stated reason, recovery targets, and any known constraints. It gives that statement to every supplier and asks each one to show how its proposal relates to the measured figures. It considers whether some workloads belong in cloud services that can grow gradually instead of being bought upfront. And after installation, it checks utilisation again at three and twelve months, and feeds what it learns into the next decision.

An independent view helps, because it separates the advice from the sale. A [digital systems audit](/services/digital-systems-audit/) can produce the measurements and requirements statement before quotes are requested, and the wider question of what to run where is part of the [cloud infrastructure and software](/topics/cloud-infrastructure-and-software/) topic.

## The commercial trigger point

The moment to act is before the next quote is requested: when equipment is approaching end of support, a hosting contract is due for renewal, an office move is planned, or a supplier has proposed an upgrade. Once the order is signed, the cost of oversizing is fixed for years.

## Practical next actions

1. **Measure before you ask for quotes.** Collect at least four weeks of processor, memory, storage and network figures from your current systems, including a busy period.
2. **Write a requirements statement.** Record measured peak demand, realistic growth with reasons, and recovery targets, and send it to every supplier.
3. **Ask suppliers to show their working.** Require each proposal to explain how its sizing relates to your measurements.
4. **Check the running costs.** Compare support, licensing, backup and power costs, not only the purchase price.
5. **Consider incremental options.** Ask whether part of the workload could run on services that can grow as demand grows.
6. **Review after installation.** Check utilisation at three and twelve months and record what you learn for the next purchase.

## Common questions

### Isn't some headroom sensible?

Yes. The point is to size headroom against measured demand and a stated growth assumption, not to accept a margin nobody can explain. Headroom should be a deliberate decision.

### Our current server is too slow; doesn't that prove we need more?

Not necessarily. Measurements often show that one component, such as storage speed or memory, is the real constraint. Fixing that can cost far less than replacing everything.

### How can we measure if we have no monitoring tools?

Most operating systems, hypervisors and hosting panels record usage already. Your support partner can usually export a few weeks of figures without buying anything new.
