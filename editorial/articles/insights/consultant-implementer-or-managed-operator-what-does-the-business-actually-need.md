---
hub: insights
record_id: INS-481
slug: consultant-implementer-or-managed-operator-what-does-the-business-actually-need
title: Consultant, Implementer or Managed Operator: What Does the Business Actually Need?
description: Advice, delivery and ongoing operation are different jobs. How to tell which one your business needs now, what each should hand over, and how to combine them without losing control.
lead: Advice, delivery and ongoing operation are different jobs. How to tell which one your business needs now, what each should hand over, and how to combine them without losing control.
category: Software Selection
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Software Selection
sources:
  - Section 21 Security measures regarding information processed by operator - POPIA | https://popia.co.za/section-21-security-measures-regarding-information-processed-by-operator/
  - https://inforegulator.org.za/popia/ | https://inforegulator.org.za/popia/
  - Granular delegated admin privileges (GDAP) introduction - Partner Center | https://learn.microsoft.com/en-us/partner-center/customers/gdap-introduction
related:
  - What Questions Should You Ask Before Hiring a Systems Partner? | /insights/what-questions-should-you-ask-before-hiring-a-systems-partner/
  - What Should an Operations Leader Know Before Buying Automation? | /insights/what-should-an-operations-leader-know-before-buying-automation-ten-questions/
  - Why Cheap Software Can Create Expensive Work | /insights/why-cheap-software-can-create-expensive-work-for-your-team/
summary: Advice, delivery and ongoing operation are different jobs. How to tell which one your business needs now, what each should hand over, and how to combine them without losing control.
layout: plain
---
A Gqeberha engineering firm knew its systems were holding it back. Quotes took too long, job costing was unreliable, and the directors could not see work in progress. Over two years it hired a consultant who produced a thorough diagnostic report, then an implementer who configured a new job management system, then, when the system started drifting and integrations broke, a third firm on a monthly retainer. Each firm did what it was hired to do. Yet the business still felt that nobody owned the outcome, and it had paid for parts of the same work three times.

The problem was not the quality of the firms. It was that the business had not been clear about which kind of help it needed at each point, or what each type of partner should leave behind for the next. Consultants, implementers and managed operators do different jobs. Knowing the difference saves money and frustration.

## Three different jobs

### The consultant: deciding what to do

A consultant's job is to help you understand your situation and decide what to do about it. Good consulting work produces a diagnosis of the real problems, options with their trade-offs, a recommendation and a plan. The deliverable is clarity and a decision, not a working system. Our article on [what a digital systems audit should tell you](/insights/what-a-digital-systems-audit-should-actually-tell-you/) describes good diagnostic output.

You need a consultant when you are not sure what the problem is, when internal opinions conflict, or when a large decision such as replacing a core system needs independent analysis.

### The implementer: making the change

An implementer's job is to deliver a defined change: configure a system, build integrations, migrate data, train staff and get to go-live. The deliverable is a working solution that meets agreed requirements, plus the documentation and training needed to use it.

You need an implementer when you know what you want to achieve and need skilled hands to build it. The risk is engaging one before the problem is clear, which tends to produce whatever the implementer's preferred product does well. Our piece on [avoiding vendor-led architecture](/insights/how-to-avoid-vendor-led-architecture/) covers that trap.

### The managed operator: keeping it running and improving

A managed operator's job is to run and look after systems on an ongoing basis: monitoring integrations and automations, handling failures, applying changes safely, managing access, keeping documentation current and making steady improvements. The deliverable is reliable operation over time. Our article on [what managed digital operations actually means](/insights/what-managed-digital-operations-actually-means/) explains the role in more detail.

You need a managed operator when your business depends on systems that need regular attention and you do not have, or do not want, the in-house skills to provide it.

## How to tell which you need now

A few questions usually settle it:

