---
hub: patterns
record_id: PAT-148
slug: when-customer-expectations-are-lost-between-sales-and-delivery
title: When Customer Expectations Are Lost Between Sales and Delivery
description: Delivery meets the contract, yet the customer is unhappy. What sales learned about why the customer bought, and what was promised in meetings, never reached the people serving them.
lead: Delivery meets the contract, yet the customer is unhappy. What sales learned about why the customer bought, and what was promised in meetings, never reached the people serving them.
category: Client Onboarding & Service Delivery
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Client Onboarding & Service Delivery
pattern_family: Client Onboarding & Service Delivery
observable_condition: A new customer receives exactly the contracted service but is dissatisfied, because the reasons they bought, their priorities and commitments made in sales meetings never reached the delivery team.
primary_identification: Lost customer context: the sales-to-delivery handover is designed to pass scope and price, with no place for reasons, priorities, preferences and informal commitments.
commercial_value_dimensions: Retention, customer experience, margin, legal exposure and referral reputation
sources:
  - https://www.gov.za/sites/default/files/32186_467.pdf | https://www.gov.za/sites/default/files/32186_467.pdf
  - Business process flows overview - Power Automate | https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview
related:
  - Why does winning a customer create an internal scramble? | /patterns/why-does-winning-a-customer-create-an-internal-scramble/
  - When Client Information Is Collected but Not Reused | /patterns/when-client-information-is-collected-but-not-reused/
  - Why Customers Have to Chase the Next Step After Signing | /patterns/why-customers-have-to-chase-the-next-step-after-signing/
summary: Delivery meets the contract, yet the customer is unhappy. What sales learned about why the customer bought, and what was promised in meetings, never reached the people serving them.
layout: plain
---
## Observable condition

A Gqeberha commercial cleaning and facilities company wins a contract with a private school. During the sales process, the business development manager spent three meetings with the bursar. She learned that the previous provider was dropped because staff changed constantly, that cleaning must finish before the 06:45 arrival of boarders, that the bursar wants one named contact rather than a call centre, and that a monthly walk-through matters more to her than a detailed report. He agreed, informally, that the first month would include a deep clean of the hall.

The signed contract lists the areas, frequencies and price. The operations manager receives the contract and the site plan. None of the other points reaches him. Two months later the school is unhappy. Staff rotated in the first weeks, the early finish slipped, the bursar was given a helpdesk number and the hall was never deep-cleaned. On paper, the company delivered exactly what was signed.

## Realisation

The realisation is that a customer buys more than the scope document records. They buy a solution to the problem that made them switch, a way of working with the supplier and a set of commitments made in conversation. Sales learns these expectations because it has to win the deal. Delivery never hears them, because the handover passes the contract, not the context.

The customer does not distinguish between what was written and what was said. From their side, the expectations were agreed. When delivery misses them, the customer feels the business has changed its character after signing.

**Realisation prompt:** for a recent new customer, ask the salesperson and the delivery lead separately why the customer chose you and what matters most to them. Do the answers match?

## Identification

This is a pattern of lost customer context at the sales-to-delivery boundary. The visible symptom is a customer who is dissatisfied with service that meets the contract. The common assumption is that the customer is difficult or that sales overpromised. The structural cause is that the handover is designed to transfer scope and price, and has no place for the reasons, priorities, preferences and informal commitments that define what the customer actually expects.

It is distinct from [why sales and operations disagree about what was promised](/patterns/why-sales-and-operations-disagree-about-what-was-promised/), which looks at disputes over formal scope. Here the scope is not in dispute. What is lost is the softer, often decisive, understanding of what the customer cares about.

## Diagnosis

- **The handover carries documents, not understanding.** Contracts and quotes are passed on, but discovery notes stay in the salesperson's notebook, inbox or memory.
- **The CRM has no field for expectations.** Systems record value, stage and close date, not why the customer is buying or what would make them leave.
- **Informal commitments are not captured.** Concessions agreed in meetings to close the deal are never written into the record delivery uses.
- **Sales leaves at signature.** Once the deal closes, the salesperson moves on, and there is no structured conversation with delivery or the customer.
- **Delivery measures contract compliance.** Service reviews check frequencies and outputs, not the priorities the customer named during the sale.

