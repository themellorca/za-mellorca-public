---
hub: patterns
record_id: PAT-456
slug: why-job-status-depends-on-someone-calling-someone
title: Why Job Status Depends on Someone Calling Someone
description: The customer calls sales, sales calls the office, the office calls the technician. Why answering a simple status question sets off a chain of phone calls.
lead: The customer calls sales, sales calls the office, the office calls the technician. Why answering a simple status question sets off a chain of phone calls.
category: Field Operations & Distributed Work
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Field Operations & Distributed Work
pattern_family: Field Operations & Distributed Work
observable_condition: To answer whether a job is done, a customer or colleague calls the office, the office calls the coordinator and the coordinator calls the technician, often interrupting the work.
primary_identification: Call-chain status: job status is held only by the technician rather than recorded in a shared job record, so every request for status starts a new chain of conversations.
commercial_value_dimensions: Coordinator capacity, technician productivity, customer experience, accuracy of updates and billing speed
sources:
  - Work order lifecycle and system statuses - Dynamics 365 Field Service | https://learn.microsoft.com/en-us/dynamics365/field-service/work-order-status-booking-status
  - Dynamics 365 Field Service mobile app overview | https://learn.microsoft.com/en-us/dynamics365/field-service/mobile/overview
related:
  - When field work happens outside the system | /patterns/when-field-work-happens-outside-the-system/
  - When an Online Order Creates Offline Administration | /patterns/when-a-customer-orders-online-and-the-office-starts-typing/
  - When a status update requires a staff member to investigate | /patterns/when-a-status-update-requires-a-staff-member-to-investigate/
summary: The customer calls sales, sales calls the office, the office calls the technician. Why answering a simple status question sets off a chain of phone calls.
layout: plain
---
## Observable condition

A customer calls to ask whether the technician has finished at their site. The receptionist does not know, so she calls the service coordinator. The coordinator does not know either, so he calls the technician, who is on a ladder and does not answer. Twenty minutes later the technician calls back, the coordinator calls the receptionist, and the receptionist calls the customer. Four people and five calls produced one sentence: "He's nearly done."

The same chain runs inside the business. Stores asks whether a part was used. Accounts asks whether a job can be invoiced. Sales asks whether a client's installation is complete before promising a follow-on order. Each question starts a new round of calls.

An illustrative example: an air-conditioning service company in Pretoria with twelve technicians. The coordinator estimates that more than half of his phone time is spent finding out or relaying job status, both to customers and to colleagues in the office.

## Realisation

The realisation is that job status is a piece of information, not a conversation. If it is recorded once, at the moment it changes, anyone can read it. If it is not recorded, every person who needs it must start a new conversation to get it, and each conversation interrupts someone, usually the person doing the work.

Field service systems are built around status as a recorded event. [Microsoft's documentation on the Dynamics 365 Field Service work order lifecycle](https://learn.microsoft.com/en-us/dynamics365/field-service/work-order-status-booking-status) describes technicians updating booking statuses such as traveling, in progress and completed on the mobile app, with those changes automatically updating the work order status, recording arrival and end times and triggering the next steps, including billing once the work order is posted. Anyone in the business can then see where the job stands without phoning.

**Realisation prompt:** how many phone calls did it take last week to answer the question "is that job done?"

## Identification

This is a call-chain status pattern. The visible symptom is repeated calls to find out where a job stands. The common assumption is that this is normal for field work and that coordinators exist to field such calls. The structural cause is that job status is held only in the technician's head and phone, not in a shared record, so every internal and external request for status becomes a chain of conversations.

Related patterns: [why field teams still phone the office for information](/patterns/why-field-teams-still-phone-the-office-for-information/), [when head office cannot see what is happening in the field](/patterns/when-head-office-cannot-see-what-is-happening-in-the-field/) and [the job card that is typed up three days later](/patterns/the-job-card-that-is-typed-up-three-days-later/). Those cover information flowing to the field, management visibility and delayed paperwork. This article focuses on the call chain triggered when anyone needs a job's status.

## Diagnosis

- **Status is not recorded when it changes.** Technicians finish a step and move on, and nothing updates.
- **The coordinator is the only route.** Every status question goes through one person who must phone the field.
- **Each department asks separately.** Reception, stores, accounts and sales each start their own call chain for the same job.
- **Customers have no self-service.** They cannot see job status, so they call.
- **Interrupting the technician is the default.** The person doing the work is pulled away to answer questions about it.

## Commercial impact

The commercial value at stake is coordinator capacity, technician productivity, customer experience and billing speed.

Each call chain consumes minutes from several people. Across dozens of jobs a day, that adds up to a large share of the coordinator's time and a steady stream of interruptions for technicians. Every interruption breaks a technician's concentration and can extend the job, reducing the number of jobs completed per day.

Customers notice the delay between asking and receiving an answer, and the vagueness of second-hand updates. Internally, accounts waits for confirmation before invoicing, stores cannot reconcile parts, and sales hesitates to make commitments. The business moves at the speed of whoever answers their phone.

There is also an error cost. Status passed through several people loses accuracy. "Nearly done" becomes "done", and the customer is told something that is not quite true.

## Common misidentification

The common responses are to hire a second coordinator, to require technicians to call in after each job, or to set up a group chat for updates. A second coordinator doubles capacity for the call chain without removing it. Mandatory call-ins add calls. A chat group records updates, but in a stream that is hard to search and not linked to the job, so people still ask.

## Possibility

In a better state, every job has a record that shows its current status, updated by the technician with a tap at each change: travelling, on site, waiting for parts, completed. Office staff in every department read that status directly. Customers receive an automatic message at key points and can check status themselves. The coordinator's time shifts to handling exceptions such as delays and rescheduling, rather than relaying routine updates. Mobile field service apps, such as the one described in [Microsoft's Field Service mobile app overview](https://learn.microsoft.com/en-us/dynamics365/field-service/mobile/overview), support viewing bookings and recording work from a phone, including offline once an administrator configures it.

## Intervention

Start by counting status calls for one week, internal and external, and noting who asked, who was called and how long it took to get an answer.

## Practical next actions

1. **Count the call chains.** Log every job status question for a week, with the number of people involved in answering it.
2. **Define a few statuses.** Keep it simple: scheduled, travelling, on site, waiting for parts, completed.
3. **Make updating faster than calling.** Give technicians a one-tap way to change status on their phone.
4. **Let every department read status.** Give reception, stores, accounts and sales direct view access to job records.
5. **Notify customers automatically.** Send a message when the technician is on the way and when the job is complete.
6. **Protect technician time.** Agree that technicians are called only for exceptions that the status record cannot answer.

## Diagnostic questions

- How many people are involved in answering one job status question today?
- How many times a day are technicians interrupted to report status?
- Which departments ask for job status, and how do they get it?
- Could a customer find out their job status without calling you?
- How long after completion does accounts know a job can be invoiced?

## Article summary

When job status lives only with the technician, every question about a job becomes a chain of phone calls that interrupts the people doing the work. Recording status once, at the moment it changes, lets customers and every department read it directly. That frees coordinators, protects technician time and speeds up billing. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine how job status travels in your business and how Mellorca may be able to help.
