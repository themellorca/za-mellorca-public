---
hub: impact
record_id: CPS-243
slug: undocumented-server-hosting-cloud-architecture-slow-troubleshooting-risky-change-cost
title: Undocumented Servers and Cloud Systems: The Cost of Slow Fixes and Risky Changes
description: When nobody has written down how servers, hosting and cloud services fit together, every fault starts with detective work and every change is a gamble. The cost shows up as longer outages, reversed changes and improvements nobody dares to make.
lead: When nobody has written down how servers, hosting and cloud services fit together, every fault starts with detective work and every change is a gamble. The cost shows up as longer outages, reversed changes and improvements nobody dares to make.
category: Technology Operations
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Technology Operations
commercial_domain: Technology Operations
primary_pain: Nobody has a current description of how the business's servers, hosting and cloud services are built and connected, so faults are diagnosed by trial and error and changes break things unexpectedly
primary_cost_mechanism: Extra support hours and staff downtime during every incident, outages caused by changes to undocumented dependencies, postponed improvements that keep costly infrastructure in place, and repeated discovery fees whenever a provider or technician changes
sources:
  - OPS07-BP03 Use runbooks to perform procedures - Operational Excellence Pillar | https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_ready_to_support_use_runbooks.html
  - Maintain an architecture decision record (ADR) - Microsoft Azure Well-Architected Framework | https://learn.microsoft.com/en-us/azure/well-architected/architect-role/architecture-decision-record
related:
  - Change One System, Break Three Others: The Cost of Undocumented Dependencies | /impact/changing-one-application-breaks-other-processes-undocumented-dependency-cost/
  - When Only Your IT Supplier Knows How Things Work: The Cost of Lock-In | /impact/technology-knowledge-held-only-by-outside-provider-supplier-lock-in-cost/
  - Finding Out About Outages From Customers: The Cost of Reactive IT Operations | /impact/infrastructure-not-monitored-users-report-outages-reactive-operations-downtime-cost/
summary: When nobody has written down how servers, hosting and cloud services fit together, every fault starts with detective work and every change is a gamble. The cost shows up as longer outages, reversed changes and improvements nobody dares to make.
layout: plain
---
## The Friday afternoon change that took the weekend

A logistics company in Germiston runs its dispatch system on two virtual servers at a hosting provider, with a database on a third and a file share in a public cloud account that someone opened during the 2020 lockdown. A contractor set most of it up four years ago and has since moved on. On a Friday afternoon, the operations manager asks the current IT support partner to renew an expiring security certificate. The technician renews it on the web server, but nobody knew that the driver mobile app talked to the database through a second address on a different server, protected by a second certificate. On Saturday morning forty drivers cannot see their routes. It takes until Sunday evening to work out how the pieces connect, because nothing describing them exists anywhere except in the old contractor's head.

The technical fault was small. The cost came from the hours spent discovering how the environment worked while the business was waiting.

## What "undocumented" actually means

Most small and mid-sized businesses have some documentation: a few passwords in a spreadsheet, a hosting invoice, perhaps a network diagram from the original installation. What is usually missing is a current description of how the parts fit together. In practice that means nobody can answer, quickly and with confidence, questions like these:

- Which servers, cloud accounts and hosted services exist, and which business applications run on each?
- What depends on what: which application calls which database, which integration uses which address, which certificate protects which connection?
- Where do domain names point, who controls the DNS, and when do certificates and domains expire?
- Why was the environment built this way, and which design choices were deliberate rather than accidental?
- What is the step-by-step procedure for routine work such as restarts, certificate renewals, patching and adding a user?

Without those answers, every change starts with investigation, and every fault is diagnosed by trial and error.

## Why documentation matters to the people who write the rules

This is not a preference of tidy technicians. Amazon Web Services treats it as an operating practice in its Well-Architected guidance. The page on [using runbooks to perform procedures](https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_ready_to_support_use_runbooks.html) describes a runbook as a documented process to achieve a specific outcome, and lists common failure patterns that will sound familiar: relying on memory to complete each step, making changes without a checklist, different people performing the same process differently, and letting runbooks drift out of sync with the systems they describe. The stated benefits are fewer errors in manual tasks, consistent operations, and new team members becoming useful sooner.

Microsoft's Well-Architected guidance adds the other half: the reasons behind the design. Its page on [maintaining an architecture decision record](https://learn.microsoft.com/en-us/azure/well-architected/architect-role/architecture-decision-record) describes the record as a log of how and why a system came to be its current shape, including the options that were ruled out. It warns that a decision made but never recorded is likely to be forgotten, which leads to repeated debates or later changes that unknowingly contradict the original intent. That is exactly what happened in Germiston: the second address existed for a reason, but the reason was never written down.

