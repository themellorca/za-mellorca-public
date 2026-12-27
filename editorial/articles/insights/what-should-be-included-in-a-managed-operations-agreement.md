---
hub: insights
record_id: INS-386
slug: what-should-be-included-in-a-managed-operations-agreement
title: What Should Be Included in a Managed Operations Agreement?
description: A checklist of the sections a managed operations contract needs: named scope, responsibilities, measurable service levels, change control, credential ownership, POPIA operator terms and a clean exit.
lead: A checklist of the sections a managed operations contract needs: named scope, responsibilities, measurable service levels, change control, credential ownership, POPIA operator terms and a clean exit.
category: Systems Implementation
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Systems Implementation
sources:
  - Section 21 Security measures regarding information processed by operator - POPIA | https://popia.co.za/section-21-security-measures-regarding-information-processed-by-operator/
  - Section 20 Information processed by operator or person acting under authority - POPIA | https://popia.co.za/section-20-information-processed-by-operator-or-person-acting-under-authority/
  - Google SRE - Defining slo: service level objective meaning | https://sre.google/sre-book/service-level-objectives/
related:
  - How to scope a systems implementation properly | /insights/how-to-scope-a-systems-implementation-properly-before-you-sign/
  - What Belongs in an Implementation Plan | /insights/the-parts-of-a-sound-systems-implementation-plan/
  - How to Prevent Requirements From Growing Without Control | /insights/how-to-prevent-requirements-from-growing-without-control/
summary: A checklist of the sections a managed operations contract needs: named scope, responsibilities, measurable service levels, change control, credential ownership, POPIA operator terms and a clean exit.
layout: plain
---
When a business hands the day-to-day running of its systems, integrations and automations to an outside provider, the agreement it signs becomes the operating manual for the relationship. Too often that document is a generic IT support contract with a monthly fee, a vague promise of "best efforts" and a list of response times that nobody can measure. It works while things are calm. It fails the first time an integration silently stops, a key staff member leaves, or the business wants to change provider.

If you are still deciding whether this kind of service is what you need, start with our explanation of [what managed digital operations actually means](/insights/what-managed-digital-operations-actually-means/). This article assumes you have decided, and sets out the sections a sound agreement should contain, with the questions to ask about each. It is a practical checklist, not legal advice; have the final document reviewed by a qualified adviser.

## 1. A named scope, not a category

"Support for business systems" is not a scope. The agreement should include, usually as a schedule, a list of what is covered: each application, integration, automated workflow, report and data store, with its business purpose and its criticality. Equally important is a list of what is excluded, such as end-user devices, telephony or a particular legacy system. Agree how items are added or removed, because the list will change as the business does.

## 2. Who does what

For each area in scope, state who is responsible for doing the work, who approves it and who must be informed. Typical points of confusion include who manages supplier licences, who deals with the software vendors' own support desks, who approves changes to user access, and who tells staff about planned downtime. A short responsibility table prevents most disputes before they start. Our article on [why software ownership needs to be explicit](/insights/why-software-ownership-needs-to-be-explicit/) explains why the business must keep an internal owner even when the work is outsourced.

## 3. Service levels that can be measured

Service levels should describe outcomes the business cares about, measured in a way both parties can check. Google's site reliability engineering book, in its chapter on [service level objectives](https://sre.google/sre-book/service-level-objectives/), draws a useful distinction: an indicator is the thing you measure, an objective is the target for it, and an agreement attaches consequences to meeting or missing the target. The same chapter warns against setting targets simply based on current performance and recommends keeping them simple.

In practice, the agreement should define, for each criticality level: how quickly the provider will detect a failure (not just respond once you report it), how quickly they will respond, the target time to restore service, the hours of cover, and how South African public holidays and month-end peaks are handled. State what happens if targets are missed, whether service credits, an escalation meeting or a right to terminate. Our article on [service levels for business-critical automations](/insights/what-service-levels-make-sense-for-business-critical-automations/) goes deeper into choosing the targets themselves.

## 4. Incident handling and escalation

