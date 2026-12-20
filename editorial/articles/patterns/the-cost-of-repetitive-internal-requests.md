---
hub: patterns
record_id: PAT-191
slug: the-cost-of-repetitive-internal-requests
title: The Cost of Repetitive Internal Requests
description: Letters, payslip copies, access cards and bookings arrive by chat, phone and email all day. Individually small, together they absorb skilled staff time. Here is how to manage them.
lead: Letters, payslip copies, access cards and bookings arrive by chat, phone and email all day. Individually small, together they absorb skilled staff time. Here is how to manage them.
category: People Operations & Internal Service
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: People Operations & Internal Service
pattern_family: People Operations & Internal Service
observable_condition: Payroll, admin and IT staff receive a steady stream of small, repeated requests by WhatsApp, phone, email and in person, and fall behind on planned work without anyone counting the volume.
primary_identification: Unmanaged internal demand: recurring request types are undefined, arrive through many channels and are handled manually from scratch each time.
commercial_value_dimensions: Administrative capacity, productivity, employee experience and avoided hiring
sources:
  - Categorize customer requests into request types - Jira Service Management Cloud - Atlassian Support | https://support.atlassian.com/jira-service-management-cloud/docs/what-are-request-types/
  - Overview of cloud flows - Power Automate | https://learn.microsoft.com/en-us/power-automate/overview-cloud
related:
  - Why Internal Service Can Be as Frictional as Customer Service | /patterns/why-internal-service-can-be-as-frictional-as-customer-service/
  - Why HR Data Is Different in Payroll, IT and Operations | /patterns/why-hr-data-differs-between-payroll-it-and-operations/
  - When a new employee's first months run on emails and memory | /patterns/when-a-new-employees-first-months-run-on-emails-and-memory/
summary: Letters, payslip copies, access cards and bookings arrive by chat, phone and email all day. Individually small, together they absorb skilled staff time. Here is how to manage them.
layout: plain
---
## Observable condition

At a citrus packing and export business outside Mbombela, the head office team of twelve supports a seasonal workforce of several hundred. Each morning the same kinds of requests arrive. A packhouse worker needs a proof-of-employment letter for a bank. A supervisor needs a new access card for a temporary worker. Someone wants a copy of last month's payslip. A manager asks for a bakkie to be booked for Thursday. Three people need their passwords reset.

The requests come by WhatsApp, phone, email, a note left at reception and a tap on the shoulder. Each one is small. The payroll officer, the office manager and the one IT person handle them between their real work, and by the end of the day they have often done little else.

Nobody counts these requests, so nobody knows how many there are.

## Realisation

The realisation is that repetitive internal requests are a workload, not an interruption. Individually they take minutes. Together they can consume a substantial part of several people's week, and they arrive in a way that fragments concentration on the work those people were hired to do.

Because the requests are informal, their cost is invisible. There is no queue, no count and no record of how long each took. The business sees busy support staff and assumes it needs more of them.

**Realisation prompt:** ask your payroll, admin and IT staff to tally every internal request they receive for one week, by type and channel. Which five types make up most of the list?

## Identification

This is a pattern of unmanaged internal demand. The visible symptom is support staff who are constantly busy but fall behind on planned work. The common assumption is that requests are a normal part of the job. The structural cause is that recurring request types have never been defined, so each one is handled from scratch, through whatever channel it arrived in, by whoever is asked.

It differs from [why teams keep asking the same internal questions](/patterns/why-teams-keep-asking-the-same-internal-questions/), which concerns information people cannot find. This pattern concerns requests for something to be done: a letter issued, an account changed, a resource booked.

## Diagnosis

- **Request types are undefined.** The business has never listed what people routinely ask for and what each request needs.
- **Too many channels.** Requests arrive in chat, email, phone and in person, so there is no single list of work in progress.
- **Information is incomplete.** The requester leaves out an ID number, a date or a reason, so the handler has to ask.
- **Every request is manual.** Letters are typed, payslips are found and emailed, bookings are written in a diary.
- **No measurement.** Volume, turnaround and repeat requests are not tracked, so nobody can prioritise improvements.

