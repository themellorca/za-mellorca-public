---
hub: insights
record_id: INS-422
slug: why-integration-capability-should-influence-software-selection
title: Why Integration Capability Should Influence Software Selection
description: A tool that cannot share data creates manual work for as long as you own it. What good integration capability looks like, how to test it during selection, and how much weight it deserves.
lead: A tool that cannot share data creates manual work for as long as you own it. What good integration capability looks like, how to test it during selection, and how much weight it deserves.
category: Software Selection
published_date: 2026-12-30
updated_date: 2026-12-30
eyebrow: Software Selection
sources:
  - Integrate and adapt technology | https://www.gov.uk/guidance/integrate-and-adapt-technology
  - Versioning, support, and breaking change policies for Microsoft Graph - Microsoft Graph | https://learn.microsoft.com/en-us/graph/versioning-and-support
  - Versioning - Stripe API Reference | https://docs.stripe.com/api/versioning
related:
  - What Questions Should You Ask Before Hiring a Systems Partner? | /insights/what-questions-should-you-ask-before-hiring-a-systems-partner/
  - How to Evaluate a New Platform Beyond Its Feature List | /insights/how-to-evaluate-a-new-platform-beyond-its-feature-list/
  - Why Cheap Software Can Create Expensive Work | /insights/why-cheap-software-can-create-expensive-work-for-your-team/
summary: A tool that cannot share data creates manual work for as long as you own it. What good integration capability looks like, how to test it during selection, and how much weight it deserves.
layout: plain
---
When a business chooses new software, integration is often an afterthought. The team compares features and price, picks a winner, and only then asks how it will connect to the accounting system, the CRM or the online store. Sometimes the answer is "easily". Often it is "with a workaround", "with a paid add-on" or "not really". The result is manual re-keying, exports and imports, and spreadsheets that bridge the gap, for as long as the business uses the tool.

Integration capability should be a selection criterion from the start, weighted according to how central the tool will be. This article explains why, what good capability looks like and how to test it.

## Why integration matters more than it used to

Smaller businesses now run on many specialised cloud tools rather than one large system. That is often a good choice, but it means value depends on how well the tools work together. A strong CRM that cannot pass won deals to the invoicing system creates a manual step at the exact point where errors are most costly. A booking tool that cannot update the customer record means staff work from two versions of the truth.

The UK Government's Technology Code of Practice includes a point on [integrating and adapting technology](https://www.gov.uk/guidance/integrate-and-adapt-technology) that captures the principle: new technology should work with what you already have, and teams should show how it will work alongside existing infrastructure rather than in isolation. The guidance also advises identifying compatibility gaps early, not at go-live.

## What good integration capability looks like

### A documented, well-covered API

An application programming interface lets other systems read and write data. Check that the platform has one, that it is publicly documented, and that it covers the data you need. Some APIs cover only a subset of the product; the field you care about may not be available.

### Events, not just requests

Webhooks or similar event notifications let the platform tell other systems when something happens, such as a new order or a status change. Without them, integrations must repeatedly ask whether anything has changed, which is slower and uses up request limits.

### Sensible limits

Check how many requests the API allows per minute or per day and whether limits depend on your plan. Limits that look generous at the start can become a bottleneck as volumes grow. Our article on [why rate limits become operations problems](/insights/why-rate-limits-become-business-operations-problems-and-how-to-plan-for-them/) covers this.

### A clear versioning and change policy

Integrations break when APIs change. Mature vendors publish how they version their APIs and how much notice they give. Microsoft, for example, states in its [Microsoft Graph versioning policy](https://learn.microsoft.com/en-us/graph/versioning-and-support) that it declares an API version deprecated at least 24 months before retiring it, and that its beta endpoint is not supported for production use. Stripe documents in its [API versioning guide](https://docs.stripe.com/api/versioning) how integrations can pin a version so that newer releases do not change their behaviour unexpectedly. These policies make integrations far more stable.

### Ready-made connectors

Connectors in common automation platforms make simple integrations quick to build. Check which connectors exist, what they cover and who maintains them. A connector maintained by the vendor is usually more reliable than one built by a third party.

### Secure, business-owned authentication

Check how integrations authenticate. Can you create dedicated integration accounts or keys with limited permissions, owned by the business rather than an individual? Can you see and revoke connected apps?

## How to test integration capability during selection

1. **List the flows.** For the new tool, write down every data flow it will need: what data, from where, to where, how often.
2. **Check each flow against the documentation.** Confirm the fields are available through the API or connector.
3. **Ask the vendor specific questions.** Not "do you integrate with X?" but "can you send the delivery date field to X when an order is approved, in real time?"
4. **Prototype the critical flow.** During the trial, build the most important integration, even roughly, using a sandbox where available. This is the most reliable test.
5. **Talk to existing customers.** Ask how stable their integrations have been and how the vendor handled past API changes.

Our guide on [what to ask about APIs before buying business software](/insights/what-to-ask-about-apis-before-buying-business-software/) has a fuller question list.

## How much weight should integration get?

It depends on the tool's role. A platform that will sit at the centre of operations, such as CRM, order management or accounting, should be weighted heavily on integration, because many flows will pass through it. A standalone tool used by one team with little shared data can be weighted more on features and usability.

A useful rule: if more than two other systems will need to exchange data with the new tool, treat integration capability as one of the top three selection criteria.

## A hypothetical example

Consider a hypothetical Bloemfontein education provider choosing a learner management platform. The preferred option had the best course features but no webhooks and an API that did not expose payment status. The runner-up had slightly weaker features but full API coverage and a vendor-maintained connector to the provider's accounting system. Prototyping the enrolment-to-invoice flow during the trial showed that the preferred option would need a daily manual reconciliation. The business chose the runner-up.

Weighing integration capability is central to [systems implementation and integration](/services/systems-implementation-integration/) work. For more, see our [integration and disconnected systems](/topics/integration-and-disconnected-systems/) topic.

## Practical next actions

1. List every data flow the new tool will need before shortlisting vendors.
2. Check each flow against the vendor's API documentation and connector coverage.
3. Ask vendors specific, field-level questions about the flows that matter most.
4. Review each vendor's API versioning, deprecation and rate limit policies.
5. Prototype the most critical integration during the trial, using a sandbox where available.
6. Treat integration as a top-three criterion for any tool that will exchange data with more than two other systems.

## Common questions

### What is an API and why does it matter when buying software?

An API is a documented way for other systems to read and write a platform's data. Without a good one, connecting the tool to the rest of your business usually means manual work.

### Is a ready-made connector enough?

Sometimes. Check that it covers the specific fields and events you need and who maintains it. For critical flows, confirm the underlying API as well.

### How can we test integration before we buy?

Build a rough version of the most important integration during the trial, ideally in a sandbox. It reveals gaps that documentation and demos often hide.
