---
hub: insights
record_id: INS-387
slug: what-should-not-be-included-in-managed-digital-operations
title: What Should Not Be Included in Managed Digital Operations?
description: Ownership, POPIA accountability, process decisions, vendor platforms, device support and new projects belong outside a managed operations fee.
lead: Ownership, POPIA accountability, process decisions, vendor platforms, device support and new projects belong outside a managed operations fee.
category: Digital Operations
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Digital Operations
sources:
  - Shared responsibility in the cloud - Microsoft Azure | https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility
  - Section 8 Responsible party to ensure conditions for lawful processing - POPIA | https://popia.co.za/section-8-responsible-party-to-ensure-conditions-for-lawful-processing/
  - Plan your support operations to provide effective support - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/transition-to-support-operations
related:
  - Why technology implementations fail after go-live | /insights/why-technology-implementations-fail-after-go-live/
  - What a digital systems audit should actually tell you | /insights/what-a-digital-systems-audit-should-actually-tell-you/
  - Why business systems need ongoing stewardship | /insights/why-business-systems-need-ongoing-stewardship/
summary: Ownership, POPIA accountability, process decisions, vendor platforms, device support and new projects belong outside a managed operations fee.
layout: plain
---
Managed digital operations should not include the decisions, ownership and accountability that must stay with the business: owning its data and accounts, deciding how its processes work, carrying its legal responsibilities, and doing its staff's day-to-day work. It should also leave out work that belongs to someone else, such as the software vendor's own platform and general device support, and it should not quietly absorb new projects into a monthly fee. Clear exclusions are what make the included services dependable.

Most discussion of managed services focuses on what the provider will do. The boundary is just as important. When it is vague, two things go wrong. Either the provider becomes the default answer for anything with a screen, so priorities blur and costs creep, or each side assumes the other is handling something, and nobody is. Both failures usually surface at the worst moment: during an outage, a data breach or a change of provider.

If you are still working out what this kind of service covers, our explanation of [what managed digital operations actually means](/insights/what-managed-digital-operations-actually-means/) is the place to start. This article is about the edges.

## 1. Ownership of data, accounts and access decisions

A provider can administer your systems. It should not own them. Domains, software subscriptions, administrator accounts and the data itself should be registered to and controlled by the business, with the provider working through named accounts that can be removed.

Cloud vendors draw the same line between themselves and their customers. Microsoft's explanation of [shared responsibility in the cloud](https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility) says that for every type of deployment, the customer owns its data and identities, and always retains responsibility for data, endpoints, user accounts and access management. A managed operator can carry out much of that work for you, but it cannot take over the ownership. Our article on [why software ownership needs to be explicit](/insights/why-software-ownership-needs-to-be-explicit/) explains why an internal owner must remain even when the work is outsourced.

## 2. Legal accountability for personal information

