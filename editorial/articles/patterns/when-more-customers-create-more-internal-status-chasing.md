---
hub: patterns
record_id: PAT-295
slug: when-more-customers-create-more-internal-status-chasing
title: When More Customers Create More Internal Status Chasing
description: Each customer question sets off a chain of messages from sales to operations to procurement and back. As the customer base grows, staff spend more of the day asking colleagues where jobs stand.
lead: Each customer question sets off a chain of messages from sales to operations to procurement and back. As the customer base grows, staff spend more of the day asking colleagues where jobs stand.
category: Growth, Scale & Headcount Efficiency
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Growth, Scale & Headcount Efficiency
pattern_family: Growth, Scale & Headcount Efficiency
observable_condition: As customer numbers grow, each customer question triggers a chain of internal messages between sales, operations and procurement to find out where a job stands.
primary_identification: Fragmented job status: each team holds part of the status in its own tools, with no shared stages or record, so status must be assembled by asking colleagues.
commercial_value_dimensions: Capacity, customer experience, scalability and speed
sources:
  - Business process flows overview - Power Automate | https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview
  - Create and test an approval workflow with Power Automate - Power Automate | https://learn.microsoft.com/en-us/power-automate/modern-approvals
related:
  - Why does revenue growth always require more admin staff? | /patterns/why-revenue-growth-requires-more-admin-staff/
  - When growth makes the business feel less efficient | /patterns/when-growth-makes-the-business-feel-less-efficient/
  - The Difference Between Growing and Scaling | /patterns/the-difference-between-growing-and-scaling/
summary: Each customer question sets off a chain of messages from sales to operations to procurement and back. As the customer base grows, staff spend more of the day asking colleagues where jobs stand.
layout: plain
---
## Observable condition

A solar installation company in Cape Town has grown from a handful of residential jobs a month to a steady pipeline of homes and small commercial sites, with about sixty staff. Customers sign with a sales consultant, pay a deposit and then wait for equipment, a site survey, municipal paperwork and an installation date. Each step is handled by a different team.

Customers naturally ask where things stand, and they ask the person they know: their sales consultant. The consultant does not know, so they message the operations coordinator. The coordinator checks the installation calendar, finds the job waiting for an inverter, and messages procurement. Procurement phones the supplier, then replies to the coordinator, who replies to the consultant, who finally replies to the customer. One customer question has triggered four internal messages and a phone call. The company now has several hundred jobs in progress, and the internal chat groups are busier with status questions than with actual work.

## Realisation

The realisation is that status chasing grows faster than the customer base. Each new customer brings questions, and each question sets off a chain of internal enquiries through every team the job passes through. Staff in the middle of those chains spend more and more of their day answering colleagues rather than moving jobs forward.

The cost is hidden because it looks like good teamwork. People are helpful and responsive. But every message asking "where is this?" is a sign that the status of the work is not visible to the people who need it.

**Realisation prompt:** for one week, ask each team to mark every internal message that asks for the status of a job. Count them at the end of the week.

## Identification

This is a pattern of internal status chasing that scales with customer volume. The visible symptom is customer-facing staff acting as relays, busy internal chat groups and operations staff interrupted constantly to report progress. The common assumption is that the business needs better communication or a dedicated customer liaison person. The structural cause is that the status of each job lives in separate team calendars, inboxes and heads, with no shared record that anyone can check, so status has to be assembled by asking people.

It builds on [when a status update requires a staff member to investigate](/patterns/when-a-status-update-requires-a-staff-member-to-investigate/), which looks at the effort of answering a single status question. This pattern looks at what happens as customer numbers grow: the questions multiply, travel along chains of colleagues and start to crowd out the work itself.

## Diagnosis

- **Status lives in team tools.** Sales has its CRM, operations its calendar, procurement its supplier emails. None shows the whole job.
- **No shared stages.** The business has not defined the stages every job passes through, so there is no common language for "where" a job is.
- **Customer-facing staff own the relationship but not the information.** They are asked the question but must go elsewhere for the answer.
- **Updates are pulled, not pushed.** Nothing tells the customer or the consultant when a job moves, so they have to ask.
- **Waiting points are invisible.** Jobs stalled for parts or paperwork look the same as jobs moving normally until someone chases.

