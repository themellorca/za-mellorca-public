---
hub: patterns
record_id: PAT-192
slug: why-internal-service-can-be-as-frictional-as-customer-service
title: Why Internal Service Can Be as Frictional as Customer Service
description: Staff chasing IT, finance and HR face the same frustrations a poorly served client would: no owner, no status, no date. Here is why internal service needs design too.
lead: Staff chasing IT, finance and HR face the same frustrations a poorly served client would: no owner, no status, no date. Here is why internal service needs design too.
category: People Operations & Internal Service
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: People Operations & Internal Service
pattern_family: People Operations & Internal Service
observable_condition: Staff needing equipment, reimbursements or access are passed between IT, finance, HR and managers, repeat themselves, chase for updates and never know when a request will be done.
primary_identification: Undesigned internal service: cross-department requests have no front door, journey owner, visible status or agreed turnaround.
commercial_value_dimensions: Employee productivity, employee experience and retention, support department capacity and client delivery
sources:
  - Categorize customer requests into request types - Jira Service Management Cloud - Atlassian Support | https://support.atlassian.com/jira-service-management-cloud/docs/what-are-request-types/
  - Get started with Power Automate approvals - Power Automate | https://learn.microsoft.com/en-us/power-automate/get-started-approvals
related:
  - Why HR Data Is Different in Payroll, IT and Operations | /patterns/why-hr-data-differs-between-payroll-it-and-operations/
  - The Cost of Repetitive Internal Requests | /patterns/the-cost-of-repetitive-internal-requests/
  - When People Processes Depend on One Person's HR Knowledge | /patterns/when-people-processes-depend-on-one-persons-hr-knowledge/
summary: Staff chasing IT, finance and HR face the same frustrations a poorly served client would: no owner, no status, no date. Here is why internal service needs design too.
layout: plain
---
## Observable condition

An engineering consultancy in Centurion prides itself on client service. Clients get a named contact, regular updates and quick answers. Inside the firm, the experience is very different.

A project engineer needs a laptop replaced before a site visit. She emails IT, who say it needs finance approval. Finance asks which project it should be charged to. The project manager is on leave. A week later she phones IT again and is told the request was "with finance". Meanwhile her travel claim from last month has not been paid, and when she asks, she is told to resubmit because the form was the old version.

She has explained the same thing to four people, has no idea where either request stands and has given up expecting a date. If a client were treated this way, the firm would call it a service failure.

## Realisation

The realisation is that employees are customers of the business's internal services, and they suffer exactly the frictions the business works hard to remove for its clients: being passed between departments, repeating information, chasing for updates and receiving no clear answer about when something will happen.

The difference is that nobody designs internal service. There are no service expectations, no single point of contact and no status visibility. The cost lands on the people the business most needs to be productive.

**Realisation prompt:** think of the last thing you needed from another department. How many people did you speak to, how many times did you follow up, and did you ever know when it would be done?

## Identification

This is a pattern of undesigned internal service. The visible symptom is staff chasing IT, finance, HR and facilities for things they need to do their jobs. The common assumption is that internal departments are under-resourced or unresponsive. The structural cause is that internal requests that cross departments have no defined entry point, owner, status or expected turnaround.

It mirrors [why service teams spend their day chasing internal answers](/patterns/why-service-teams-spend-their-day-chasing-internal-answers/), where the friction reaches customers. Here the friction stays inside, but it still consumes capacity and goodwill.

## Diagnosis

- **No front door.** Staff must know which department, and which person, handles each kind of request.
- **Cross-department steps are invisible.** A request that needs IT, finance and a manager moves between inboxes with nobody owning the whole journey.
- **No status.** The requester cannot see whether the request is waiting, approved or in progress.
- **No expectation.** There is no agreed turnaround, so "soon" means anything from an hour to a month.
- **Forms and rules change silently.** Requests are rejected for using an old form or missing information nobody asked for.
- **No feedback loop.** Internal departments never learn which requests cause the most frustration.

## Commercial impact