Under the Protection of Personal Information Act, the business that decides why and how personal information is processed is the responsible party. [Section 8](https://popia.co.za/section-8-responsible-party-to-ensure-conditions-for-lawful-processing/) says the responsible party must ensure the conditions for lawful processing, and the measures that give effect to them, are complied with when the purpose and means are determined and during the processing itself.

A provider handling your systems will have obligations of its own, and the agreement should set them out. What it cannot do is take over your accountability. Deciding what personal information you collect, how long you keep it and who may see it are business decisions. An agreement that implies the provider is "responsible for POPIA compliance" misdescribes the law and invites complacency.

## 3. Decisions about how the business works

A good operator will spot that an approval step causes delays, or that two teams capture the same customer twice, and will recommend changes. It should not decide them. Who approves discounts, which customers get credit, how returns are handled and what the sales process looks like are management decisions. Write into the agreement that the provider recommends and implements, and the named business owner approves.

The reverse also matters. A provider asked to "just make the system do what sales wants" without a business decision behind it will end up arbitrating between departments, which is not its job and damages trust on all sides.

## 4. The vendor's platform itself

If you use cloud software, the vendor runs the data centres, servers, operating systems and core application. The Microsoft shared responsibility model shows that in software as a service the physical hosts, network and operating system sit with the provider of the platform, while configuration, settings, identities and data stay with the customer. Your managed operator therefore cannot fix the vendor's outage or bug. What it should include is detecting the problem, logging it with the vendor, keeping you informed and arranging a workaround. State that boundary explicitly so that service levels are not measured against things the operator cannot control.

## 5. General IT support, unless deliberately added

Laptop repairs, printer faults, Wi-Fi, phone systems and new-starter hardware are important, but they are a different discipline from operating business applications, integrations and automations. Many businesses buy them from a different provider, or from the same provider under a separate schedule. If they are excluded, say so and name who does provide them, so that staff know where to go.

## 6. New projects and major changes

A managed operations fee should cover keeping things running and routine, agreed changes. It should not silently include implementing a new platform, building a major integration or redesigning a department's workflow. Those need their own scope, plan, budget and acceptance. Microsoft's guidance on [planning support operations](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/transition-to-support-operations) makes a similar distinction for its own customers, recommending that organisations define the scope of the support team's responsibilities for changes and have a clear process for reviewing, prioritising and approving new requirements.

A simple test helps: if a piece of work would need a plan of more than a few days, user testing or training, it is probably a project, and it belongs outside the monthly fee.

## 7. Being the only one who knows

Strictly, this is not a service to exclude but an outcome to rule out. The agreement should not allow the provider to become the only holder of credentials, configuration knowledge or recovery steps. Documentation, access and knowledge transfer belong to the business throughout, not only at exit. Our article comparing [consultants, implementers and managed operators](/insights/consultant-implementer-or-managed-operator-what-does-the-business-actually-need/) touches on why that independence protects both sides.

## 8. Professional advice and staff work

Operators look after systems; they are not your tax practitioner, auditor or lawyer, and the agreement should not suggest they give that advice. Nor should a managed operations agreement drift into doing the business's operational work, such as capturing supplier invoices or answering customer queries. That is outsourced administration, a separate service with different skills and risks.

## How to write the boundary

For each exclusion, record three things: what is excluded, who is responsible instead, and what the provider will still do at the edge, such as logging a vendor fault or referring a device issue to your IT supplier. Grey areas will remain, so agree who decides when something new arrives. For example, a Gqeberha manufacturer might list its ERP vendor's platform, office hardware and its payroll bureau's systems as excluded, each with an owner and an escalation contact, and require the business owner to classify anything uncertain within two working days.

## Practical next actions

1. List everything you assume a managed operations provider would handle and mark each item as included, excluded or a separate project.
2. For every exclusion, name who is responsible instead and what the provider still does at the boundary.
3. Confirm in writing that data, accounts, subscriptions and documentation belong to the business and that process decisions stay with a named business owner.
4. Remove any wording that suggests the provider carries your POPIA accountability, and set out its operator obligations separately.
5. Agree a simple test for when a request becomes a project and who classifies uncertain requests.

Our [managed digital operations](/services/managed-digital-operations/) service is scoped this way, and the [resilience and key-person risk](/topics/resilience-and-key-person-risk/) topic page covers the wider question of not depending on any one party.

## Common questions

### Can a managed operations provider take responsibility for our POPIA compliance?

It can take on obligations as an operator, set out in the agreement, but section 8 places accountability for lawful processing on the responsible party. The business must still decide what it collects, why and for how long.

### Why not include everything and keep it simple?

An all-inclusive scope tends to blur priorities and absorb projects into a fee that was not priced for them. Clear exclusions let the provider focus on the systems that matter most and make service levels measurable.

### Who fixes it when the software vendor has an outage?

The vendor fixes its own platform. Your operator should detect the problem, raise it with the vendor, keep you informed and arrange a workaround where possible.
