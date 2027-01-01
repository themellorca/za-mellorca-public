---
hub: insights
record_id: INS-424
slug: how-to-design-infrastructure-for-future-automation
title: How to Design Infrastructure for Future Automation
description: Automation succeeds or stalls on foundations laid years earlier. The infrastructure choices that make later automation cheap: clean records, systems with real APIs, business-owned accounts, separated configuration and visible runs.
lead: Automation succeeds or stalls on foundations laid years earlier. The infrastructure choices that make later automation cheap: clean records, systems with real APIs, business-owned accounts, separated configuration and visible runs.
category: Automation
published_date: 2026-12-31
updated_date: 2026-12-31
eyebrow: Automation
sources:
  - The Government Data Quality Framework | https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework
  - Choosing technology: an introduction | https://www.gov.uk/service-manual/technology/choosing-technology-an-introduction
  - The Twelve-Factor App | https://12factor.net/config
related:
  - What business automation should actually solve | /insights/what-business-automation-should-actually-solve/
  - Why automation projects fail after the demo | /insights/why-automations-that-worked-in-the-demo-stop-working-in-production/
  - Why Maintainability Matters More Than Cleverness in Automation | /insights/why-maintainability-matters-more-than-cleverness-in-automation/
summary: Automation succeeds or stalls on foundations laid years earlier. The infrastructure choices that make later automation cheap: clean records, systems with real APIs, business-owned accounts, separated configuration and visible runs.
layout: plain
---
Many businesses decide to automate a process and discover that the hard part is not the automation. It is everything underneath. Customer records live in three places with different spellings. The system that holds orders has no usable API. Every connection has to be authorised by the owner's personal login. Nobody can tell whether last night's export actually ran. The automation project turns into a clean-up project, and the budget goes on foundations rather than results.

Designing infrastructure for future automation means making choices today that keep tomorrow's automation cheap, even if you have no specific automation planned yet. None of these choices is expensive on its own. Together, they decide whether automation is a quick win or a long struggle.

## 1. Decide where each kind of record lives

Automation moves and transforms data. If the same fact, such as a customer's billing address, lives in several systems with no clear owner, every automation has to decide which version to trust, and many will choose wrongly. Before automating, and ideally before buying more systems, decide which system is the record of truth for each important kind of data: customers, products, prices, orders, invoices, staff.

Our article on [deciding what should be the system of record](/insights/how-to-decide-what-should-be-the-system-of-record/) covers how. The decision costs almost nothing and saves rework on every future automation.

## 2. Keep data quality good enough to automate

People can work around messy data. Automations cannot. A human sees "Jhb" and "Johannesburg" as the same city; an automation routing by region does not. The UK Government's [Data Quality Framework](https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework) describes six dimensions of data quality: completeness, uniqueness, consistency, timeliness, validity and accuracy. For automation, consistency and validity matter most, because automations depend on values being in expected formats and agreeing across systems.

Use picklists rather than free text for values automations will act on. Validate formats such as phone numbers and VAT numbers at capture. Prevent duplicates at entry rather than cleaning them later. These habits make data automation-ready without a separate project.

## 3. Prefer systems that can be connected

When you choose software, give weight to whether it has a documented API, event notifications such as webhooks, and ready-made connectors for common automation tools. A system that cannot be connected is a future manual step. The UK Government's service manual guidance on [choosing technology](https://www.gov.uk/service-manual/technology/choosing-technology-an-introduction) recommends using open standards for interfaces between parts of a system so that changes are easier later, and keeping full control of the data you store whatever you buy. Both principles make later automation easier.

## 4. Use business-owned accounts for connections

Automations need credentials to act on systems. If those credentials belong to individuals, every staff change becomes a risk to every automation they authorised. Set up dedicated, business-owned integration accounts or keys from the start, with only the permissions each integration needs. Record which automations use which account. This is easy to do early and painful to retrofit.

## 5. Keep configuration separate from logic

The twelve-factor methodology for software recommends keeping [configuration separate from code](https://12factor.net/config), so that values that vary, such as credentials, addresses and identifiers, can be changed without altering the logic. The same discipline helps business automation. Store things like branch email addresses, approval thresholds and price lists in one place that automations read, rather than typing them into each workflow. When a value changes, you change it once.

## 6. Make every run visible

Future automations will need to be monitored. Choose automation tools that keep a run history, record what each step received and produced, and can alert on failure. Decide early where alerts will go and who will read them. Our article on [knowing whether an automation actually ran](/insights/how-to-know-whether-an-automation-actually-ran/) describes what good visibility looks like.

## 7. Standardise the process before you build on it

Infrastructure is not only technical. A process that every branch runs differently is hard to automate because the automation has to handle every variation. Agree a standard way of doing the core steps, with deliberate, documented exceptions. That standard becomes the specification for future automation.

## 8. Leave room for growth without rebuilding

Choose plans and tools with headroom. Check API rate limits, automation run allowances and storage limits against what you might need in two or three years, not just today. Avoid architectures where every new automation needs a new direct connection between two systems; a central integration point, even a simple one, scales better. Our article on [connecting automation across multiple applications](/insights/how-to-connect-automation-across-multiple-business-applications/) covers the options.

## What not to do

Designing for future automation does not mean buying an integration platform, a data warehouse and an AI tool before you know what you need. It means avoiding choices that make automation harder later: free-text fields where structure is needed, systems with no API, personal-account integrations and undocumented processes. Most of the work is in habits and decisions rather than purchases.

## A hypothetical example

Consider a hypothetical Gqeberha automotive parts distributor preparing to replace its order system. Rather than focus only on features, it decided that the new system would be the record of truth for orders and prices, required structured fields for delivery region and customer type, insisted on a documented API with webhooks, created a business-owned integration account from day one and stored branch contacts in a single reference table. A year later, automating order routing and delivery notifications took two weeks rather than the three months a previous attempt had needed.

Laying these foundations is part of building sound [digital infrastructure](/services/digital-infrastructure/). For more, see our [AI and automation](/topics/ai-and-automation/) topic.

## Practical next actions

1. Decide and record the system of record for customers, products, prices, orders and invoices.
2. Replace free-text fields with picklists or validated formats where automations will act on the values.
3. Give documented APIs, webhooks and connectors real weight in every software selection.
4. Create business-owned integration accounts with limited permissions before building new automations.
5. Keep shared values such as thresholds and contact addresses in one reference location.
6. Check plan limits for API calls, automation runs and storage against your expected size in two to three years.

## Common questions

### Do we need an integration platform before we automate?

Not necessarily. Many businesses start with a mainstream automation tool. What matters more is clean records, connectable systems and business-owned accounts.

### What is the most common infrastructure blocker for automation?

Inconsistent data across systems, closely followed by systems with no usable API. Both are cheaper to prevent than to fix later.

### Should we wait to automate until the infrastructure is perfect?

No. Fix the foundations that affect the automation you want first, and improve the rest over time as part of normal system changes.
