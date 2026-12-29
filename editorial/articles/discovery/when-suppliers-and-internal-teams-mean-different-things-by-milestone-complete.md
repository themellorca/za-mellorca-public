---
hub: discovery
record_id: DISC-412
slug: when-suppliers-and-internal-teams-mean-different-things-by-milestone-complete
title: When suppliers and internal teams mean different things by 'milestone complete'
description: The supplier's report says the configuration milestone is complete and invoices for it. The internal team says it cannot be tested yet. Both are reading the same plan.
lead: The supplier's report says the configuration milestone is complete and invoices for it. The internal team says it cannot be tested yet. Both are reading the same plan.
category: Project, Delivery & Change Operations
published_date: 2026-12-29
updated_date: 2026-12-29
eyebrow: Project, Delivery & Change Operations
problem_domain: Project, Delivery & Change Operations
problem_owner: Project sponsor or contract owner, with the internal project manager
budget_owner: CFO or COO
sources:
  - Scrum Guide - Scrum Guides | https://www.scrumguides.org/scrum-guide.html
  - https://archive.treasury.gov.za/espf/LinkedDocuments/S7%287.0%29%20SPF%20GPG%20-%20Contract%20Management%20and%20Performance%20Review%20Narrative.pdf | https://archive.treasury.gov.za/espf/LinkedDocuments/S7%287.0%29%20SPF%20GPG%20-%20Contract%20Management%20and%20Performance%20Review%20Narrative.pdf
  - Use the go-live checklist to make sure your solution is ready - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist
related:
  - Project dependencies that are discussed every week but owned by nobody | /discovery/project-dependencies-discussed-every-week-but-owned-by-nobody/
  - Cutover plans with no agreed point at which to roll back | /discovery/cutover-plans-with-no-agreed-point-at-which-to-roll-back/
  - Projects that close while operational defects are still open | /discovery/projects-that-close-while-operational-defects-are-still-open/
summary: The supplier's report says the configuration milestone is complete and invoices for it. The internal team says it cannot be tested yet. Both are reading the same plan.
layout: plain
---
A property management company in Johannesburg is three months into implementing a new leasing and billing system with an external partner. The partner's monthly report shows the "configuration complete" milestone achieved, and its invoice for that milestone arrives the same week. The company's finance lead, who is responsible for testing billing, says the configuration is not complete: escalation rules for commercial leases are missing, and the deposit interest calculation has never been demonstrated. The partner's view is that the configuration workbook was signed off two months ago and everything in it has been built. The finance lead's view is that the workbook was a draft. Both sides are reporting honestly against different definitions of done.

## The problem in plain language

Suppliers and internal teams report progress against the same milestones but mean different things by "complete". A supplier often means that its own work is finished: built, configured, delivered. The internal team often means that the business has tested and accepted the result. When the definitions differ, the supplier's report and the client's experience diverge, invoices arrive for work the business does not consider done, and steering committees receive two versions of the truth.

The symptoms are disputes about whether milestones were met, milestone payments made or withheld amid disagreement, status reports from the supplier that are greener than internal ones, and testing teams that discover gaps in work reported as finished.

## What sponsors are actually trying to solve

Sponsors search for "milestone acceptance criteria supplier", "definition of done vendor contract" or "supplier says milestone complete but it isn't". What they want is a shared, written definition of what each milestone means, with acceptance by the business as the test of completion and the trigger for payment.

## What good practice says about shared definitions

