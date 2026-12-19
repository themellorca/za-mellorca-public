---
hub: patterns
record_id: PAT-150
slug: signs-onboarding-should-be-designed-as-a-workflow
title: The Signs That Client Onboarding Should Be Designed as a Workflow
description: Onboarding often starts as a few emails and a checklist, then quietly becomes one of the most complex processes in the business. Eight signs it has outgrown that, and what a designed version looks like.
lead: Onboarding often starts as a few emails and a checklist, then quietly becomes one of the most complex processes in the business. Eight signs it has outgrown that, and what a designed version looks like.
category: Client Onboarding & Service Delivery
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Client Onboarding & Service Delivery
pattern_family: Client Onboarding & Service Delivery
observable_condition: Client onboarding still runs on email threads, a checklist and the memory of one or two people, even though it now involves several departments, compliance checks, documents and systems.
primary_identification: Outgrown informality: onboarding has become a multi-party process with states, dependencies and exceptions, but it is still managed as a set of personal tasks rather than as a designed workflow.
commercial_value_dimensions: Time-to-revenue, onboarding capacity, compliance risk, client first impression and scalability
sources:
  - Overview of using Microsoft Forms and Power Automate - Power Automate | https://learn.microsoft.com/en-us/power-automate/forms/overview
  - Continuous Flow - Lean Enterprise Institute | https://www.lean.org/lexicon-terms/continuous-flow/
  - SAICA - The Financial Intelligence Centre | https://www.saica.org.za/anti-money-laundering-aml/the-financial-intelligence-centre
related:
  - When client onboarding becomes a growth constraint | /patterns/when-client-onboarding-becomes-a-growth-constraint/
  - The Cost of Onboarding That Cannot Handle Volume | /patterns/the-cost-of-onboarding-that-cannot-handle-volume/
  - When Service Delivery Begins Without a Clear Operational Handoff | /patterns/when-service-delivery-begins-without-a-clear-operational-handoff/
summary: Onboarding often starts as a few emails and a checklist, then quietly becomes one of the most complex processes in the business. Eight signs it has outgrown that, and what a designed version looks like.
layout: plain
---
## Observable condition

When a Johannesburg accounting and payroll bureau was small, onboarding a new client meant a partner sending a welcome email, asking for a few documents and setting up the client in the accounting software. It took a day or two and worked well.

Five years later the same onboarding involves an engagement letter, identity and company verification, a risk rating, bank details, SARS registrations, payroll data, access to the client's systems, a billing setup and an introduction to the team that will do the monthly work. Four people touch it. It still runs on a welcome email, a checklist in a shared folder and the memory of the office manager.

Nobody decided to keep it informal. It simply grew one step at a time, and each step was added to the existing routine.

## Realisation

The realisation is that onboarding has quietly become a process, with dependencies, states, owners and exceptions, while it is still being run as a list of tasks. A checklist tells you what should happen. It does not tell you what has happened, who is waiting for whom, or which clients are stuck.

