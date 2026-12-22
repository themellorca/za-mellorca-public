---
hub: impact
record_id: CPS-241
slug: on-premises-ownership-assumed-cheaper-no-cost-comparison-financial-risk
title: Is Owning Your Servers Really Cheaper? The Cost of Never Comparing
description: The server in the back room was paid off years ago, so it feels free. But power, backup, support, replacement and the risk of failure all cost money, and without a like-for-like comparison nobody knows whether ownership is still the cheaper option.
lead: The server in the back room was paid off years ago, so it feels free. But power, backup, support, replacement and the risk of failure all cost money, and without a like-for-like comparison nobody knows whether ownership is still the cheaper option.
category: Digital Infrastructure
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Digital Infrastructure
commercial_domain: Digital Infrastructure
primary_pain: The business keeps servers and systems on-premises on the assumption that owning is cheaper, without ever comparing the full cost against cloud or hosted alternatives
primary_cost_mechanism: Hidden operating costs of power, backup power, cooling, support and licensing; large unplanned capital outlays when hardware fails or ages out; downtime and security risk from ageing equipment; and missed savings or capabilities from alternatives that were never evaluated
sources:
  - Understanding the Total Cost of Ownership - Microsoft Community Hub | https://techcommunity.microsoft.com/blog/finopsblog/understanding-the-total-cost-of-ownership/4419195/
  - Obsolete products | https://www.ncsc.gov.uk/collection/device-security-guidance/managing-deployed-devices/obsolete-products
  - Managing technical lock-in in the cloud | https://www.gov.uk/guidance/managing-technical-lock-in-in-the-cloud
related:
  - Warranties Nobody Was Tracking: The Cost of Surprise Repairs and Replacements | /impact/equipment-warranties-support-agreements-expiring-unnoticed-repair-replacement-cost/
  - Buying Servers on a Supplier's Say-So: The Cost of Unmeasured Capacity | /impact/infrastructure-bought-on-vendor-recommendation-without-measuring-demand-unnecessary-capacity-cost/
  - Infrastructure Only One Supplier Understands: The Cost of Dependency | /impact/infrastructure-only-one-supplier-understands-dependency-negotiating-power-cost/
summary: The server in the back room was paid off years ago, so it feels free. But power, backup, support, replacement and the risk of failure all cost money, and without a like-for-like comparison nobody knows whether ownership is still the cheaper option.
layout: plain
---
## “We own it, so it costs nothing”

A 40-person distribution company in Germiston runs its accounting, stock and file storage on two servers in a small room next to reception. The servers were bought seven years ago. When the managing director is asked about moving anything to the cloud, the answer is simple: “Why would we pay a monthly fee for something we already own?” It sounds prudent. But nobody has added up the inverter and batteries that keep the servers running during load shedding, the air conditioner that runs all year, the backup software, the support contract, the technician's monthly visits, the licence renewals or the R250,000 that will be needed when the hardware finally fails.

The point is not that the cloud is always cheaper. Sometimes it is not. The point is that the business does not know, because it has never compared.

## Why ownership feels cheaper than it is

- **Capital disappears from view.** Once a server is paid for and depreciated, it no longer appears as a cost, even though it will need replacing.
- **Running costs are scattered.** Power, cooling, backup power, support and licences sit in different budget lines and invoices.
- **Staff time is invisible.** Hours spent on updates, backups and fixes are buried in salaries or support fees.
- **Risk is not priced.** The cost of a failure, a theft or a fire is not in anyone's spreadsheet until it happens.
- **Subscriptions look expensive.** A monthly cloud bill is visible every month, while on-premises costs are spread out and easy to forget.

## What a fair comparison includes

Microsoft's FinOps team, in a post on [understanding total cost of ownership](https://techcommunity.microsoft.com/blog/finopsblog/understanding-the-total-cost-of-ownership/4419195/), sets out what a comparison should count: the current on-premises servers, storage and network; operational costs such as power and cooling, IT staff labour and software licensing; and, in summary, infrastructure, operational, facilities, licensing and migration costs. That list applies whichever provider a business considers, and it is a useful checklist for any owner.