## Commercial impact

The commercial value at stake is retention, customer experience, margin and reputation.

The first months of a contract shape whether it renews. A customer who switched because of a specific frustration, and then sees it repeated, is likely to start looking again. The Impact note on [support that cannot see sales promises](/impact/support-cannot-see-sales-promises-handover-gaps-service-failure-cost/) describes how this gap becomes service failure.

Margin suffers when lost commitments are discovered late. Delivering a forgotten deep clean in month three, or reassigning staff to restore continuity, costs more than planning for it from the start.

There is a legal dimension too. Where the Consumer Protection Act applies, section 54 of the [Act as published in the Government Gazette](https://www.gov.za/sites/default/files/32186_467.pdf) gives the consumer a right to timely performance and to services of the quality people are generally entitled to expect, having regard to any specific criteria or conditions agreed between supplier and consumer before or during performance. Commitments made in conversation can matter, not only those in the formal scope.

Referrals and reputation follow the customer's experience, not the contract. In local markets where buyers talk to each other, a single disappointed customer can cost more than one account.

## Common misidentification

The usual response is to tell sales to stop overpromising. Sometimes that is fair, but often the salesperson promised nothing unreasonable. The commitments were sensible and simply never reached the people who could keep them.

Another response is to add more detail to the contract. Contracts cannot hold everything, and customers do not want their preferences turned into legal clauses. The answer is a handover that carries context, not a longer agreement.

## Possibility

The possibility is a handover where the reasons and expectations travel with the deal. Before a deal can close, the salesperson completes a short customer brief: why the customer is buying, what went wrong with the previous provider, who the key people are and how they like to work, what success looks like in the first ninety days, and any commitments made in conversation. Delivery reviews the brief in a short internal meeting with sales, then holds a kickoff with the customer that confirms the expectations openly.

Systems can enforce this without heavy administration. [Microsoft's overview of business process flows](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview) describes stages that guide people through the same steps every time, with required fields that must be completed before the record moves on, and flows that span an opportunity, quote and order. A required customer-brief stage between won and delivery is one way to make sure context is captured. The Insight on [how to stop sales-to-delivery handoffs from breaking](/insights/how-to-stop-sales-to-delivery-handoffs-from-breaking/) covers the wider handover design.

## Intervention

Start with a short, fixed set of questions that every salesperson answers before handover. Keep it to what delivery genuinely needs: the reason for buying, the top priorities, the key people, the informal commitments and the early signs of success. Put it in the same record delivery uses, not in a separate document.

Make a joint handover meeting part of the process, with the salesperson accountable until delivery has confirmed the brief. Then use the first service review to check those expectations with the customer, not only the contract measures. The Insight on [how to design a handoff that cannot depend on memory](/insights/how-to-design-a-handoff-that-cannot-depend-on-memory/) explains why the record matters more than the meeting.

## Practical next actions

1. **Interview three recent customers.** Ask why they chose you and what matters most, then compare their answers with what delivery believed.
2. **Draft a one-page customer brief.** Include reason for buying, priorities, key people, working preferences, informal commitments and first-ninety-day success measures.
3. **Make the brief a condition of handover.** Require it in the CRM or order record before a won deal moves to delivery.
4. **Hold a joint handover.** Schedule a short meeting between sales and delivery for every new account, with sales accountable until delivery accepts.
5. **Confirm expectations at kickoff.** Read back the customer's priorities at the first meeting so both sides agree what success means.
6. **Review against the brief.** Check the first service review against the customer's stated priorities, not only against contract measures.

## Diagnostic questions

- Where would delivery find out why a new customer chose you?
- What happens to commitments a salesperson makes in a meeting but not in the contract?
- Does the salesperson have any responsibility after the deal is signed?
- Do your service reviews measure what the customer said mattered, or only what the contract specifies?
- How many early-stage customer complaints relate to things that were discussed but never written down?

## Article summary

When customer expectations are lost between sales and delivery, the business can deliver exactly what was signed and still disappoint. Capturing why the customer bought, what they care about and what was agreed in conversation, and making that brief part of the handover, protects retention and margin in the months that decide whether a contract renews. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where the constraint sits in your own operation and how Mellorca may be able to help.
