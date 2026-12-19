---
hub: patterns
record_id: PAT-140
slug: the-pattern-behind-delayed-kickoffs
title: The Pattern Behind Delayed Kickoffs
description: The client has signed, the team is willing, and yet the kickoff meeting keeps moving. What usually sits behind a kickoff date that slips week after week, and how to find it.
lead: The client has signed, the team is willing, and yet the kickoff meeting keeps moving. What usually sits behind a kickoff date that slips week after week, and how to find it.
category: Client Onboarding & Service Delivery
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Client Onboarding & Service Delivery
pattern_family: Client Onboarding & Service Delivery
observable_condition: Kickoff meetings for signed clients or approved projects are booked and then moved, often several times, while the team waits for prerequisites that nobody listed in advance.
primary_identification: Unmapped kickoff prerequisites: the conditions for starting are not defined, sequenced or tracked, so they surface one at a time and each one moves the date.
commercial_value_dimensions: Time to revenue, delivery capacity planning, client confidence and management time
sources:
  - Value Stream Mapping Overview - Lean Enterprise Institute | https://www.lean.org/lexicon-terms/value-stream-mapping/
  - Get started with Power Automate approvals - Power Automate | https://learn.microsoft.com/en-us/power-automate/get-started-approvals
related:
  - Why Customers Have to Chase the Next Step After Signing | /patterns/why-customers-have-to-chase-the-next-step-after-signing/
  - The Operational Pattern Behind Inconsistent Client Experiences | /patterns/the-operational-pattern-behind-inconsistent-client-experiences/
  - When Customer Expectations Are Lost Between Sales and Delivery | /patterns/when-customer-expectations-are-lost-between-sales-and-delivery/
summary: The client has signed, the team is willing, and yet the kickoff meeting keeps moving. What usually sits behind a kickoff date that slips week after week, and how to find it.
layout: plain
---
## Observable condition

A Cape Town engineering consultancy wins a design contract from a property developer. The kickoff meeting is set for the second Monday after signing. On the Thursday before, the project lead realises the purchase order has not arrived from the client. The meeting moves a week. The purchase order arrives, but the senior engineer assigned to the job is still finishing another project. The meeting moves again. When the engineer is free, the team finds that the client has not supplied the site survey, which the first design workshop depends on. The kickoff finally happens five weeks after signing.

Each delay had a reasonable explanation. Together they turned a two-week start into a five-week one, and the client began to wonder whether the consultancy was as organised as it had seemed during the proposal.

This is the pattern behind delayed kickoffs: the date was set before anyone knew what had to be true for the kickoff to happen.

## Realisation

The realisation is that a kickoff is not a meeting. It is a milestone that depends on a set of prerequisites: commercial paperwork, internal approvals, resources, access, accounts and client inputs. If those prerequisites are not listed and tracked, they reveal themselves one at a time, each one shortly before the date.

Because each prerequisite sits with a different person, often in a different inbox, nobody sees the full list. The project lead sees only the next obstacle. Management sees only the moved date.

**Realisation prompt:** for your last five client or project starts, how many times was the kickoff date moved, and what was the reason each time?

## Identification

This is a pattern of unmapped kickoff prerequisites. The visible symptom is a kickoff date that slips repeatedly. The common assumption is that clients are slow or staff are overloaded. The structural cause is that the business has not defined what must be ready before a start, who owns each prerequisite or in what order they must happen. Prerequisites that could run in parallel run in sequence, and prerequisites that must run in sequence are discovered late.

It is related to [when one missing item stops a larger process](/patterns/when-one-missing-item-stops-a-larger-process/) and to [why new clients wait while internal teams coordinate](/patterns/why-new-clients-wait-while-internal-teams-coordinate/). Here the focus is the kickoff date itself, which is one of the few start-of-delivery milestones that is easy to measure.

## Diagnosis

- **No readiness list.** The conditions for a kickoff exist in experienced people's heads, not in a checklist that applies to every start.
- **Prerequisites have no owners.** Purchase orders, credit approval, resource allocation and client inputs each belong to someone, but nobody is accountable for all of them together.
- **Approvals run one after another.** Internal sign-offs that could happen at the same time wait for each other, because they are passed by email from person to person.
- **Client inputs are requested late.** The business asks the client for documents only when it needs them, instead of at signature with a due date.
- **The date is set first.** The kickoff is booked to reassure the client before readiness is known, so every gap becomes a postponement.

