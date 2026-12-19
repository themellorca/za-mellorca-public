---
hub: insights
record_id: INS-238
slug: how-to-design-better-operational-data
title: How to Design Better Operational Data
description: Operational data is the information people and systems use to run the work every day. Design it around decisions, one home per fact, clear definitions and checks at capture.
lead: Operational data is the information people and systems use to run the work every day. Design it around decisions, one home per fact, clear definitions and checks at capture.
category: Data Quality
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Data Quality
sources:
  - The Government Data Quality Framework | https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework
  - Database normalization description | https://learn.microsoft.com/en-us/office/troubleshoot/access/database-normalization-description
related:
  - How to Automate Documents Without Creating Bad Data | /insights/how-to-automate-documents-without-creating-bad-data-checks-confidence-and-review/
  - Why data quality gets worse as a business grows | /insights/why-business-data-quality-declines-with-growth/
  - Why Required Fields Do Not Automatically Create Good Data | /insights/why-required-fields-do-not-automatically-create-good-data/
summary: Operational data is the information people and systems use to run the work every day. Design it around decisions, one home per fact, clear definitions and checks at capture.
layout: plain
---
A Johannesburg facilities maintenance firm had plenty of data. Every job had a record in its job management system, every technician filled in a mobile form, and every invoice went through accounting. Yet the operations manager could not reliably answer simple questions: how many jobs were waiting on parts, which clients had repeat call-outs for the same fault, or how long jobs took from request to completion. The data existed, but it had not been designed to answer those questions. Statuses meant different things to different people, the fault description was free text, and the completion date was sometimes the day the technician finished and sometimes the day the invoice went out.

Operational data is the information a business uses to run its daily work: orders, jobs, cases, tasks, statuses, dates and the people and things they relate to. It is different from reporting data, which is assembled after the fact. When operational data is designed well, good reports follow with little effort. When it is not, no amount of reporting work can fix it.

## Start from the decisions, not the fields

Most data structures grow field by field as people ask for "a place to record" something. A better approach starts from the decisions the data must support. List the questions people ask every day or week: what should I work on next, what is stuck and why, which customers need attention, are we on track this month? Then work out what information is needed, at what moment, to answer each one.

This usually reveals that a few well-defined fields matter far more than many loosely defined ones. Our article on [why more fields usually do not fix data quality](/insights/why-more-fields-usually-do-not-fix-data-quality/) explores that trap.

## Know what "good enough" means

The UK government's [Data Quality Framework](https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework) defines data quality as fitness for purpose and uses six dimensions: completeness, uniqueness, consistency, timeliness, validity and accuracy. They are a practical checklist for operational data design:

- **Completeness:** are the fields needed for the next step filled in when that step begins?
- **Uniqueness:** is each customer, site, asset or job recorded once?
- **Consistency:** does the same fact agree across systems and screens?
- **Timeliness:** is the status updated soon enough to be useful for today's decisions?
- **Validity:** are values in the right format and from the allowed list?
- **Accuracy:** does the record match what actually happened?

Not every field needs to score highly on every dimension. A job's status needs to be timely and valid. A client's billing address needs to be accurate and unique. Decide which dimensions matter for each important field, and design for those.

## Give every fact one home

When the same information is stored in several places, the copies drift apart. Microsoft's guide to [database normalisation](https://learn.microsoft.com/en-us/office/troubleshoot/access/database-normalization-description) puts it simply: if data that exists in more than one place must be changed, it must be changed the same way everywhere, and a customer address change is easier if the address is stored only once. The same principle applies across business systems. Decide which system owns each kind of information and have others read from it. Our guide to [deciding which system owns which data](/insights/how-to-decide-which-system-owns-which-data/) sets out how.

## Define statuses as states, not moods

Status fields are the backbone of operational data, and they are often the weakest part. Common problems include statuses that overlap ("in progress" and "being worked on"), statuses that describe a reason rather than a state ("waiting for John"), and statuses that different teams interpret differently.

Good status design follows a few rules:

- Each status describes a single state of the work that everyone would recognise.
- Each status has a defined entry condition and an owner.
- Reasons are captured separately, from a short list, so "on hold" can be broken down into "awaiting parts", "awaiting client access" and "awaiting approval".
- The date and time of every status change is recorded automatically.

The last rule is what makes cycle times, ageing and bottleneck analysis possible later, without anyone having to rebuild history from emails.

## Replace free text where it drives decisions

Free text is useful for notes and context, but poor for anything you need to count, filter or route. If people regularly ask "how many jobs were for fault X?" then fault type should be a pick-list, with free text for detail. Keep the lists short, review them quarterly, and include an "other" option that someone monitors, so the list evolves with reality.

## Capture data where and when the work happens

The most accurate time to record a fact is the moment it happens, by the person who knows it. A technician recording "awaiting parts" on site, with the part number, is far more reliable than an office administrator reconstructing it from a phone call the next morning. Design forms around the moment of capture, ask only what is known then, and leave the rest for later stages. Our piece on [what data should be required at the point of capture](/insights/what-data-should-be-required-at-the-point-of-capture-and-what-can-wait/) covers this balance.

## Write the definitions down

A field called "completion date" will be interpreted three ways unless someone writes down what it means. A short data dictionary listing each important field, its meaning, its allowed values, who sets it and when, prevents years of argument about numbers. Our article on [what a practical data dictionary looks like](/insights/what-a-practical-data-dictionary-looks-like/) gives a template.

## Check quality continuously

Operational data degrades unless someone watches it. Build simple checks into daily work: a view of jobs with no status change in five days, a list of records missing required fields, a weekly duplicate check on customers. Make the checks part of a named person's routine rather than an occasional clean-up project.

## What the maintenance firm changed

The firm replaced its eight overlapping statuses with five clear ones and added an "on hold reason" pick-list. It split completion into "work completed" set by the technician and "invoiced" set by accounting. Fault description became a pick-list of twelve categories plus notes. Within two months, the operations manager had a reliable weekly view of jobs waiting on parts and a list of sites with repeat faults, built directly from the job system with no spreadsheet assembly.

## Practical next actions

1. List the ten operational questions your managers ask most often and identify the fields needed to answer each.
2. Review your main status field and rewrite it so each value is a distinct state with an entry condition and owner.
3. Add a separate reason field for on-hold or blocked work, using a short pick-list.
4. Choose one owning system for each key type of information and remove manual copies where possible.
5. Write a one-page data dictionary for your twenty most important fields and share it with every team that uses them.
6. Set up three standing quality checks, such as stale records, missing fields and duplicates, and assign each to a named person.