Lean thinking describes the ideal of [continuous flow](https://www.lean.org/lexicon-terms/continuous-flow/), where items move through a series of steps with each step producing only what the next one needs. Informal onboarding is the opposite: work moves in bursts when someone remembers, and steps wait for information that was never requested.

**Realisation prompt:** if you asked today how many clients are partway through onboarding and what each one is waiting for, how long would it take to get a reliable answer?

## Identification

This is a pattern of outgrown informality. The visible symptom is an onboarding routine that works for most clients but produces regular surprises. The common assumption is that a better checklist or a more careful person will fix it. The structural cause is that onboarding now has the characteristics of a workflow, several parties, required information, compliance gates and hand-offs, but has never been designed as one.

Earlier patterns describe what this looks like in practice, including [when client onboarding starts with a chain of emails](/patterns/when-client-onboarding-starts-with-a-chain-of-emails/). This article is a recognition test. It lists the signs that informality has run its course, so that the decision to redesign is made deliberately rather than after a failure.

## Diagnosis: the signs

- **More than two departments are involved.** Once sales, finance, operations and IT all have steps, handoffs multiply and a single checklist owner cannot see them all.
- **Some steps cannot start until others finish.** Billing waits for a signed engagement letter, system access waits for verification. Dependencies like these need sequencing, not a flat list.
- **You collect the same details more than once.** The client fills in a form, then emails documents, then answers questions by phone, and staff retype the answers into several systems.
- **Compliance evidence must be kept.** Where the business is an accountable institution under the Financial Intelligence Centre Act, or has similar obligations, onboarding includes due diligence steps and records that must be retrievable later. [SAICA's summary of FIC obligations](https://www.saica.org.za/anti-money-laundering-aml/the-financial-intelligence-centre) lists customer due diligence and record keeping among the areas covered by FIC guidance.
- **Status questions are common.** Clients and colleagues regularly ask where an onboarding stands, and the answer requires asking a person.
- **Exceptions are handled from scratch.** A missing document or an unusual company structure stalls the process because there is no agreed route for it.
- **Onboarding quality depends on who runs it.** When the usual person is on leave, steps are missed.
- **Volume is rising.** The routine copes at two new clients a month but strains at six, and a campaign or a large contract would overwhelm it.

Three or more of these signs usually means the informal approach is costing more than it saves.

## Commercial impact

The commercial value at stake is time-to-revenue, onboarding capacity, compliance risk and the client's first impression.

In most service businesses billing cannot start until onboarding is complete, so every day a client spends waiting in an unmanaged queue is a day of delayed revenue. The Impact note on [manual onboarding through email and checklists](/impact/manual-customer-onboarding-email-checklists-revenue-delay-cost/) traces how that delay accumulates.

Capacity is capped by the people who hold the process in their heads. Growth plans that assume the business can onboard more clients quickly often fail at exactly this point.

Compliance exposure grows quietly. A due diligence step that was skipped or not recorded may not matter until an inspection or an incident, when it matters a great deal.

And onboarding is the client's first real experience of how the business operates after the sale. Repeated requests and silence at this stage colour the relationship for a long time.

## Common misidentification

A common response is to improve the checklist: more items, more detail, a new template. That improves recall but still leaves the business blind to status and dependencies.

Another is to buy a dedicated onboarding platform before the process is defined. The tool then reproduces the informal routine in a new interface.

A third is to treat the problem as a staffing one and add an onboarding coordinator. That can help, but without a designed process the coordinator becomes the new single point of memory.

## Possibility

A designed onboarding workflow has a clear trigger, such as a signed engagement, a defined set of states, an owner for each state, a single intake that collects information once, rules for common exceptions and a status everyone can see. Steps that can run in parallel do. Steps that depend on others start automatically when their prerequisites are met.

This does not require large systems. [Microsoft's documentation on using Forms with Power Automate](https://learn.microsoft.com/en-us/power-automate/forms/overview) describes starting a flow when a form response is submitted and passing the answers to later steps, an approach it presents as a way to eliminate manual data entry and simplify record keeping. Similar patterns exist in most CRM and practice management tools.

The Insights on [designing an onboarding workflow that scales](/insights/how-to-design-a-customer-onboarding-workflow-that-scales/) and [handling onboarding exceptions](/insights/how-to-handle-onboarding-exceptions/) go into the design choices.

## Intervention

Treat the redesign as a short project rather than a system purchase. Map the current onboarding for three recent clients, end to end, including every person, document, system and wait. Use that map to define the states, owners and dependencies, then decide which parts need automation and which simply need visibility.

## Practical next actions

1. **Score your onboarding against the signs above.** Count how many apply today and how many will apply if volume doubles.
2. **Trace three recent onboardings.** Record every step, who did it, what information was requested and how long each step waited.
3. **Define the states and the trigger.** Agree the event that starts onboarding, five to eight states it passes through and the condition that marks it complete.
4. **Build one intake.** Replace scattered requests with a single form or portal page that collects everything needed up front and feeds the systems that use it.
5. **Write rules for the top three exceptions.** Decide in advance who handles a missing document, an unusual structure or a failed verification, and how quickly.
6. **Make status visible.** Put every onboarding in one board or list by state so anyone can see what each client is waiting for.

## Diagnostic questions

- How many people and departments are involved in onboarding a typical client today?
- Which onboarding steps depend on others being complete first?
- How often does a client supply the same information twice?
- If you were asked to show the due diligence record for a client onboarded last year, how long would it take?
- What would happen to onboarding if new client volume doubled next quarter?

## Article summary

Onboarding that began as a welcome email and a checklist often grows into a multi-party process with compliance steps, dependencies and exceptions, without anyone redesigning it. When several of the signs above are present, the informal approach is likely delaying revenue, capping capacity and leaving gaps in the record. Designing onboarding as a workflow, with a trigger, states, owners and a single intake, makes it faster, visible and ready for growth. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine how your onboarding runs today and how Mellorca may be able to help.
