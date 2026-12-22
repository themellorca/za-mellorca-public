---
hub: impact
record_id: CPS-199
slug: connectivity-contracts-not-reviewed-performance-redundancy-price-cost
title: Unread Connectivity Contracts: Paying for Lines That No Longer Fit
description: Fibre, wireless, voice and mobile data contracts are often signed in a hurry and then left on debit order for years. Without review, businesses overpay, keep services they do not use and trust backups that fail with the main line.
lead: Fibre, wireless, voice and mobile data contracts are often signed in a hurry and then left on debit order for years. Without review, businesses overpay, keep services they do not use and trust backups that fail with the main line.
category: Digital Infrastructure
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Digital Infrastructure
commercial_domain: Digital Infrastructure
primary_pain: Internet, wireless, voice and mobile data contracts are left running for years without anyone checking whether their performance, redundancy or price still fit the business
primary_cost_mechanism: Paying above current market prices, paying for orphaned services, downtime from backups that share the main line's failure point, uncollected service credits, and early termination fees from unplanned renewals
sources:
  - IT Disaster Recovery Plan | https://www.ready.gov/it-disaster-recovery-plan
  - Managing technical lock-in in the cloud | https://www.gov.uk/guidance/managing-technical-lock-in-in-the-cloud
related:
  - Automatic software renewals: The cost of paying for yesterday's requirements | /impact/automatic-software-renewals-without-value-review-cost/
  - Paying for server capacity the business does not use | /impact/overprovisioned-server-capacity-cost/
  - Paying for tools you already own: The cost of underused software platforms | /impact/expensive-tools-for-tasks-existing-platform-handles-cost/
summary: Fibre, wireless, voice and mobile data contracts are often signed in a hurry and then left on debit order for years. Without review, businesses overpay, keep services they do not use and trust backups that fail with the main line.
layout: plain
---
## Four lines, three providers and nobody reading the contracts

A firm of quantity surveyors in Port Elizabeth pays for four connectivity services. There is a fibre line at the main office, signed six years ago at a speed that was generous then. There is a wireless link at a second office that was meant to be temporary. There is an old ADSL-era voice service that may or may not still carry the fax number. And there is a mobile data contract for a backup router that nobody has tested since it was installed. The invoices are paid by debit order. When the financial manager finally laid them side by side, the firm was paying more for less speed than current packages offered, had a backup that shared the same physical route as the main line, and was still paying for a service it could not identify.

This is the pain of connectivity contracts that nobody reviews for performance, redundancy or price. The services work, the debit orders run, and the contracts quietly drift away from what the business needs.

## How connectivity contracts drift

Connectivity is bought at a moment of need: a new office, a failed line, a move to cloud phones. Once the service is running, attention moves elsewhere. Meanwhile, several things change:

- **Prices fall** for the same or better speeds, but existing customers stay on old packages unless they ask.
- **The business changes**, adding staff, cloud systems and video calls that need different performance.
- **Contracts roll over** automatically into new terms, sometimes with escalation clauses.
- **Services become orphaned** when offices move or systems are retired, but billing continues.
- **Service levels are never checked**, so outages and slow fault responses are tolerated rather than claimed against.

## What a review should look at

A useful review covers three questions: is the service performing as promised, would the business survive if it failed, and is the price still fair?

On resilience, the US government's Ready.gov guidance on [IT disaster recovery planning](https://www.ready.gov/it-disaster-recovery-plan) lists loss of connectivity to a service provider among the scenarios a business should plan for. A backup line is only useful if it does not share the same failure point as the main one, such as the same cable route, the same provider network or the same power supply.

On commercial terms, the UK government's guidance on [managing technical lock-in](https://www.gov.uk/guidance/managing-technical-lock-in-in-the-cloud), written for cloud services, makes points that apply equally to connectivity. It distinguishes commercial lock-in, caused by long and inflexible contracts, from technical lock-in, and advises reassessing arrangements regularly and including exit time and costs in any business case, including what happens after introductory discounts end. A connectivity contract that cannot be changed without heavy penalties, or that renews automatically for another two years, carries exactly that kind of lock-in.

