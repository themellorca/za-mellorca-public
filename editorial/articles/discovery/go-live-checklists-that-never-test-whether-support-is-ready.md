---
hub: discovery
record_id: DISC-407
slug: go-live-checklists-that-never-test-whether-support-is-ready
title: Go-live checklists that never test whether support is actually ready
description: The checklist confirms that testing passed, data loaded and users were trained. It does not confirm that anyone can answer the phone, fix a fault or restore the system on Monday morning.
lead: The checklist confirms that testing passed, data loaded and users were trained. It does not confirm that anyone can answer the phone, fix a fault or restore the system on Monday morning.
category: Project, Delivery & Change Operations
published_date: 2026-12-28
updated_date: 2026-12-28
eyebrow: Project, Delivery & Change Operations
problem_domain: Project, Delivery & Change Operations
problem_owner: Project sponsor, with the head of IT or operations support
budget_owner: COO or CIO
sources:
  - Use the go-live checklist to make sure your solution is ready - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist
  - Create a support strategy for your Dynamics 365 solution - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/transition-to-support
  - Operational Readiness Reviews (ORR) - Operational Readiness Reviews (ORR) | https://docs.aws.amazon.com/wellarchitected/latest/operational-readiness-reviews/wa-operational-readiness-reviews.html
related:
  - Data migration readiness tracked apart from process readiness | /discovery/data-migration-readiness-tracked-apart-from-process-readiness/
  - Benefits approved in the business case but never measured after launch | /discovery/benefits-approved-in-the-business-case-but-never-measured-after-launch/
  - Lessons learned that are filed away and never used again | /discovery/lessons-learned-that-are-filed-away-and-never-used-again/
summary: The checklist confirms that testing passed, data loaded and users were trained. It does not confirm that anyone can answer the phone, fix a fault or restore the system on Monday morning.
layout: plain
---
A financial advisory firm in Cape Town goes live with a new client relationship and document management system on a Monday. The go-live checklist was completed on Friday: testing signed off, data migrated, users trained, licences assigned. At 08:15 on Monday an adviser cannot open client documents. The firm's IT support provider has not been given administrator access, has not seen the system before and does not know the supplier's support contact. The supplier's project consultant has moved to another client. By lunchtime, three advisers have postponed client meetings and the operations manager is searching email for the supplier's helpdesk number.

## The problem in plain language

Go-live checklists tend to cover the project's own work: build, test, migrate, train. They often do not check whether the people who will support the system afterwards are ready to do so. Support readiness means that a named team knows the system, has access to it, knows how to log and escalate faults with the supplier, has documented procedures for common problems, and has rehearsed critical tasks such as restoring data. When those things are missing, the first fault after go-live becomes a crisis.

## What operations leaders are actually trying to solve

People search for "support readiness checklist go-live", "operational readiness review" or "hypercare plan after go-live". What they want is a go-live decision that includes clear evidence that the system can be supported from day one, not only that it was built and tested.

## What readiness guidance includes

Good implementation guidance treats support as part of readiness. Microsoft's [go-live checklist](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist) for Dynamics 365 includes an operational support readiness section: a monitoring and maintenance plan, a plan for transitioning support from the implementation team to a support team, training for support teams with the resources, tools and access they need, a help desk and ticket process, and a support contact given to users. It names hypercare, a period of elevated support right after go-live, as part of the plan.

Microsoft's [support strategy guidance](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/transition-to-support) recommends checking the readiness of the support team and processes before go-live, defining service hours, priorities and escalation, and agreeing policies for supplier access to systems before a high-priority problem arises.