## Commercial impact

The commercial value at stake is time to revenue, capacity planning and client confidence.

Where billing is linked to milestones or monthly service, each week of delay before kickoff pushes the first invoice back by a week. That revenue is not necessarily lost, but the cash arrives later while costs such as reserved staff continue.

Capacity planning becomes unreliable. Staff reserved for a start that slips are either idle or pulled into other work, which then makes them unavailable when the delayed kickoff finally happens. The Impact note on [manual onboarding by email and checklist](/impact/manual-customer-onboarding-email-checklists-revenue-delay-cost/) describes how this delay turns into revenue timing.

Client confidence erodes. Each postponement is a small message to the client that the business is not in control of its own process, delivered at the point when the client is still forming an opinion.

## Common misidentification

The common response is to push harder on the obstacle of the week: chase the purchase order, then the engineer, then the survey. That resolves each obstacle but does nothing to find the next one earlier.

Another response is to stop setting dates until everything is ready. That avoids postponements but makes the start even later, because nothing creates urgency.

A third is to hire more delivery staff. Resourcing is sometimes the constraint, but in many delayed kickoffs the staff are available and waiting for paperwork or inputs.

## Possibility

The possibility is a kickoff that is booked against a known readiness list. At signature, the business opens a short checklist of prerequisites, each with an owner and a due date. Items that can run in parallel start on the same day. Client inputs are requested at signature, not when they become urgent. The kickoff date is confirmed once the critical items are on track, and everyone can see which item, if any, is holding it.

Mapping helps. The Lean Enterprise Institute describes [value-stream mapping](https://www.lean.org/lexicon-terms/value-stream-mapping/) as charting every step from order to delivery, including the information flows that direct the work. Mapping the steps from signature to kickoff for a few recent clients usually shows which prerequisites waited on each other unnecessarily.

Internal approvals can be shortened by design. [Microsoft's introduction to Power Automate approvals](https://learn.microsoft.com/en-us/power-automate/get-started-approvals) distinguishes between approvals where everyone must respond, approvals where the first response is enough and sequential approvals that go to one person after another. Choosing deliberately between these, rather than forwarding emails, is often enough to remove a week.

## Intervention

Begin with the evidence. For your last five starts, list every reason the kickoff moved. Group the reasons into categories: commercial paperwork, internal approval, resourcing, access or accounts, and client inputs. Those categories become your readiness list.

For each category, decide who owns it and when it should be complete relative to signature. Request client inputs on the day of signing, with a date. Run internal approvals in parallel where the approvers are independent of each other.

Finally, measure the gap between signature and kickoff each month, and record the reason for every postponement. The data will show which prerequisite to redesign next.

## Practical next actions

1. **List every postponement.** For your last five starts, record each time the kickoff moved and the reason.
2. **Build a readiness checklist.** Turn those reasons into a short list of prerequisites that applies to every new start.
3. **Assign owners and due days.** Give each prerequisite an owner and a target day counted from signature.
4. **Request client inputs at signature.** Send one dated request for everything the client must supply before kickoff.
5. **Run independent approvals in parallel.** Stop passing approvals from person to person when they do not depend on each other.
6. **Track signature-to-kickoff days.** Report the figure monthly, with the cause of each postponement.

## Diagnostic questions

- What must be true in your business before a kickoff can happen, and is it written down?
- Who is accountable for all kickoff prerequisites together?
- Which internal approvals wait for each other without needing to?
- When do you ask the client for the information the first workshop depends on?
- How many days does it take, on average, to go from signature to kickoff?

## Article summary

Delayed kickoffs are rarely caused by one slow person. They come from prerequisites that nobody listed, owned or sequenced, so each one surfaces just before the date and pushes it back. A short readiness checklist, parallel approvals and client inputs requested at signature bring the start forward and with it the first invoice. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine what holds up your starts and how Mellorca may be able to help.