## How unreviewed contracts become cost

The figures below are illustrative.

### Paying old prices

If a business pays R2,800 a month for a line that a current package of equal or better speed would replace at R1,900, the difference is R900 a month, or R10,800 a year. Across several lines and sites, the gap can easily exceed R30,000 a year.

### Paying for services nobody uses

Orphaned lines, unused voice services and forgotten data contracts may cost a few hundred rand each a month. Because they are paid by debit order, they can run for years. The same pattern across technology suppliers is covered in [having no current list of technology suppliers and contracts](/impact/no-current-list-technology-suppliers-contracts-fragmented-spend-unmanaged-obligations-cost/).

### False redundancy

A backup that fails with the main line provides no protection, but the business believes it is covered. When both go down together, it pays the full cost of downtime anyway. Relying on a single route is discussed in [relying on a single internet connection](/impact/single-internet-connection-business-downtime-risk/).

### Uncollected service credits and slow repairs

Many business connectivity agreements include fault response commitments. If nobody tracks outages against them, the business absorbs the downtime without the compensation or escalation the contract allows.

### Renewal traps

Automatic renewals can lock a business into another long term just before it moves offices or changes systems, creating early termination fees later. The general problem of renewals without review is covered in [supplier contracts renewing without review](/impact/supplier-contracts-renewing-without-review/).

## Why the problem persists

Connectivity sits between finance and IT. Finance sees an invoice but cannot judge whether the service fits. The IT supplier may not see the invoice at all. The internet provider has no reason to suggest a cheaper package. And because the line works most of the time, nobody feels a need to look.

## What better looks like

A business with control of its connectivity keeps a short register: each service, its provider, location, speed, monthly cost, contract start and end dates, notice period, service level, physical route and what it is used for. Someone owns the register and reviews it at least once a year and before every renewal date. Outages are logged against the promised service level. The backup connection uses a different provider and, where possible, a different technology and route, and it is tested regularly. Contract terms are chosen with the next two to three years of the business in mind.

Connectivity is a foundation for [cloud infrastructure and software](/topics/cloud-infrastructure-and-software/), and reviewing it fits naturally into a broader [digital systems audit](/services/digital-systems-audit/) that lines up costs, contracts and real use.

## The commercial trigger point

The best triggers are a contract approaching its end date, an office move, a new site, a change in how the business works such as a move to cloud phones, or an outage that revealed the backup did not work. Annual budgeting is another natural moment to lay out every connectivity invoice and ask what each one is for.

## Practical next actions

1. **Gather every connectivity invoice.** Include lines, wireless links, voice services, mobile data and backup routers for every site.
2. **Build a one-page register.** Record cost, speed, contract dates, notice periods, service levels and what each service supports.
3. **Cancel what is not used.** Confirm with the provider and give notice on orphaned services.
4. **Compare with current offers.** Ask the existing provider and at least one competitor for current pricing on equivalent or better service.
5. **Check the backup properly.** Confirm it uses a different provider and route, and test a failover.
6. **Diarise renewal dates.** Set reminders well before notice periods begin, and assign an owner.

## Common questions

### How often should connectivity contracts be reviewed?

At least once a year and before every renewal or notice date. A change in the business, such as a move or new systems, is also a reason to review sooner.

### Is a backup line from the same provider good enough?

It can help with some faults, but it may share the same network or cable route. A different provider and technology usually gives more genuine protection.

### Can we renegotiate in the middle of a contract?

Sometimes. Providers may agree to upgrade speed or adjust price in exchange for a new term, but check the terms and the business's plans before committing to another long contract.

Connectivity contracts are some of the most stable costs a business has, which is exactly why they drift. A short annual review keeps performance, protection and price in line with what the business actually needs.
