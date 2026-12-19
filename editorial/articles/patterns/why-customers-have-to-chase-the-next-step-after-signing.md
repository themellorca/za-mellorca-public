---
hub: patterns
record_id: PAT-137
slug: why-customers-have-to-chase-the-next-step-after-signing
title: Why Customers Have to Chase the Next Step After Signing
description: The contract is signed and then the customer hears nothing until they phone to ask what happens now. Why the silence after signing is a design gap, not a courtesy lapse.
lead: The contract is signed and then the customer hears nothing until they phone to ask what happens now. Why the silence after signing is a design gap, not a courtesy lapse.
category: Client Onboarding & Service Delivery
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Client Onboarding & Service Delivery
pattern_family: Client Onboarding & Service Delivery
observable_condition: After signing a contract or accepting a quote, customers have to phone or email to ask what happens next, who they will deal with and when work will start.
primary_identification: Undefined post-signature sequence: the business designs the sale and the delivery but not the steps between them, so the customer receives no predictable next step or communication.
commercial_value_dimensions: Time to revenue, customer retention, early customer confidence, service capacity and referral potential
sources:
  - Business process flows overview - Power Automate | https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview
  - Continuous Flow - Lean Enterprise Institute | https://www.lean.org/lexicon-terms/continuous-flow/
related:
  - The Cost of Onboarding That Cannot Handle Volume | /patterns/the-cost-of-onboarding-that-cannot-handle-volume/
  - The Pattern Behind Delayed Kickoffs | /patterns/the-pattern-behind-delayed-kickoffs/
  - When Customer Expectations Are Lost Between Sales and Delivery | /patterns/when-customer-expectations-are-lost-between-sales-and-delivery/
summary: The contract is signed and then the customer hears nothing until they phone to ask what happens now. Why the silence after signing is a design gap, not a courtesy lapse.
layout: plain
---
## Observable condition

A Durban payroll bureau wins a new client after three weeks of proposals and meetings. The client's financial director signs the service agreement on a Thursday and emails it back. Then nothing happens. On the following Wednesday the financial director phones the salesperson to ask who will contact them, what information the bureau needs and whether the first payroll run is still on track. The salesperson promises to find out. A day later an onboarding consultant sends a long email asking for employee data that the client already supplied during the sales process.

Nobody at the bureau was idle. The signed agreement went to the right inbox, finance created an account and the onboarding team was planning capacity. The client simply could not see any of it. From their side, the business that had called them every few days while selling went quiet the moment they said yes.

This is a recognisable situation in many service businesses: the customer is forced to chase the very first step of the relationship they have just paid for.

## Realisation

The realisation is that the days after signing are not a pause. They are the first part of delivery, and they are the moment when a new customer is most alert to whether they made the right decision. A customer who has to ask what happens next is learning, early, that they will have to manage the supplier.

The silence is rarely deliberate. It exists because the business has designed two processes, the sale and the delivery, and has left the space between them to good intentions. Sales believes its job ended at signature. Delivery believes its job starts when a project is formally opened. The customer stands in between, holding a signed contract and no next step.

**Realisation prompt:** think of your last five new customers. How many contacted you to ask what happens next before you contacted them with a clear first step?

## Identification

This is a pattern of an undefined post-signature sequence. The visible symptom is customers phoning or emailing to ask what happens now. The common assumption is that the account manager should simply be more attentive. The structural cause is that nothing in the business is triggered by a signature: there is no defined first step, no named owner for the period between signing and kickoff, and no standard message telling the customer what will happen and when.

It is close to the broader [cost of customers chasing you](/patterns/the-business-cost-of-customers-chasing-you/). The difference here is timing. Chasing at the start of a relationship does more damage than chasing later, because it shapes how the customer reads everything that follows.

## Diagnosis

- **The signature is not an event in any system.** A signed PDF arrives in an inbox. Nothing creates a record, assigns an owner or starts a clock.
- **The first steps are not written down.** Experienced staff know roughly what should happen in week one, but the sequence varies from person to person and is not shared with the customer.
- **Nobody owns the gap.** The salesperson has moved on to the next deal. The delivery lead has not yet been told the customer exists.
- **Customer communication is ad hoc.** Messages are written from scratch when someone remembers, so the customer receives them late, out of order or not at all.
- **Information already collected is not passed on.** Details gathered during the sale stay in the salesperson's notes, so the customer is asked for them again.

