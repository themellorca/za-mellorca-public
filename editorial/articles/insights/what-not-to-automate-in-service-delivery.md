---
hub: insights
record_id: INS-320
slug: what-not-to-automate-in-service-delivery
title: What Not to Automate in Service Delivery
description: Some service delivery work should stay with people: decisions that significantly affect customers, complaints, safety sign-offs, rare cases and unsettled processes. How to recognise them and support them well.
lead: Some service delivery work should stay with people: decisions that significantly affect customers, complaints, safety sign-offs, rare cases and unsettled processes. How to recognise them and support them well.
category: Automation
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Automation
sources:
  - Recommendations for implementing automation - Power Platform | https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/automate-tasks
  - Section 71 Automated decision making - POPIA | https://popia.co.za/section-71-automated-decision-making/
  - https://inforegulator.org.za/popia/ | https://inforegulator.org.za/popia/
related:
  - What to Automate in Service Delivery | /insights/what-to-automate-in-service-delivery/
  - What should be automated inside a CRM? | /insights/crm-tasks-worth-automating-first/
  - What should never be automated inside a CRM? | /insights/crm-actions-that-should-stay-with-a-person/
summary: Some service delivery work should stay with people: decisions that significantly affect customers, complaints, safety sign-offs, rare cases and unsettled processes. How to recognise them and support them well.
layout: plain
---
Once a service business has seen automation save time on confirmations, job cards and invoices, there is a natural pull to automate more. Why not let the system decide which jobs to accept, respond to complaints, reject warranty claims that fall outside the rules or close jobs automatically after a set number of days? Some of those ideas are sound. Others quietly remove judgement from the points where customers notice it most, and the cost shows up later as lost accounts, disputes or regulatory questions.

Knowing what not to automate is as valuable as knowing what to automate. This article sets out the kinds of service delivery work that should usually stay with people, explains why, and shows how to support that work with systems without handing over the decision.

## Why the boundary matters

Automation is good at doing the same thing correctly many times. It is poor at noticing when a situation is different from the ones it was designed for. In service delivery, the moments that differ from the norm are often the moments that decide whether a customer stays. Microsoft's well-architected guidance on [implementing automation](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/automate-tasks) frames this directly: automate tasks that do not benefit from human insight and adaptability, and do not prioritise tasks that occur rarely or need complex scripts to handle variable situations. It also warns that automatic approvals in high-risk settings need tightly defined, tested criteria.

## 1. Decisions that significantly affect a customer

Declining a service request, refusing a warranty claim, suspending an account, applying a penalty or deciding a customer is not creditworthy all have real consequences for the person on the other side. South Africa's data protection law addresses part of this. Section 71 of the Protection of Personal Information Act, as published on [popia.co.za](https://popia.co.za/section-71-automated-decision-making/), says a person may not be subject to a decision with legal consequences or significant effect that is based solely on automated processing intended to profile them, for example on creditworthiness, reliability or conduct. The exceptions include decisions connected to a contract where appropriate measures protect the person's interests, which must include a chance to make representations and enough information about the underlying logic to do so.

This is not legal advice, and you should confirm your position with a qualified adviser. The operational lesson is that decisions of this kind need either a human decision-maker or a deliberate review route, and the system should be designed with that in mind from the start.

## 2. Complaints and upset customers

Automated acknowledgements for complaints are useful: they confirm receipt and give a reference number. Automated responses that attempt to resolve complaints are risky. A customer who is already unhappy reads a templated answer as a sign that nobody is listening. Route complaints to a named person, use automation to track how long they have been open and to alert a manager if they age, and keep the reply human. The Information Regulator's [POPIA resource page](https://inforegulator.org.za/popia/) also describes customers' rights to object to processing and to ask for inaccurate information to be corrected; those requests deserve the same human attention.

## 3. Safety, compliance and quality sign-offs

Electrical certificates of compliance, gas installation sign-offs, food safety checks and similar attestations carry personal and professional accountability. Systems can prepare the paperwork, check that all fields and photographs are present, and file the result. The sign-off itself should remain an act by a qualified person who has looked at the work. An automation that marks a job "compliant" because a form was submitted creates a record nobody actually verified.

## 4. Rare cases and genuine exceptions

Every service business has jobs that do not fit: the client with unusual access requirements, the installation on a heritage building, the order that combines three service types. Trying to automate these produces complicated rules that break on the next unusual case. A better design is for the automation to recognise that a job falls outside its rules and hand it to a person with the full context. Our article on [escalating automation exceptions to humans](/insights/how-to-escalate-automation-exceptions-to-humans/) explains how to build that handover.

## 5. Processes that have not settled

If a service is new, being redesigned or done differently by each team, automating it locks in a version that is about to change. Wait until the process has run consistently for a while. The same Microsoft guidance suggests that when you decide not to automate an operation, you document the manual process as a step-by-step checklist, which reduces errors and makes later automation easier. Our piece on [when a checklist is better than automation](/insights/when-a-checklist-is-better-than-automation/) covers this choice.

## 6. Relationship moments

The call after a difficult job, the conversation about renewing a large contract, the apology for a missed appointment: these are moments where customers judge whether they matter to you. A system can remind someone to make the call and supply the context. It should not replace the call with a message.

## Support the human step well

Keeping a step manual does not mean leaving it unsupported. When a workflow hands a decision to a person, the guidance on hybrid processes says to give that person the context and information needed to decide well. In practice that means presenting the job history, prior communications and relevant rules on one screen, recording the decision and the reason, and tracking how long decisions take so that the human step does not become the bottleneck.

## A hypothetical example

Consider a hypothetical Bloemfontein appliance repair company that automated warranty claim handling. Claims outside the standard terms were rejected automatically with a templated message. Within a quarter, several long-standing commercial customers escalated rejected claims to the owner, and some had valid reasons the rules did not capture. The company kept automated intake and checking but changed the workflow so that any claim the rules would reject goes to a service manager with the full history, who decides and replies personally. Disputes dropped, and the manager's review takes minutes per claim because the system prepares everything.

For more on drawing automation boundaries, see our [AI and automation topic page](/topics/ai-and-automation/). Our [business automation service](/services/business-automation/) designs workflows that keep people at the decision points that matter.

## Practical next actions

1. List every automated or planned step in your service delivery process that makes or communicates a decision to a customer.
2. Mark any that significantly affect the customer, and confirm each has a human decision-maker or review route.
3. Route complaints and data protection requests to named people, with automated tracking but human replies.
4. Keep qualified sign-offs as a deliberate act by a person, and use systems only to prepare and file the record.
5. Write checklists for processes you are not yet automating, and revisit them once they are stable.
6. Design every human step with the context the decision-maker needs on one screen.

## Common questions

### Is it illegal to automate decisions about customers in South Africa?

Not in general, but POPIA section 71 restricts decisions with significant effect that are based solely on automated profiling, subject to exceptions. Take legal advice on your specific case and design a human review route where it applies.

### Should complaints ever be handled automatically?

Acknowledging receipt and tracking age can be automated safely. The response and resolution should come from a person who understands the situation.

### Does keeping steps manual mean losing efficiency?

Not if the manual step is well supported. When the system prepares the context and records the decision, a person can often decide in minutes.
