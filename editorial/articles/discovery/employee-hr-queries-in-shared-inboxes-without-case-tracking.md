---
hub: discovery
record_id: DISC-236
slug: employee-hr-queries-in-shared-inboxes-without-case-tracking
title: Employee queries lost in a shared HR inbox: moving to tracked cases
description: One HR address receives letters, pay queries and grievances, and nobody can say who owns each one or how long it has waited. How to give every employee query an owner, a status and a target.
lead: One HR address receives letters, pay queries and grievances, and nobody can say who owns each one or how long it has waited. How to give every employee query an owner, a status and a target.
category: HR & Workforce Operations
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: HR & Workforce Operations
problem_domain: HR & Workforce Operations
problem_owner: HR operations manager
budget_owner: HR director or COO
sources:
  - Shared mailboxes in Exchange Online | https://learn.microsoft.com/en-us/exchange/collaboration-exo/shared-mailboxes
  - About service level agreements (SLAs) - Jira Service Management Cloud - Atlassian Support | https://support.atlassian.com/jira-service-management-cloud/docs/what-are-slas-and-how-do-i-view-them-in-my-service-project/
  - https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf | https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf
related:
  - Why contractor records live outside HR and what it costs at payroll time | /discovery/contractor-records-kept-outside-hr-and-payroll-workforce-register/
  - Why employee documents collected by email attachment get lost and exposed | /discovery/employee-documents-collected-as-email-attachments-scatter-personal-information/
  - Employee onboarding leaves HR chasing every other department | /discovery/employee-onboarding-leaves-hr-chasing-multiple-departments/
summary: One HR address receives letters, pay queries and grievances, and nobody can say who owns each one or how long it has waited. How to give every employee query an owner, a status and a target.
layout: plain
---
A retail group with eleven stores across KwaZulu-Natal and the Eastern Cape gives its staff one address for anything to do with HR or pay. Three people in head office can open the mailbox. In a normal month it receives questions about leave balances, requests for proof of employment, UIF letters, payslip queries, medical aid changes and the occasional complaint about a manager. After the group opens four new stores, the volume roughly doubles. Messages are read by one person, marked unread again by another, answered twice or not at all. A cashier who asked for a salary confirmation letter for a lease waits nine days and then phones the regional manager, who phones HR, who cannot find the original email.

The mailbox received every query. It could not say who was handling each one, how long it had been waiting, or whether it was finished.

## The problem in plain language

A shared HR inbox is a sensible start: employees have one place to write, and several HR staff can respond. As volume grows, its limits show. Email has no owner per message, no status beyond read and unread, no due date and no reporting. Two people can work on the same query, or each can assume the other has it. Follow-ups arrive as new messages that are not linked to the first. Sensitive queries about health, pay or grievances sit alongside routine ones, visible to everyone with access. Nobody can answer simple management questions such as how many queries came in last month, how long they took, or which ones are still open.

## What HR managers are actually trying to solve

HR managers describe this as "our HR inbox is out of control" or "we need a ticketing system for employee queries". What they want is for every query to have one owner, a status and a target time, for repeated questions to be answered once and published, for sensitive cases to be visible only to the right people, and for the business to see volumes and response times by type.

## Why a shared mailbox cannot track cases

A shared mailbox is designed for shared sending and reading, not for assigning work. Microsoft's documentation on [shared mailboxes in Exchange Online](https://learn.microsoft.com/en-us/exchange/collaboration-exo/shared-mailboxes) describes them as a way for a group to monitor and send email from a common address, and explains that when someone replies, the email looks as if it came from the shared mailbox rather than the individual. Permissions are about who can open and send from the mailbox. That is useful for a consistent sender address, but it also means the mailbox itself does not record which person took responsibility for which query.

Case tools work differently. Atlassian's documentation on [service level agreements in Jira Service Management](https://support.atlassian.com/jira-service-management-cloud/docs/what-are-slas-and-how-do-i-view-them-in-my-service-project/) explains that targets for time to first response and time to resolution can be applied automatically to each request type as requests arrive, with a timer showing how long remains before a target is breached. Many HR and service desk tools offer the same idea. The point is not a particular product: it is that each query becomes a record with an owner, a type, a clock and an end.

## Why the law makes tracking more than a convenience