## How missing documentation turns into cost

The figures below are illustrative, based on a business with a modest hosted environment and an outsourced support partner.

### Slower troubleshooting

When an incident occurs, the first hour is often spent working out what is connected to what. If a business has eight significant incidents a year and each takes three extra hours of diagnosis at R750 an hour, that is R18,000 in support time alone. The larger figure is the downtime itself: if each of those three extra hours stops work for twenty staff at an average loaded cost of R250 an hour, the eight incidents cost another R120,000 in paid time without output, before any lost sales or customer penalties are counted.

### Changes that need to be reversed

Without a dependency map, a routine change such as a certificate renewal, an operating system upgrade or a firewall adjustment can break something nobody knew was connected. Each reversal costs the change itself, the outage it caused, and the time to repeat the work correctly. Related problems with undocumented links between applications are covered in [undocumented system connections](/impact/system-connections-undocumented-maintenance-outages-individual-dependency-cost/).

### Changes that never happen

The quieter cost is caution. When nobody is sure what will break, sensible improvements are postponed: an old server is kept because nobody knows what still uses it, a cheaper hosting plan is never tested, a security update waits for "a quiet weekend". The business keeps paying for an environment it is afraid to touch.

### Expensive handovers

Changing IT provider, hiring a new technician or bringing in a specialist all begin with a discovery exercise. If the environment is undocumented, the business pays for that discovery every time, often at senior rates. A new provider may quote ten to twenty hours just to understand what exists.

## Why it stays undocumented

Documentation is never urgent. The environment was built in stages, by different people, under time pressure. Each person knew their part and assumed it was obvious. Support contracts usually pay for fixing problems, not for writing down how things work, so nobody is paid to do it. And once the environment works, documenting it feels like extra cost for no visible benefit, until the first serious incident. The same pattern applies to configuration settings, described in [undocumented critical system configuration](/impact/undocumented-critical-system-configuration-rebuilding-from-memory-cost/).

## What useful documentation looks like

Useful documentation is short, current and findable during an outage. For a small or mid-sized business it typically has four parts:

1. **An inventory.** Every server, cloud account, hosted service, domain and certificate, with the owner, the provider, the renewal date and the business applications it supports.
2. **A dependency map.** A simple diagram showing how users, applications, databases, integrations and external services connect, including the addresses and certificates involved.
3. **Runbooks.** Step-by-step instructions for the routine tasks that are done more than once a year, each with an owner and a last-reviewed date.
4. **A decision log.** One paragraph for each significant design choice, explaining what was decided and why.

None of this needs specialist software. A shared folder with controlled access, kept somewhere that remains available if the main systems are down, is enough to start. The discipline that matters is updating it as part of every change, so that the document and the environment do not drift apart. Building this baseline is a natural first step in a [systems architecture roadmap](/services/digital-systems-architecture-roadmap/), and it underpins most of the work on the [cloud infrastructure and software](/topics/cloud-infrastructure-and-software/) topic.

## The commercial trigger point

Good moments to act include a change of IT provider, the departure of the person who built the environment, a planned migration, an audit or insurance questionnaire, and the aftermath of an incident that took longer than it should have. The best moment is before any of those, while the people who know the environment are still available to explain it.

## Practical next actions

1. **List what you run.** Compile every server, cloud account, hosted service, domain and certificate, with the provider, owner and renewal date for each.
2. **Draw the connections.** Ask your support partner to produce a one-page diagram of how your main applications, databases and integrations connect.
3. **Write the first three runbooks.** Pick the routine tasks most often done from memory, such as certificate renewal, server restart and user setup, and document them step by step.
4. **Test the documents.** Have someone other than the author follow each runbook and correct whatever was unclear.
5. **Make updates part of every change.** Add "documentation updated" as a required step before any change is marked complete.
6. **Store a copy where outages cannot reach it.** Keep the current version accessible even if your main servers or email are unavailable.

## Common questions

### How much documentation does a small business really need?

Enough for a competent technician who has never seen your environment to understand what exists, how it connects and how routine tasks are done. For most small businesses that is a handful of pages, not a manual.

### Should our IT provider be doing this already?

Many support agreements do not include documentation unless it is specified. Ask whether it is in scope, who owns the documents, and whether you receive a copy if the relationship ends.

### How often should the documentation be reviewed?

Update it whenever something changes, and review the whole set at least twice a year. An out-of-date document can be more misleading than none at all.