- **Can you describe the problem in a sentence everyone agrees with?** If not, start with diagnosis.
- **Do you know what "done" looks like for the change?** If yes, you are ready for implementation.
- **Are your current systems mostly right, but unreliable or slowly degrading?** That is an operations need, not a new project.
- **Does anyone inside the business own the systems day to day?** If not, ongoing operation needs an owner, internal or external.

Many businesses need all three over time, in sequence. The mistake is buying one when you need another: commissioning a new implementation to fix what is really an operations problem, or retaining an operator to make decisions that need diagnosis first.

## Watch for blurred roles

Overlap between roles is not always bad, but it can hide conflicts of interest. A consultant who also sells implementation may recommend more implementation. An implementer who also offers support may have little incentive to make the system easy for anyone else to maintain. An operator paid by the hour for incidents may not prioritise preventing them. None of this implies bad faith; it means you should notice the incentives and ask for safeguards, such as clear deliverables at each stage and the freedom to use a different firm for the next one.

## Insist on handover at every boundary

The engineering firm's real loss came from weak handovers. The consultant's report was not written in a form the implementer could build from, and the implementer left little documentation for the operator. Each new firm spent weeks rediscovering what the last had known.

Agree at the start what each partner must hand over:

- **Consultant:** a written diagnosis, the options considered, the decision and its reasons, and requirements clear enough to brief an implementer.
- **Implementer:** configuration records, integration documentation, data mappings, test results, admin guides and runbooks, with all accounts registered to the business.
- **Managed operator:** regular reports, a current inventory of systems and integrations, up-to-date runbooks, and a documented exit process.

Our article on [what happens when the only person who understands the system leaves](/insights/what-happens-when-the-only-person-who-understands-the-system-leaves/) shows what is at stake when handovers fail.

## Control access and data, whichever partner you use

Implementers and operators usually need administrative access to your systems and often handle personal information. Under South Africa's Protection of Personal Information Act, a party that processes personal information on your behalf is an operator. Section 21, as set out on [popia.co.za](https://popia.co.za/section-21-security-measures-regarding-information-processed-by-operator/), requires a written contract ensuring the operator establishes and maintains appropriate security measures, and requires the operator to notify you without delay if it has reasonable grounds to believe personal information has been accessed without authorisation. The Information Regulator's [POPIA guidance page](https://inforegulator.org.za/popia/) also notes that, after such a compromise, the notification duty rests with you as the responsible party.

Access itself should be limited and reviewable. Microsoft's [granular delegated admin privileges](https://learn.microsoft.com/en-us/partner-center/customers/gdap-introduction) model for partners is a useful reference: partner access is least-privileged, time-bound and must be explicitly granted by the customer, rather than broad and permanent by default. Whatever platforms you use, apply the same principles: named accounts for each partner, only the permissions their role needs, access that expires or is reviewed, and all system and integration accounts owned by the business, not the partner.

## Keep an internal owner

No external partner can own your business outcomes. Someone inside the business needs to own the systems agenda: setting priorities, accepting deliverables, holding partners to account and keeping the overall picture. In a small firm this may be a director or an operations manager for a few hours a week. Without that person, even excellent partners end up working to their own interpretation of what you need.

## What the engineering firm changed

The firm appointed its operations director as internal systems owner. It asked its managed operator to produce a full inventory and documentation set in the first two months, with all accounts transferred to the firm's own name. Future projects were scoped with a short diagnostic phase first, and implementers were contracted to deliver documentation to the operator's standard before final payment. A year later, the directors could name who was responsible for each system and what each partner was accountable for.

## Practical next actions

1. Decide whether your current need is diagnosis, delivery of a defined change, or reliable ongoing operation, using the four questions above.
2. Appoint an internal systems owner with time to set priorities and accept partner deliverables.
3. Write the required handover deliverables into every consultant, implementer and operator agreement before work starts.
4. Put a written operator agreement covering security measures and breach notification in place with any partner that handles personal information.
5. Give each partner named, least-privilege accounts that are reviewed regularly, and keep all system and integration accounts registered to the business.
6. Note where one firm plays more than one role and agree safeguards, such as stage deliverables and freedom to change partner.