Some employee queries carry legal timeframes or sensitivity. Under section 23 of the [Protection of Personal Information Act](https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf), a person may ask a business to confirm whether it holds personal information about them and to provide a record of that information within a reasonable time. Employees make these requests, sometimes in a plain email to HR. A request that is lost in a shared inbox is not answered within a reasonable time. Grievances and health-related queries also need restricted access, which a mailbox open to the whole HR team does not provide.

## Why headcount growth makes it urgent

Query volume rises with headcount, but it also rises faster when the business adds sites, shifts and employees who rarely sit near HR. New stores, branches or remote teams mean more people who cannot walk over to ask. The shared inbox tends to be the last process anyone redesigns, because it still technically works, so the strain shows up as slow replies and frustrated staff before anyone measures it.

## The economic consequence

HR time goes into searching, duplicating and following up rather than resolving. Employees lose working time chasing answers and escalate through managers, pulling more people in. Delayed letters and payslip corrections affect employees' lives outside work, which damages trust and retention. Unanswered information requests and poorly protected sensitive queries create legal and reputational risk. And without data, HR cannot show leadership the workload, so the team stays under-resourced.

## The root cause

The root cause is that intake and case management were never separated. Email is a reasonable way for employees to ask. It is a poor way to manage the answer. Contributing causes are the absence of query categories, so nothing can be routed or measured; no agreed response targets; and no published answers to common questions, which our pattern on [HR answering questions employees could look up](/patterns/when-hr-answers-the-same-questions-employees-could-look-up/) describes. The wider mechanics are covered in our insight on [why shared inboxes become operational bottlenecks](/insights/why-shared-inboxes-become-operational-bottlenecks/).

## A practical intervention

Categorise the queries. Review a month of messages and group them into eight to twelve types, such as letters, leave, pay, benefits, personal details, information requests and grievances.

Turn each query into a case. Route the HR address into a case or ticketing tool, or an HR system's case module, so every message creates a record with a type, an owner and a status. Employees can still email; the tool tracks it.

Set targets by type. Agree first-response and resolution targets per category, shorter for urgent pay issues, with an explicit target for personal information requests.

Restrict sensitive types. Route grievances, health and disciplinary queries to a restricted queue visible only to named people.

Publish the frequent answers. Use the case data to identify the most common questions and publish answers and self-service letters, so volume falls over time.

Report monthly. Share volumes, response times and open cases by type with HR leadership.

## Diagnostic questions

- How many employee queries did HR receive last month, and how many are still open?
- For any given query, can you tell who is handling it?
- Who can read grievance or medical queries sent to the HR inbox?
- How would you know if an employee's request for their personal information was overdue?
- Which five questions make up most of the volume?

## What good looks like

Employees still have one simple way to ask. Every query becomes a case with an owner, a type and a target. Sensitive cases are restricted. HR sees what is open and overdue at a glance, common answers are published, and leadership receives a short monthly view of demand and service.

## Where Mellorca fits

Mellorca helps HR teams move from a shared inbox to tracked employee cases, design categories and targets, and connect case data to self-service content, through [digital operations improvement](/services/digital-operations-improvement/). Related reading sits under our [manual work and admin](/topics/manual-work-and-admin/) topic.

## Practical next actions

1. Export a month of HR inbox messages and sort them into query types.
2. Count how many queries were answered twice, not answered or answered after more than five working days.
3. Choose a case tool or HR system module that turns each email into a tracked case with an owner.
4. Agree response targets for each query type, including personal information requests.
5. Set up a restricted queue for grievances, health and disciplinary queries.
6. Publish answers to the five most common questions and review case volumes monthly.

## Common questions

### Do employees need to log into a portal to raise a query?

Not necessarily. Most case tools can turn an email to the existing HR address into a tracked case, so employees keep writing as they do now. A portal can be added later for self-service.

### Is a ticketing system too impersonal for HR?

The tracking happens behind the scenes. Employees still get a personal reply, usually faster, and sensitive matters can still move to a conversation in person.

### How small can a business be before this is worth doing?

If more than one person answers HR queries, or if queries are going unanswered, tracking is worth considering. Volume matters less than whether anyone can see what is still open.

*Method note: the retail scenario is illustrative, not a client case. Vendor documentation is used to show how shared mailboxes and service targets work; other tools offer similar features. Legal references are summarised from the Act as published on the South African government website.*