## Commercial impact

The commercial value at stake is capacity, customer experience and scalability. Time spent relaying status is taken from selling, planning and installing. As the customer base grows, the share of time lost to chasing grows with it, so the business needs more people to deliver the same number of jobs.

Customer experience suffers. Answers arrive slowly and sometimes differ depending on who was asked. Customers who wait days for an update lose confidence, even when their job is on track.

Scalability is limited. Adding consultants or coordinators adds more people in the chain, which can increase the number of internal messages rather than reduce them.

## Common misidentification

The first misreading is that staff need to communicate better. They are communicating constantly; the problem is that communication is the only way to find out status.

The second is to hire a customer liaison to field status questions. That moves the chasing to one person but does not reduce it, and that person soon becomes a bottleneck.

The third is to send customers more frequent generic updates. Messages that do not reflect the real stage of the job generate more questions, not fewer.

## Possibility

The possibility is a single, shared view of each job's stage that customer-facing staff can check for themselves, and eventually that customers receive automatically when the stage changes.

The building blocks are well established. Microsoft explains that [business process flows](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview) define stages and steps for a record, give people a visual indicator of where they are in the process, and can span several related records from opportunity through to order and invoice. Approval steps can report their own status too. In Microsoft's guide to [creating an approval workflow](https://learn.microsoft.com/en-us/power-automate/modern-approvals), the flow sends the requester an email with the approver's decision and updates the original list item, so nobody has to ask whether a request was approved.

The same thinking applies whatever the platform: define the stages, record movement between them in one place, and push changes to the people who need to know.

## Intervention

Start by defining the stages every job passes through, from signed to completed, in plain language that customers would understand. Agree what event moves a job from one stage to the next and which team records it.

Create one shared record per job where the current stage, the next step and any waiting reason are visible to sales, operations and procurement. Ask each team to update the stage at the moment it changes, as part of their normal work.

Once the record is reliable, add notifications: tell the consultant when a job changes stage or becomes stuck, and later tell the customer directly at key milestones.

Measure the internal status messages again after a month. The number should fall noticeably if the shared record is trusted.

## Practical next actions

1. Count internal status-chasing messages for one week to establish a baseline.
2. Define the stages every job passes through and the event that moves it to each stage.
3. Set up one shared record per job showing stage, next step and any waiting reason.
4. Ask each team to update the stage as part of the task that changes it, not afterwards.
5. Notify customer-facing staff automatically when a job changes stage or stalls.
6. Repeat the message count after a month and adjust where questions persist.

## Common questions

### Do we need a new system to fix status chasing?

Not always. Many businesses can start with a shared list or their existing CRM, provided stages are defined and kept up to date. A dedicated system becomes useful as volume grows.

### Should customers see the status directly?

That is often the end goal, but internal visibility should come first. Once staff trust the shared record, sending automatic milestone updates to customers is a smaller step.

### What if teams do not keep the status up to date?

Make the update part of the action that changes the job, such as booking an installation date, rather than a separate task. If updating is extra work, it will be skipped when teams are busy.

## Diagnostic questions

- How many internal messages a week ask for the status of a job or order?
- Can a customer-facing employee see a job's current stage without asking anyone?
- Have you defined the stages every job passes through?
- How do you find out that a job is stuck before the customer asks?
- Did adding staff last year reduce status questions, or increase them?

## Bottom line

More customers mean more questions, and when status lives in separate teams, each question becomes a chain of internal chasing. Define the stages, keep one shared record and push changes to the people who need them, and the business can grow its customer base without growing the noise.

## Article summary

If your staff spend more time asking each other where jobs stand as customer numbers grow, status is not visible where it is needed. A shared record of job stages, updated as work moves, frees capacity and gives customers faster, consistent answers. Read more on [sales and customer operations](/topics/sales-and-customer-operations/), or see how our [systems implementation and integration](/services/systems-implementation-integration/) service connects the tools each team uses into one view of the job. If this sounds familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) about how status moves through your business.