The commercial value at stake is productivity, employee experience, retention and, indirectly, client service.

Productivity is lost twice. The requester spends time chasing, and the work that depends on the request, such as a site visit or a client deliverable, is delayed or done without the right tools.

Employee experience and retention suffer. Staff who feel the business makes simple things difficult are more likely to disengage, and reimbursement delays in particular feel personal.

Internal departments lose capacity to status questions. Every follow-up call or email to IT or finance is time spent explaining rather than resolving.

Client service is affected eventually. Engineers waiting for equipment or approvals cannot deliver on time, and the friction inside becomes a delay outside.

## Common misidentification

The first misreading is that support departments need more staff. More people handling an undesigned flow still leaves requests lost between departments.

The second is that staff should be more patient or plan further ahead. Some planning helps, but it cannot fix a request that nobody owns.

The third is to treat each frustration as a one-off. Internal service problems repeat, and they repeat in the same handoffs.

## Possibility

The possibility is internal service designed with the same care as client service. Staff raise requests through one front door. Each request type has a clear owner, a form that asks for everything needed up front, and an expected turnaround. Approvals that cross departments are routed automatically and recorded. The requester can see the status at any time.

The tools for this are widely available. [Atlassian's documentation on request types](https://support.atlassian.com/jira-service-management-cloud/docs/what-are-request-types/) describes how a service team defines the categories of request people can submit, so incoming work is organised and handled more efficiently; the same approach is used by IT, HR and facilities teams. For cross-department sign-off, [Microsoft's guide to Power Automate approvals](https://learn.microsoft.com/en-us/power-automate/get-started-approvals) describes approvers being notified and responding from Outlook, Teams or the Power Automate action centre, with sequential or parallel approval options. Comparable features exist in other platforms.

## Intervention

Start by listening. Ask a sample of staff which internal requests frustrate them most and where they get stuck. Combine this with a count of follow-up messages received by IT, finance and HR over two weeks.

Choose the three most painful request journeys, often equipment, reimbursements and access, and map them end to end across departments. Assign one owner for the whole journey, define the information required at the start and agree a turnaround.

Then provide a single front door and visible status, and route approvals automatically. Publish the turnaround expectations so staff know what to expect. A [digital operations](/services/digital-operations/) review can help design the front door and decide which journeys to digitise first.

## Practical next actions

1. Survey staff on the three internal requests that cause them the most frustration.
2. Count follow-up and status messages received by IT, finance and HR over two weeks.
3. Map the top three request journeys end to end and name one owner for each.
4. Create one front door for internal requests with forms that ask for everything up front.
5. Route cross-department approvals automatically and make request status visible to the requester.
6. Publish turnaround expectations and review performance against them monthly.

## Common questions

### Why should internal service be designed like customer service?

Because employees experience the same frictions as customers when requests are passed around without ownership or status. Designing internal service protects their time and the work that depends on it.

### Does every small business need a service desk?

Not necessarily a dedicated tool. What every business needs is a clear entry point, owners and expectations for common requests. The tool can follow once those are agreed.

### Which internal requests should be improved first?

Start with the requests that block revenue-earning work or affect staff pay, such as equipment for field staff and expense reimbursements. Those carry the highest cost and the most frustration.

## Diagnostic questions

- Do staff know where to send each type of internal request without asking around?
- Can a requester see the status of a request without phoning someone?
- Who owns a request that needs IT, finance and a manager to act?
- Are there published turnaround expectations for internal requests?

## Bottom line

Internal service is often as frictional as poor customer service because nobody designs it. A single front door, clear owners, complete request forms, automatic approvals and visible status turn chasing into flow and give staff the same reliability the business promises its clients.

## Article summary

If your staff spend their time chasing other departments for equipment, approvals and reimbursements, the friction is a design gap, not a people problem. Treating internal service with the care you give clients returns time and goodwill to your team. Related reading sits under [people, time and wellbeing](/topics/people-time-and-wellbeing/). If this condition is familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where internal requests get stuck in your business and how Mellorca may be able to help.