For a South African business, two more lines matter. Backup power for on-premises equipment, through inverters, batteries or generators, is a real and recurring cost. And the internet connection becomes more important if systems move to the cloud, so redundancy there may need investment.

The comparison should also include the cost of leaving. UK government guidance on [managing technical lock-in in the cloud](https://www.gov.uk/guidance/managing-technical-lock-in-in-the-cloud) advises that business cases include exit time and costs, including after any introductory discounts end. A fair comparison does not pretend either path is free to change later.

## How the missing comparison becomes cost

The figures below are illustrative, for a small business with two servers.

### The visible and hidden annual cost

Power and cooling might be R25,000 a year, backup power maintenance and battery replacement R15,000, backup software and storage R12,000, support and technician time R60,000 and server licences R20,000. Add a replacement reserve of R50,000 a year for hardware that will need replacing in five years, and the real annual cost is around R180,000, even though the business thinks of the servers as free.

### The cost of risk

If the server fails or the room is broken into, the business may face days of downtime and an emergency purchase. The NCSC's guidance on [obsolete products](https://www.ncsc.gov.uk/collection/device-security-guidance/managing-deployed-devices/obsolete-products) notes that cloud or software-as-a-service products can shift much of the security burden of outdated software to the provider, which is a risk reduction that belongs in the comparison.

### The cost of not knowing

If a hosted alternative would cost R150,000 a year and remove most of the risk, the business is overpaying. If it would cost R300,000, ownership may be the right choice. Either way, without the numbers the decision is made by habit. Postponing the analysis is discussed in [old on-premises systems kept because migration planning is postponed](/impact/old-on-premises-systems-kept-migration-planning-postponed-maintenance-risk-cost/).

## Why the comparison does not happen

Owners are often wary of moving to monthly fees. The current setup works. The technician may prefer the familiar environment. And comparing honestly takes effort, because the on-premises costs must be collected from several places. A comparison also carries the risk of bad advice in either direction: an enthusiastic cloud sale or an inflated quote for new hardware. Moving without redesign can also disappoint, as described in [cloud migration without redesign](/impact/cloud-migration-without-redesign-old-infrastructure-patterns-cost/).

## The commercial trigger point

The best moment is before the next hardware replacement, ideally 12 to 18 months before the servers reach the end of warranty or support. Other triggers include a major software upgrade, a move of premises, an expensive failure, a change of IT provider or a decision to open another branch. The warning sign covered in [an ageing server with no replacement date](/impact/ageing-server-no-replacement-date-failure-and-end-of-support-cost/) usually means the comparison is already overdue.

## What better looks like

A business that decides well keeps a simple total-cost model for its infrastructure, updated each year. When a replacement approaches, it compares at least three options, such as replacing on-premises, moving to a hosted or cloud service, and moving specific workloads to software-as-a-service, on the same basis: five-year total cost, risk, effort to switch and exit cost. The decision may well be to keep some systems on-premises. The difference is that it is a decision. Planning these choices is the work of a [digital systems architecture and roadmap](/services/digital-systems-architecture-roadmap/), and it sits within the wider theme of [cloud, infrastructure and software](/topics/cloud-infrastructure-and-software/).

## Practical next actions

1. **Collect the real costs.** Gather a year of power, backup power, cooling, support, licence and backup costs for on-premises systems.
2. **Add a replacement reserve.** Divide expected replacement cost by remaining useful life to get an annual figure.
3. **List what runs on the servers.** Identify each system and whether a hosted or software-as-a-service version exists.
4. **Get comparable quotes.** Price alternatives on a five-year basis, including migration and exit costs.
5. **Score the risk.** Note the impact of a failure, theft or outage for each option, including internet dependency.
6. **Decide and record why.** Choose per system, write down the reasons and set a date to review.

## Common questions

### Is the cloud always cheaper for small businesses?

No. For some steady workloads, owned equipment can be cheaper over its life. The value of a comparison is that it shows which systems are cheaper where, instead of assuming.

### What if our internet connection is unreliable?

That belongs in the comparison. Cloud systems need dependable connectivity, so the cost of a backup connection should be included in the cloud option.

### Do we have to move everything at once?

No. Many businesses move email and files first, then line-of-business systems when they come up for renewal, and keep some equipment on-premises where it makes sense.