Agile practice has a well-known answer for teams. The [Scrum Guide](https://www.scrumguides.org/scrum-guide.html) describes the Definition of Done as a formal description of the state of an increment when it meets the required quality measures, and says it creates transparency by giving everyone a shared understanding of what work was completed. Work that does not meet the definition is not considered part of the increment. The principle applies to any supplier relationship: done must be defined in advance and shared by both sides.

For contracts, South Africa's National Treasury [good practice guide on contract management and performance review](https://archive.treasury.gov.za/espf/LinkedDocuments/S7%287.0%29%20SPF%20GPG%20-%20Contract%20Management%20and%20Performance%20Review%20Narrative.pdf) says the key to effective contract management is a clear set of contract outputs or outcomes and active work with the supplier to deliver them. It makes the contract manager responsible for ensuring goods and services are provided as specified, and lists checking invoices and authorising payments among contract administration activities. Payment for a milestone should follow evidence that its specified output has been delivered.

Implementation guidance draws the same line between building and accepting. Microsoft's [go-live checklist](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist) for Dynamics 365 separates solution scope sign-off, solution acceptance with business stakeholder sign-off, and user acceptance testing sign-off. Completion is confirmed by the business, not declared by the builder.

## Who owns the problem and why it becomes urgent

The project sponsor or contract owner owns the definitions, and the internal project manager owns applying them. On the supplier side, the account or engagement lead owns its reporting. A portfolio reset is a common trigger: when leadership compares supplier reports with internal status across several projects and finds they disagree, the question of what milestones mean becomes urgent. Other triggers are a disputed milestone invoice, a supplier claiming a delay was caused by the client's late acceptance, and a change of supplier project manager who interprets milestones differently.

## The economic consequence

Paying for milestones that are not accepted weakens the business's position if work later proves incomplete, because the main lever, payment, has already been used. Withholding payment without clear criteria damages the relationship and can lead to disputes. Divergent reporting means steering committees make decisions on unreliable information. And gaps found late in testing cost more to fix than gaps found when a milestone is reviewed. The importance of getting this right before signing is covered in [how to scope a systems implementation properly before you sign](/insights/how-to-scope-a-systems-implementation-properly-before-you-sign/).

## The root cause

The first cause is that milestones are named, not defined. "Configuration complete" or "data migration complete" appears in the plan and contract with no description of the evidence that will prove it.

The second cause is that acceptance is not part of the milestone. Milestones are written as supplier activities, so they are complete when the supplier finishes, regardless of whether the business has accepted the result.

The third cause is that the business lets the supplier set the definitions. When the supplier's standard plan and reporting are adopted without review, its definitions become the default. A related risk is covered in [how to avoid vendor-led architecture](/insights/how-to-avoid-vendor-led-architecture/).

## A practical intervention

Define each milestone in writing. For every milestone in the plan or contract, write a short description of the evidence that will show it is complete: what is demonstrated, by whom, against which requirements.

Include business acceptance. Make acceptance by a named business owner part of every milestone that delivers something the business will use. A milestone is complete when accepted, not when built.

Tie payment to acceptance. Where milestones trigger payment, link the invoice to signed acceptance. Agree a reasonable period for acceptance so that the supplier is not held up by slow reviews.

Use one status report. Agree a single milestone report used by both supplier and client, with columns for supplier-complete and business-accepted.

Review definitions at the start. Hold a short session at the start of the project, or now if it is under way, to agree the definitions with the supplier and record them.

## Diagnostic questions

- For each milestone in your current supplier contract, is there a written description of the evidence for completion?
- Does completion require acceptance by a named business owner?
- Are milestone payments linked to signed acceptance?
- Do the supplier's status report and your internal report show the same milestone status?
- Who on your side decides whether a milestone has been met?

## What good looks like

Every milestone has a short written definition agreed by both sides. Business acceptance by a named owner is part of every relevant milestone and is the trigger for payment, within an agreed review period. Supplier and client share one status report that shows both delivery and acceptance. Disagreements about whether a milestone is done are rare, and when they happen they are settled against the written definition.

## Where Mellorca fits

Mellorca helps businesses write milestone definitions and acceptance criteria, review supplier plans and contracts and act as the client-side delivery lead, through [systems implementation and integration](/services/systems-implementation-integration/). Related reading on choosing and managing systems as the business grows sits under our [systems strategy and growth](/topics/systems-strategy-and-growth/) topic.

## Practical next actions

1. List every milestone in your current supplier plan and contract.
2. Write a short definition of the evidence required for each one.
3. Name the business owner who must accept each milestone.
4. Agree the definitions with the supplier and record them alongside the contract.
5. Link milestone invoices to signed acceptance, with an agreed review period.
6. Replace separate status reports with one shared report showing delivery and acceptance.

## Common questions

### Is it fair to make supplier payment depend on our acceptance?

Yes, if the criteria are written in advance and the business commits to reviewing within an agreed period. That protects both sides: the business pays for accepted work, and the supplier is not held up by slow decisions.

### What if the contract is already signed without milestone definitions?

Agree definitions with the supplier now and record them as a schedule or a project document both sides sign. Most suppliers prefer clarity to disputes.

### Who should accept a milestone on the business side?

The person who owns the process the deliverable supports, such as the finance lead for billing configuration. The project manager coordinates acceptance but should not accept on the business's behalf.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. The Definition of Done principle comes from the Scrum Guide, contract management duties from South Africa's National Treasury good practice guide, and acceptance sign-offs from Microsoft's Dynamics 365 go-live checklist. This article is not legal advice on contract terms. No cost figures are claimed.*
