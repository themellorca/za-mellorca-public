---
hub: moments
record_id: STORY-ANGLE-000244
slug: the-stress-of-explaining-an-outage-to-angry-customers
title: The Stress of Explaining an Outage to Angry Customers
description: Front-line staff absorb the anger when systems fail, often with no facts to share. How a named communicator, set updates and prepared wording protect them.
lead: Front-line staff absorb the anger when systems fail, often with no facts to share. How a named communicator, set updates and prepared wording protect them.
category: Health, Safety and Wellbeing
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Health, Safety and Wellbeing
thematic_domain: health_safety_and_wellbeing
human_situation: A four-person support desk at a regional internet provider takes more than a hundred calls during a network fault, with no information beyond 'we are aware of a problem' and inconsistent fix times passed on by technicians.
human_dividend: Predictability: with a named communicator, fixed update times, prepared wording and a clear offer policy, staff know what to say and when news will come, and outages become difficult rather than chaotic.
trade_off: A communicator takes a person from other work; fixed updates can feel empty; public status messages make outages visible; pre-approved credits cost money; preparation does not remove customers' anger.
epistemic_state: HYPOTHESISED: reasoned from Google's SRE incident management practice, the HSE Management Standard on support and the Consumer Protection Act framework, not from measured outage or staff wellbeing data in South African businesses; the worked example is illustrative.
sources:
  - Google SRE - Incident Management: Key to Restore Operations | https://sre.google/sre-book/managing-incidents/
  - Management Standards - Support - HSE | https://www.hse.gov.uk/stress/standards/support.htm
  - Consumer Protection Act 68 of 2008 - South African Government | https://www.gov.za/documents/consumer-protection-act
related:
  - Why Unreliable Systems Make People Feel Unreliable | /moments/why-unreliable-systems-make-people-feel-unreliable/
  - Why Phishing Training Isn't Enough Without Better Systems | /moments/why-phishing-training-isnt-enough-without-better-systems/
  - Why Lone Workers Need Systems That Notice | /moments/why-lone-workers-need-systems-that-notice/
summary: Front-line staff absorb the anger when systems fail, often with no facts to share. How a named communicator, set updates and prepared wording protect them.
layout: plain
---
When a system goes down, the people who fixed nothing and broke nothing are often the ones who take the anger. The online booking page fails, the card machine stops accepting payments or the order portal shows an error, and within minutes the phones and chat windows fill with frustrated customers. The person answering usually does not know what has failed, how long it will last or what they are allowed to promise. They are asked to explain something nobody has explained to them, over and over, for as long as the outage lasts.

This piece looks at why explaining an outage is so draining, what it costs, and what a small or mid-sized business could prepare before the next one. It is a hypothesis reasoned from published incident management practice, the UK Health and Safety Executive's guidance on workplace support and South Africa's consumer protection framework. It is not a study of any particular business, and the example below is illustrative.

## An illustrative example

An illustrative example, not a real case: a fibre and wireless internet provider serving homes and small offices in a town in the Free State has a four-person support desk. One Monday morning a network fault cuts service to several suburbs. The two technicians are on site trying to trace it. The support desk has no information beyond "we are aware of a problem".

By ten o'clock the desk has taken more than a hundred calls. Customers working from home are angry, some are abusive, and several ask for compensation. Each agent gives a slightly different estimate of when service will return, because each has heard something different from a technician on the phone. A message on social media promises "within the hour", and when that passes, the anger doubles. By the end of the day one agent leaves in tears, and the others go home exhausted, dreading Tuesday.

## Why outage conversations are so draining

Incident response works best when roles are separated. Google's site reliability engineering book, in its chapter on [managing incidents](https://sre.google/sre-book/managing-incidents/), describes a communication role that acts as the public face of the response and issues periodic updates to stakeholders, so that the people fixing the problem are not pulled into status questions. It also advises declaring an incident early, and treats an outage visible to customers as one of the signs that an incident should be declared.

Small businesses rarely have that structure. The technicians are the incident team, and nobody is assigned to communicate. Front-line staff end up improvising, using whatever fragments they can gather. Inconsistent answers make customers angrier, which makes each conversation harder.