Set out how incidents are reported, how they are classified, who is contacted at each level on both sides, and how the business is kept informed while an incident is open. Ask for a written review after any serious incident, explaining the cause and what will prevent a repeat. Include current contact details as a schedule that can be updated without amending the whole agreement.

## 5. Change control

Ongoing operations always involves change: new fields, adjusted workflows, new users, supplier updates. The agreement should separate routine changes included in the fee from requested changes that are quoted separately, and define how each is requested, approved, tested and recorded. It should also require the provider to tell you before making changes that could affect how staff work. Our guide on [managing small system changes without creating chaos](/insights/how-to-manage-small-system-changes-without-creating-chaos/) describes a proportionate process.

## 6. Access, accounts and credentials

This section is frequently missing and becomes critical at exit. The agreement should state that all system accounts, administrator credentials, domain registrations, API keys and subscriptions belong to the business, are registered in its name where possible, and are held in a place the business controls. Provider staff should use individual named accounts with only the access they need, not a shared administrator login. Access should be removed promptly when a provider staff member leaves the account.

## 7. Data protection obligations

A managed operations provider that can see customer, staff or supplier records is very likely processing personal information on your behalf. Under the Protection of Personal Information Act, that makes them an operator. [Section 21](https://popia.co.za/section-21-security-measures-regarding-information-processed-by-operator/) requires the responsible party to ensure, through a written contract, that the operator establishes and maintains the security measures required by section 19, and requires the operator to notify the responsible party immediately where there are reasonable grounds to believe personal information has been accessed by an unauthorised person. [Section 20](https://popia.co.za/section-20-information-processed-by-operator-or-person-acting-under-authority/) requires anyone processing on your behalf to do so only with your knowledge or authorisation and to treat the information as confidential.

The agreement should therefore cover the security measures expected, breach notification, confidentiality, where data is stored and whether it leaves South Africa, use of subcontractors, and the return or deletion of data at the end of the relationship.

## 8. Reporting and review

Ask for a regular report, monthly for most businesses, covering service level performance, incidents, changes made, open risks and recommendations. Pair it with a review meeting at a set frequency where someone from the business with authority to make decisions attends. Without this, a managed service quietly becomes a reactive help desk.

## 9. Documentation and knowledge

Require the provider to maintain current documentation of the systems in scope: what connects to what, how automations work, where configuration lives, and how to recover from common failures. State that this documentation belongs to the business and is accessible to it at any time, not only at the end of the contract.

## 10. Fees and what changes them

Be clear about what the fixed fee includes, what is billed additionally and at what rates, how pass-through costs such as software licences are handled, and how annual increases are calculated. Ambiguity here is the most common source of friction in otherwise healthy relationships.

## 11. Exit and handover

Every agreement should assume it will end one day. Specify the notice period, the provider's obligations during handover (including a reasonable number of hours of assistance to a new provider or internal team), the return of all credentials, documentation and data, and confirmation of deletion of any copies the provider holds. Our article comparing [consultants, implementers and managed operators](/insights/consultant-implementer-or-managed-operator-what-does-the-business-actually-need/) touches on why a clean exit path protects both sides.

## A hypothetical example

Consider a hypothetical professional services firm in Pretoria whose systems were looked after by a freelance specialist under an informal arrangement. When the specialist emigrated, the firm discovered that its domain, its automation platform subscription and the administrator password for its practice-management system were all registered to the specialist personally. Recovering them took weeks. When the firm later appointed a managed operations provider, it insisted on sections 6, 9 and 11 above before anything else.

## Practical next actions

1. List every system, integration and automation you expect to be covered, with its purpose and criticality, and attach it as a scope schedule.
2. Draw up a one-page responsibility table showing who does, approves and is informed for each area.
3. Define measurable detection, response and restore targets per criticality level, with consequences for missing them.
4. Confirm in writing that all accounts, credentials, subscriptions and documentation belong to the business and are accessible to it.
5. Include operator obligations for personal information, including security measures and immediate breach notification.
6. Write the exit and handover process into the agreement before signing, and have the final document reviewed by a qualified adviser.