AWS describes a wider version of the same idea. Its paper on [Operational Readiness Reviews](https://docs.aws.amazon.com/wellarchitected/latest/operational-readiness-reviews/wa-operational-readiness-reviews.html) explains how it turns lessons from past operational incidents into checklist questions that teams answer before launch and throughout a service's life. The point is that readiness is assessed against how systems actually fail in operation, not only against whether the build is complete.

## Who owns the problem and why it becomes urgent

The project sponsor owns the go-live decision. The head of IT, operations or the managed service provider owns support afterwards, and is often not consulted on the checklist. A portfolio reset is a common trigger: when leadership reviews recent projects and finds that several went live smoothly on paper but generated weeks of disruption afterwards, support readiness becomes a gap worth closing. Other triggers are moving support to a new outsourced provider, a supplier's project team rolling off immediately after go-live, and an outage that nobody could fix quickly.

## The economic consequence

The first days after go-live are when users are least familiar with the system and most likely to need help. If support cannot respond, staff stop work or revert to old methods, and the expected benefits of the new system are delayed. Faults take longer to resolve because the support team must learn the system while fixing it. Urgent supplier engagement after the project ends is often billed at higher rates. Customers feel the effect when client-facing work is postponed. The broader pattern is covered in [why technology implementations fail after go-live](/insights/why-technology-implementations-fail-after-go-live/).

## The root cause

The first cause is that the checklist is written by the project team, which naturally focuses on its own deliverables. Support is seen as something that happens after the project rather than a condition for finishing it.

The second cause is that the support team is brought in too late. If the service desk or managed service provider first sees the system at go-live, it cannot be ready, however capable it is.

The third cause is unclear ownership of the application itself. When no one in the business is named as the system owner, support has nobody to work with on priorities and changes. A related problem is described in [business capabilities that depend on tools with no support owner](/discovery/business-capabilities-depend-on-tools-with-no-support-owner/).

## A practical intervention

Add a support readiness section to the checklist. Include named support team and system owner, administrator access in place, supplier support contract and escalation route documented, service hours and priorities agreed, known issues and workarounds in the knowledge base, and monitoring in place.

Bring support in during testing. Have the support team help users during user acceptance testing and the cutover rehearsal, so that they learn the system and its quirks before go-live.

Rehearse critical support tasks. Have the support team perform at least one restore, one user access change and one supplier escalation before go-live.

Plan hypercare. Agree a defined period after go-live with extra support, including people from the project or supplier, daily check-ins and a clear end condition.

Let support sign off. Require the head of support or managed service provider to sign the go-live checklist, alongside the sponsor and project manager.

## Diagnostic questions

- Does your go-live checklist name who will support the system on day one?
- Has the support team had administrator access and hands-on time before go-live?
- Is the supplier's support contact, contract and escalation route written down where support can find it?
- Has anyone rehearsed restoring data or recovering from a common fault?
- Does the head of support sign the go-live decision?

## What good looks like

The go-live checklist has a support readiness section with evidence for each item. The support team took part in testing and cutover, has access, knows the supplier's escalation route, and has rehearsed critical tasks. A hypercare period is planned with a defined end. The head of support signs the go-live decision. On Monday morning, the first fault is logged, routed and fixed within the agreed priority, and users barely notice.

## Where Mellorca fits

Mellorca helps businesses build support readiness into go-live checklists, prepare support teams and run hypercare, and can provide ongoing support through [managed digital operations](/services/managed-digital-operations/). Related reading on running software and platforms reliably sits under our [cloud, infrastructure and software](/topics/cloud-infrastructure-and-software/) topic.

## Practical next actions

1. Review your current go-live checklist and list every item that concerns support after launch.
2. Add the missing support readiness items: owner, access, supplier route, procedures and monitoring.
3. Invite the support team or provider into the next project's testing phase.
4. Schedule a rehearsal of restore, access change and supplier escalation before go-live.
5. Write a hypercare plan with a defined duration and end condition.
6. Make the head of support a required signatory on the go-live decision.

## Common questions

### What is hypercare?

Hypercare is a short period of elevated support immediately after go-live, often with project and supplier staff on hand. It should have a defined end condition, such as ticket volumes returning to normal.

### Can an outsourced IT provider be ready for a system it did not implement?

Yes, if it is involved before go-live. Give the provider access, hands-on time during testing and the supplier's escalation details, and include it in the go-live sign-off.

### Who should own the system after go-live?

A named business owner should own priorities and changes, with a support team or provider owning day-to-day fixes. Both should be confirmed on the go-live checklist.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. Support readiness and hypercare guidance comes from Microsoft's Dynamics 365 implementation guide; the readiness review approach comes from AWS documentation. The principles apply to other business systems. No cost figures are claimed.*