## Commercial impact

The commercial value at stake is administrative capacity, productivity and employee experience.

Capacity is the direct cost. Skilled staff in payroll, finance and IT spend time on tasks that follow the same steps each time. Work that needs their skill, such as reconciling payroll before a deadline or securing systems, is squeezed.

Productivity suffers through constant switching. Each request breaks concentration, and the person returns to a complex task more slowly than they left it.

Employees experience inconsistent service. A request sent to the right person on a quiet day is handled in minutes; the same request on a busy day waits until someone follows up. That pattern is especially frustrating for seasonal and shift workers who cannot easily come to the office.

There is also a hiring cost. When the hidden workload is mistaken for growth, the answer is often another administrator rather than a better process.

## Common misidentification

The first misreading is that staff are simply too slow or disorganised. In most cases they are responding to an unstructured flow of work as well as anyone could.

The second is to ban informal channels without offering an easier alternative. People will keep sending WhatsApps if the official route is harder.

The third is to automate everything at once. Without first defining request types, automation simply speeds up a muddled process.

## Possibility

The possibility is a short list of defined request types, each with a simple form that collects what the handler needs, a single place where requests are logged, and automation for the steps that never change. Some requests, such as payslip copies or leave balances, become self-service. Others, such as access cards or vehicle bookings, are routed to the right person with everything attached.

Service management tools are built around this idea. [Atlassian's documentation on request types](https://support.atlassian.com/jira-service-management-cloud/docs/what-are-request-types/) describes them as the categories of requests people can submit to a service team, used to organise incoming work and respond more efficiently. Workflow automation can then handle the repetitive steps; [Microsoft's overview of cloud flows](https://learn.microsoft.com/en-us/power-automate/overview-cloud) describes automations triggered by events, by a button, or on a schedule. Many other platforms provide equivalent features.

## Intervention

Begin with a one-week count. Ask support staff to log every request by type, channel and time taken. Most businesses find that a handful of request types account for most of the volume.

For the top five, define what information is needed, who handles it and the expected turnaround. Create a single, easy channel for them, such as a form on a shared phone link or a simple request portal, and make it easier than sending a message.

Then automate the predictable steps. Proof-of-employment letters can be generated from a template, payslip copies can be self-service, and routine bookings can follow a shared calendar. A [business automation and AI workflow](/services/business-automation-ai-workflows/) engagement can help decide which request types to automate first.

## Practical next actions

1. Log every internal request received by payroll, admin and IT for one week, with type, channel and time taken.
2. Identify the five request types that make up the largest share of volume.
3. Define the required information, owner and turnaround for each of those five types.
4. Offer one simple channel for those requests and make it easier to use than chat or email.
5. Automate or move to self-service the steps that are identical every time.
6. Review volume and turnaround monthly and add the next most common request type.

## Common questions

### Are internal requests really costly if each takes only a few minutes?

They can be, because volume and interruption add up. The only way to know is to count them for a week and look at the total time and the work that was displaced.

### Do we need a full service desk system?

Not at first. A shared form and a simple tracked list can establish request types and volumes. A dedicated tool becomes worthwhile once the process is defined and the volume justifies it.

### How do we stop people using WhatsApp for requests?

Make the official route quicker and more reliable than chat. A short mobile form with fast, visible responses usually changes behaviour more than a rule does.

## Diagnostic questions

- How many internal requests do your support staff receive in a typical week?
- Which request types are repeated most often, and how many channels do they arrive through?
- How often does a handler need to go back to the requester for missing information?
- What planned work regularly slips because of request volume?

## Bottom line

Repetitive internal requests are a real workload hidden by their small size and informal arrival. Counting them, defining the common types, offering one easy channel and automating the predictable steps returns capacity to skilled staff and gives employees faster, more consistent service.

## Article summary

If your payroll, admin and IT people are always busy yet always behind, repetitive internal requests may be absorbing the time. Treating them as defined, measured work is the first step to reclaiming it. Read more under [manual work and admin](/topics/manual-work-and-admin/). If this condition is familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where internal demand is landing in your business and how Mellorca may be able to help.