Customers also have legitimate expectations. South Africa's [Consumer Protection Act 68 of 2008](https://www.gov.za/documents/consumer-protection-act) aims, among other things, to promote a fair and accessible market and to improve consumer information. Staff who are unsure what the business owes customers during an outage, whether that is a credit, a refund or simply honest information, face those questions without guidance.

## The human tax: wellbeing and energy

The first cost is wellbeing. The UK Health and Safety Executive's [Management Standard on support](https://www.hse.gov.uk/stress/standards/support.htm) sets the expectation that employees receive adequate information and support from colleagues and managers, and know what support is available and how to get it. During an outage the support desk often has neither: no information to share and no clear person to escalate to. Absorbing hostility without the means to resolve it is one of the hardest forms of customer work, a pattern explored in [the service agent who apologises for a system they cannot fix](/moments/the-service-agent-who-apologises-for-a-system-they-cannot-fix/).

The second cost is energy. A day of repeated difficult calls is tiring in a way that does not end when the system comes back. Staff may carry it into the evening and the next shift, and those who face outages regularly can start to dread every alert.

## The root operational cause

The cause is that outage communication is unplanned. There is no designated person to collect facts and issue updates, no agreed update interval, no prepared wording and no rule about what front-line staff can offer. Information travels by phone calls between technicians and agents. Customers find out about the problem before staff do, the situation described in [when customers see the mess before staff can explain it](/moments/when-customers-see-the-mess-before-staff-can-explain-it/). The technical fix may be fast; the communication gap makes the outage feel longer for everyone.

## What could realistically change

- **Name a communicator for every incident.** One person, not the person fixing it, gathers facts and issues updates to staff and customers.
- **Set an update rhythm.** Agree in advance that updates go out at fixed intervals, even when the update is "no change yet".
- **Prepare wording.** Short templates for acknowledgement, progress and resolution let staff answer consistently and avoid guessing times.
- **Publish where customers look.** A status message on the website, a recorded phone greeting or a social post reduces repeat calls.
- **Decide what staff may offer.** Write down whether credits, call-backs or refunds are available, and who approves them, before an outage happens.
- **Protect the desk.** Rotate people off the phones, allow agents to end abusive calls and hold a short debrief afterwards.

Most of these are agreements and habits rather than technology. Where tools help, connecting monitoring to a status page and a shared incident note is part of [managed digital operations](/services/managed-digital-operations/). The wider subject of customer-facing work is gathered on the [sales and customer operations topic page](/topics/sales-and-customer-operations/), and [why clear escalation paths protect people](/moments/why-clear-escalation-paths-protect-people/) looks at the escalation side.

## The human dividend: predictability

The dividend is predictability. When staff know who will update them and when, what they can say and what they can offer, an outage becomes difficult rather than chaotic. Agents can speak with some confidence, customers hear the same message from everyone, and the desk knows the pressure will end with a debrief rather than blame.

## The business outcome

Consistent communication reduces repeat calls, complaints and cancellations after outages. Technicians can concentrate on the fix. Staff turnover on the support desk may fall when outages stop being ordeals. And a record of incidents and updates helps the business learn which failures recur.

## The trade-off

Naming a communicator takes a person away from other work during an incident, which is hard in a very small team. Fixed updates can feel empty when there is nothing new to say. Public status messages make outages more visible, which some owners resist. Pre-approved credits cost money. And no amount of preparation removes the anger of customers who have lost service; it only makes the people facing that anger better supported.

## Practical next actions

1. **Review the last outage.** Ask front-line staff what information they lacked and when they got it.
2. **Name a default communicator.** Decide who takes that role, and who stands in when they are away.
3. **Write three templates.** Acknowledge, update and resolved, each a few lines long.
4. **Agree an update interval.** For example every thirty minutes during customer-visible outages.
5. **Set an offer policy.** Decide what staff can offer customers and who approves exceptions.
6. **Hold a debrief after each incident.** Cover what happened technically and how the desk coped.

## Common questions

### Should we tell customers about an outage before they notice?

Often, yes. A short acknowledgement on the channels customers use can reduce calls and shows the business is aware. The message should avoid promising a fix time it cannot be sure of.

### What if we genuinely don't know how long it will last?

Say so, and give a time for the next update instead of a guess. Customers tend to tolerate uncertainty better than missed promises.

### How can a very small team spare someone to communicate?

Even in a two-person business, the role can be a few minutes every half hour. Prepared templates and a single place to post updates keep it short.
