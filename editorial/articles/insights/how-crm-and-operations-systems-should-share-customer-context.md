---
hub: insights
record_id: INS-289
slug: how-crm-and-operations-systems-should-share-customer-context
title: How CRM and Operations Systems Should Share Customer Context
description: Sales knows the customer, operations knows the work, and neither sees the other. A practical design for which customer facts should flow between the two, in which direction and how often.
lead: Sales knows the customer, operations knows the work, and neither sees the other. A practical design for which customer facts should flow between the two, in which direction and how often.
category: Systems Integration
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Systems Integration
sources:
  - Dual-write overview - Finance & Operations - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/dual-write-overview
  - Section 10 Minimality - POPIA | https://popia.co.za/section-10-minimality/
related:
  - How integration errors turn into customer problems | /insights/from-rejected-message-to-unhappy-customer-how-integration-errors-reach-customers/
  - How Often Should You Review Your Integrations? | /insights/how-often-should-you-review-your-integrations/
  - What to check before rebuilding a broken integration | /insights/six-checks-before-you-rebuild-a-broken-integration/
summary: Sales knows the customer, operations knows the work, and neither sees the other. A practical design for which customer facts should flow between the two, in which direction and how often.
layout: plain
---
In many growing businesses, the CRM and the operations system have grown up separately. Sales chose a CRM to track leads and opportunities. Operations runs jobs, orders or projects in a field service tool, an ERP or a purpose-built platform. Each works well on its own. The trouble starts at the edges: the account manager cannot see that a customer's last three jobs were late, and the technician arriving on site has no idea that the customer is negotiating a large renewal or has an open complaint.

Sharing customer context between these systems is not about copying everything everywhere. It is about deciding which facts each side needs to do its job well, where each fact should live, and how it should travel. This article sets out a practical way to make those decisions.

## Start with what each side needs to know

Before thinking about integration, ask each team what customer information would change how they work. The answers are usually specific and short.

**Operations typically needs from the CRM:**

- Who the customer is, legally and practically, including site contacts and billing contacts.
- What was sold and on what terms: products, service levels, special pricing, agreed dates.
- Commitments and requirements made during the sale, such as access arrangements or installation preferences.
- Account sensitivity: a renewal in negotiation, a key account, a recent complaint.

**Sales and account management typically needs from operations:**

- Status of current work: what is scheduled, in progress, delayed or complete.
- Service history: recent jobs, failures, returns and response times.
- Open issues that could affect the relationship or an upsell conversation.
- Usage or volume trends that signal growth or risk.

Anything that does not appear on either list probably does not need to move. Copying full records "just in case" creates more data to keep consistent without helping anyone. In South Africa there is also a legal reason for restraint: section 10 of the Protection of Personal Information Act, as set out on [popia.co.za](https://popia.co.za/section-10-minimality/), says personal information may only be processed if, given the purpose, it is adequate, relevant and not excessive. Sharing only what each team needs is good design and good compliance.

## Decide which system owns each fact

Every shared fact needs one authoritative home. Customer contacts and commercial terms usually belong in the CRM, because sales creates and maintains them. Job status, service history and delivery details usually belong in the operations system, because that is where the work happens. Invoices and payment status usually belong in the accounting package.

When both systems think they own the same field, edits on one side overwrite edits on the other and nobody trusts either. Our article on [how to decide which system owns which data](/insights/how-to-decide-which-system-owns-which-data/) covers this in more depth. The output of this step should be a simple table: fact, owning system, systems that read it, and who may change it.

## Choose the direction and timing for each flow

Once ownership is clear, each flow has a natural direction: from the owner to the readers. The remaining question is how quickly it needs to move.

- **Near real time** for facts that affect what someone does in the next hour: a new job booked, an urgent complaint, a credit hold.
- **Hourly or daily** for context that informs conversations: service history summaries, volume trends, recent job outcomes.
- **On demand** for detail that is rarely needed: a link from the CRM record to the full job history in the operations system rather than a copy of it.

Our guide on [batch or real-time sync](/insights/batch-or-real-time-sync-how-fast-does-each-data-flow-need-to-be/) explains how to make this choice without over-engineering. Showing a link or a summary rather than copying everything is often the simplest and most robust design.

## What a mature integration looks like

Vendor platforms show what tight integration between customer and operations systems can include. Microsoft's documentation on [dual-write in Dynamics 365](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/dual-write/dual-write-overview) describes near-real-time, bidirectional integration between customer engagement apps and finance and operations apps, supporting scenarios such as an integrated customer master, a prospect-to-cash process, shared activities and notes, and visibility of on-hand inventory. It also lists operational features such as activity and error logs for administrators, custom alerts and the ability to pause and catch up synchronisation.

Most small and mid-sized businesses do not need this degree of coupling, and tightly coupled two-way sync brings its own maintenance burden. The useful lesson is the list of scenarios and the operational features: whatever integration you build, someone should be able to see when it fails and recover without losing data.

## Design the shared view for each role

Moving data is only half the job. The other half is presenting it where people already work. An account manager should see a short operations panel on the CRM account: open jobs, last three outcomes, any open issue. A dispatcher or technician should see a short customer panel on the job: key contact, commercial notes relevant to the work, account sensitivity flags. Our piece on [one customer record, three teams, three useful views](/insights/one-customer-record-three-teams-three-useful-views/) describes this approach.

## A hypothetical example

Consider a hypothetical Johannesburg HVAC maintenance company using a CRM for sales and a field service app for technicians. It agreed that the CRM would own customer contacts, contract terms and account flags, and the field service app would own jobs and service history. Contract terms and flags flowed to the field service app when a contract was signed or changed. A nightly summary of job outcomes flowed back to the CRM, with a link to full job detail. Within a quarter, account managers stopped being surprised by unhappy customers at renewal, and technicians stopped arriving at sites unaware of special access arrangements.

For more on connecting business systems, see our [integration and disconnected systems](/topics/integration-and-disconnected-systems/) topic page. Our [systems implementation and integration](/services/systems-implementation-integration/) service can help design and build these flows.

## Practical next actions

1. Ask sales and operations each to list the customer facts that would change how they work, and discard anything not on either list.
2. Build a table showing, for each shared fact, the owning system, the reading systems and who may change it.
3. Set the direction and timing for each flow, using links or summaries instead of full copies where possible.
4. Design a short panel of context for each role inside the system that role already uses.
5. Make sure every integration has error logging, an alert and a way to recover missed updates.
6. Check that each shared item of personal information is necessary for its purpose before it is synchronised.

## Common questions

### Should we sync everything both ways to be safe?

Usually not. Two-way sync of every field creates conflicts and maintenance work. Decide which system owns each fact and send it one way, from owner to reader, unless there is a clear reason for both sides to edit it.

### Can we do this without replacing either system?

In most cases, yes. Many CRMs and operations platforms offer integration options, and an integration tool can connect them. Replacement is worth considering only if one system cannot expose the facts the other needs.

### What if the two systems disagree about a customer's details?

The owning system wins for that fact. Correct the value there and let it flow outwards, and find out why the other system held a different value so the cause can be fixed.
