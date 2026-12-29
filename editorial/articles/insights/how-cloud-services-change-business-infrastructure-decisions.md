---
hub: insights
record_id: INS-417
slug: how-cloud-services-change-business-infrastructure-decisions
title: How Cloud Services Change Business Infrastructure Decisions
description: Renting capacity on demand moves the big questions from buying and housing equipment to choosing services, controlling access and data, and managing usage costs. What changes, and what stays the business's job.
lead: Renting capacity on demand moves the big questions from buying and housing equipment to choosing services, controlling access and data, and managing usage costs. What changes, and what stays the business's job.
category: Data and Systems
published_date: 2026-12-29
updated_date: 2026-12-29
eyebrow: Data and Systems
sources:
  - SP 800-145, The NIST Definition of Cloud Computing - CSRC | https://csrc.nist.gov/pubs/sp/800/145/final
  - Shared Responsibility Model - Amazon Web Services (AWS) | https://aws.amazon.com/compliance/shared-responsibility-model/
  - Design principles - Reliability Pillar | https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/design-principles.html
related:
  - Why Real-Time Data Is Not Always Necessary | /insights/why-real-time-data-is-not-always-necessary/
  - What an Operationally Resilient Business Knows About Itself | /insights/what-an-operationally-resilient-business-knows-about-itself/
  - How to Design for Reliability Without Overengineering | /insights/how-to-design-for-reliability-without-overengineering/
summary: Renting capacity on demand moves the big questions from buying and housing equipment to choosing services, controlling access and data, and managing usage costs. What changes, and what stays the business's job.
layout: plain
---
Twenty years ago, infrastructure decisions for a growing business meant servers, cabling, a server room, backup tapes and a support contract for hardware. Today most smaller businesses run on cloud services: email and documents, accounting, CRM, e-commerce, payments, automation tools. The server room has disappeared or shrunk to a router and a cabinet.

That shift does not remove infrastructure decisions. It changes them. The questions move from "what equipment should we buy?" to "which services should we rely on, how do they connect, who controls them, and what will they cost as we grow?" Understanding how those questions differ helps business leaders make better choices.

## What cloud computing actually is

The US National Institute of Standards and Technology's widely used [definition of cloud computing](https://csrc.nist.gov/pubs/sp/800/145/final) describes it as on-demand network access to a shared pool of configurable resources that can be rapidly provisioned and released with minimal management effort. It names service models including software as a service, platform as a service and infrastructure as a service. For most smaller businesses, software as a service dominates: you rent a finished application and the vendor runs everything underneath.

## Decision 1: from capacity planning to service selection

In the old model, the biggest decision was sizing: how much server capacity to buy for the next three to five years. Getting it wrong meant either wasted money or a painful upgrade. In the cloud, capacity is elastic. The AWS reliability [design principles](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/design-principles.html) describe this as no longer needing to guess capacity, because resources can be added or removed as demand changes.

The decision that replaces sizing is service selection. Which platforms will hold your customer data, your finances and your operations? How well do they connect to each other? What will it take to leave? These choices shape the business for years, just as hardware once did. Our article on [why SaaS applications are operating infrastructure, not just subscriptions](/insights/why-saas-applications-are-part-of-your-operating-infrastructure-not-just-subscriptions/) makes this point in more detail.

## Decision 2: from owning security to sharing it

In the cloud, security responsibility is split between vendor and customer. AWS's [shared responsibility model](https://aws.amazon.com/compliance/shared-responsibility-model/) describes the vendor as responsible for security of the cloud, meaning the infrastructure, and the customer as responsible for security in the cloud, including their data, how it is classified and who has access. For software-as-a-service applications, the vendor takes on more, but the customer still controls users, permissions, integrations and data handling.

That means the infrastructure decisions that remain with the business are about access and data: who has administrator rights, how accounts are protected, which integrations can read and write what, and where copies of critical data are kept. These are now among the most important infrastructure decisions a small business makes.

## Decision 3: from capital spend to usage spend

Hardware was a capital purchase, depreciated over years. Cloud services are operating costs, billed monthly or annually, often per user or per unit of usage. This makes starting cheaper and growth smoother, but it changes the cost risk. Costs can rise quietly as users, records, automation runs and storage grow, or when a vendor changes its pricing. Our guide on [monitoring automation costs before they become a budget problem](/insights/how-to-monitor-automation-costs-before-small-charges-become-a-budget-problem/) covers this risk.

The new infrastructure decision is cost governance: who can sign up for services, who reviews renewals, and how usage-based charges are watched.

## Decision 4: from local reliability to dependency on connectivity

When systems ran on a server in the office, an internet outage was an inconvenience. When everything runs in the cloud, it stops work. Connectivity and local power for network equipment become critical infrastructure. For South African businesses, a second internet connection and backup power for the router and payment devices are often among the most important infrastructure investments.

## Decision 5: from one system to many connected services

Cloud services make it easy to adopt a specialised tool for each job. That flexibility is valuable, but it shifts complexity into the connections between tools. Integration design, data ownership and dependency visibility become infrastructure concerns. A business with fifteen well-chosen services and poor integration may be less capable than one with five services that share data cleanly.

## What stays the same

Some infrastructure responsibilities do not change with the cloud:

- knowing what you run and why;
- protecting personal information, which in South Africa includes the safeguards required by POPIA;
- having a plan for when things fail;
- making sure knowledge and access do not depend on one person;
- reviewing whether systems still fit the business.

## A hypothetical example

Consider a hypothetical Durban freight forwarder that moved from an on-site server to cloud accounting, cloud email and a cloud CRM. It saved on hardware and IT support, but within two years it had eighteen subscriptions, three tools doing similar jobs, integrations built with personal logins and no exports of customer data. Its new infrastructure work was not about servers at all: it consolidated tools, moved integrations to service accounts, set up data exports, added a backup internet line and gave one person responsibility for renewals and user access.

Making these decisions well is the focus of our [digital infrastructure](/services/digital-infrastructure/) service. For more on the platforms themselves, see our [cloud infrastructure and software](/topics/cloud-infrastructure-and-software/) topic.

## Practical next actions

1. List the cloud services the business relies on, with what each holds and what it connects to.
2. For each critical service, write down which security responsibilities sit with the vendor and which with you.
3. Review administrator access, account protection and integration permissions on each critical platform.
4. Name one person responsible for subscriptions, renewals and usage-based costs.
5. Treat connectivity and network power as critical infrastructure and add spares where needed.
6. Set up regular exports of critical data to a location the business controls.

## Common questions

### Does moving to the cloud mean we no longer need IT support?

It changes the kind of support you need. Less hardware work, more attention to access, integrations, data, costs and vendor changes.

### Who is responsible for security in a cloud service?

Responsibility is shared. The vendor secures its infrastructure; the business is responsible for its users, permissions, integrations and data.

### Are cloud services cheaper than owning servers?

Often at the start, and they avoid large upfront costs. Over time, costs depend on how many services you use and how usage grows, so they need active management.