## Commercial impact

The commercial value at stake is time to revenue, retention and early customer confidence.

Every day between signature and the first meaningful step is a day before the service starts and, in many businesses, before billing can begin. When the customer has to chase, those days usually stretch further, because the business only reacts once the customer calls.

Confidence is harder to see but matters more. New customers often have colleagues who questioned the decision to switch supplier. A silent first week gives those colleagues ammunition. Early doubts make customers less forgiving of later mistakes and less likely to refer others.

There is also a capacity cost. Each "what happens next?" call interrupts a salesperson or manager, who must find out the status before answering. That work produces nothing the customer could not have been told in advance.

## Common misidentification

The usual response is to ask the salesperson to stay in touch until delivery starts. That keeps a selling resource tied to administration and still depends on memory.

Another response is a welcome email. A welcome message helps only if it contains concrete next steps, names and dates. A generic thank-you note followed by more silence can make the gap more obvious.

A third is to treat the problem as an onboarding team capacity issue. Sometimes it is. More often the onboarding team is not told about the customer until days after signing, so extra staff would wait just as long.

## Possibility

The possibility is that signing becomes a trigger. The moment a contract is signed, a record is created with a named owner, a short standard sequence of first steps begins and the customer receives a message that says what will happen next, who will contact them and by when. The customer always knows the next step before they think to ask.

This does not require complex software. It requires the steps to be defined. [Microsoft's overview of business process flows](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview) describes defining stages and steps that show people where a record is in a process and what must happen before it moves on. Whether the tool is a CRM, a shared tracker or a simple checklist, the principle is the same: the stages after signing should be as visible as the stages before it.

The Lean idea of [continuous flow](https://www.lean.org/lexicon-terms/continuous-flow/), in which each step produces what the next step needs, is a helpful test. If the signed contract does not automatically give the next team what it needs to begin, the flow is broken at the first handoff.

## Intervention

Start by writing down the first five things that should happen after a customer signs, in order, with an owner and a target day for each. Agree what the customer should be told at signature and at each of those steps.

Then make the signature visible. Signed contracts should land in one place that creates a record and notifies the owner of the first step. Track the gap between signature and first customer contact. The Insight on [tracking onboarding progress without chasing people](/insights/how-to-track-onboarding-progress-without-chasing-people/) sets out how to make each stage visible internally.

Finally, reuse what the sale collected. Any detail the customer has already provided should travel with the record, so the first request from delivery asks only for what is genuinely new.

## Practical next actions

1. **Count the chasers.** For the last ten new customers, note whether the customer or the business made the first contact after signing, and how many days passed.
2. **Define the first five steps.** List what must happen after signature, who owns each step and the target day for each.
3. **Write the signature message.** Prepare a standard message, sent on the day of signing, that names the customer's contact and the next two dates.
4. **Name an owner for the gap.** Give one role responsibility for every customer between signing and kickoff.
5. **Pass the sales record forward.** Agree which details from the sale must travel to delivery so the customer is not asked twice.
6. **Measure days to first contact.** Report the time from signature to the first proactive message each month.

## Diagnostic questions

- What happens in your business, automatically, when a customer signs?
- Who is responsible for a new customer on the day after they sign?
- Does the customer receive a dated next step at signature, or only a thank-you?
- How often are new customers asked for information they gave during the sale?
- How many days pass, on average, before a new customer hears from the team that will serve them?

The Moment [the dignity of not having to chase](/moments/the-dignity-of-not-having-to-chase/) describes what this feels like from the other side of the table.

## Article summary

When customers have to chase the next step after signing, the problem is not a forgetful salesperson. It is a gap between sale and delivery that nobody has designed. Turning the signature into a trigger, with a named owner, a defined first sequence and a dated message to the customer, protects early confidence and brings revenue forward. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where your new customers wait and how Mellorca may be able to help.
