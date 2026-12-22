---
hub: patterns
record_id: PAT-241
slug: the-cost-of-free-text-fields-in-structured-business-processes
title: The Cost of Free-Text Data in Structured Processes
description: Typed comment boxes where a defined value belongs make records impossible to count, filter or automate. The cost lands on whoever analyses the data later.
lead: Typed comment boxes where a defined value belongs make records impossible to count, filter or automate. The cost lands on whoever analyses the data later.
category: Data Quality, Ownership & Governance
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Data Quality, Ownership & Governance
pattern_family: Data Quality, Ownership & Governance
observable_condition: Key fields in structured forms, such as reasons, categories and statuses, are typed as free text, so the business cannot count, filter or route on them without manual interpretation.
primary_identification: Unstructured capture inside a structured process: comment boxes doing the work of controlled values, with no agreed list, type or owner for the field.
commercial_value_dimensions: Decision quality, automation readiness, labour time and compliance risk
sources:
  - Create a choice column - Power Apps | https://learn.microsoft.com/en-us/power-apps/maker/data-platform/custom-picklists
  - Column data types in Microsoft Dataverse - Power Apps | https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields
  - Section 16 Quality of information - POPIA | https://popia.co.za/section-16-quality-of-information/
related:
  - Why Clean Data Is a Revenue, Service and Risk Issue, Not an IT Issue | /patterns/why-clean-data-is-a-revenue-service-and-risk-issue-not-an-it-issue/
  - The Signs That Your Data Foundation Is Blocking Scale | /patterns/signs-your-data-foundation-is-blocking-scale/
  - When Legacy Records Quietly Limit New Technology | /patterns/when-legacy-records-quietly-limit-new-technology/
summary: Typed comment boxes where a defined value belongs make records impossible to count, filter or automate. The cost lands on whoever analyses the data later.
layout: plain
---
## Observable condition

A Gqeberha engineering supplier with about sixty staff logs every customer return in its job system. The return form has a box labelled "Reason". Counter staff type whatever comes to mind: "damaged", "dmg in transit", "wrong part", "customer changed mind", "see email", "faulty?", or nothing at all. The form works. Every return is recorded.

At the end of the quarter the operations manager wants to know why returns have risen and which suppliers are behind them. The system holds hundreds of reasons, but they cannot be counted. Someone exports the list to a spreadsheet and spends two days reading each line, guessing what "see email" meant, and sorting the entries into categories by hand. By the time the analysis is done, the quarter's buying decisions have already been made.

The process is structured. The one field that matters most for learning from it is not.

## Realisation

The realisation is that a free-text box in a structured process quietly turns data into notes. Notes are useful to the person who wrote them, at the moment they wrote them. They are almost useless to anyone who needs to count, filter, route or automate later.

Free text feels harmless because it never blocks anyone. Nobody is stopped by a dropdown that lacks the right option. But the cost does not disappear. It moves downstream, to whoever has to interpret thousands of entries written in dozens of personal styles.

**Realisation prompt:** open one of your most-used forms and look at the free-text fields. For each one, ask whether anyone has ever tried to report on it, and what happened when they did.

## Identification

This is a pattern of unstructured capture inside a structured process. The visible symptom is a report, dashboard or automation that cannot use a field because its contents vary too much. The common assumption is that staff are careless or that the reporting tool is weak. The structural cause is that the field was designed as a comment box when the business actually needed a controlled value, so every person invents their own vocabulary.

It overlaps with [why reporting problems often begin with data capture](/patterns/why-reporting-problems-often-begin-with-data-capture/), which looks broadly at how capture errors reach reports. This pattern is narrower: it is about the specific design choice of an open text field where a defined list, number or date should sit, and what that choice costs across the whole process.

## Diagnosis

- **Comment boxes doing the work of categories.** Reasons, statuses, product types and locations are typed rather than selected, so the same thing is recorded many ways.
- **Numbers and dates stored as text.** Quantities, amounts and dates entered as free text cannot be added, compared or sorted reliably.
- **No agreed list to choose from.** Even when staff want to be consistent, there is no defined set of reasons or categories that everyone uses.
- **"Other" as the easy exit.** Where a list exists, an open "other" option with a text box gradually absorbs most entries.
- **Nobody revisits the form.** Forms are built once, often quickly, and never reviewed against the questions the business now asks of the data.

## Commercial impact

The commercial value at stake is decision quality, automation readiness, labour time and risk.

Decision quality suffers first. When the reason for a return, a cancellation or a complaint cannot be counted, managers decide on impressions rather than evidence. Supplier conversations, staffing choices and pricing changes rest on whoever remembers the most vivid case.

Automation stalls. A workflow can route a return marked "damaged in transit" to the courier claims process, but only if that value is recorded the same way every time. Free text forces a person to read and decide, which means the step cannot be automated safely.

Labour is spent on interpretation. Every analysis starts with someone cleaning and categorising entries by hand, and the same work is repeated each time a new question is asked.

Where the field holds information about people, there is also a compliance angle. [Section 16 of POPIA](https://popia.co.za/section-16-quality-of-information/) requires a responsible party to take reasonably practicable steps to ensure personal information is complete, accurate, not misleading and updated where necessary. Inconsistent free-text entries make that harder to show.

## Common misidentification

The usual misreading is that the problem is reporting. Businesses buy a better reporting tool and find it cannot count what was never recorded consistently.

A second is to blame staff and issue a memo asking for "proper descriptions". Consistency improves for a few weeks, then drifts again, because nothing in the form itself guides the entry.

A third is to remove free text entirely. People still need somewhere to add context. The aim is to separate the structured value from the optional note, not to ban notes.

## Possibility

The possibility is a form where every field that will be counted, filtered or used to trigger work has a defined type, and free text is kept for genuine commentary. Most business platforms already support this. Microsoft's documentation on [choice columns in Power Apps](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/custom-picklists) describes them as dropdown lists of fixed values that help ensure data consistency, and notes that a global choice can be defined once and reused by other columns. The same documentation on [Dataverse column data types](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields) sets out separate types for whole numbers, currency, dates, email addresses, phone numbers and lookups to other records, each of which constrains what can be entered.

The same principle applies in spreadsheets, form builders and accounting packages: decide what kind of value each field should hold before deciding how it looks.

## Intervention

Start with the questions the business keeps asking. For each one, trace which form field should answer it and look at what that field actually contains.

Where the contents fall into recognisable groups, draft a short list of values with the people who fill in the form. Keep it short enough to scan, and include a clearly named option for genuine exceptions, with a separate note field beside it.

Change the field type, then map the most common historical entries to the new values so past data becomes usable as well. Review the exceptions each month: if the same note keeps appearing, it probably deserves its own value.

## Practical next actions

1. List the five questions managers most often ask of your operational data, and the field that should answer each one.
2. Export a sample of entries from each of those fields and count how many different ways the same thing is written.
3. Agree a short list of values for each field with the staff who use the form daily.
4. Change numeric, date and category fields to typed fields, and keep a separate optional note for context.
5. Map the most frequent past entries to the new values so historical reporting improves too.
6. Review "other" and note entries monthly and add values where a pattern appears.

## Common questions

### Will dropdown lists slow staff down?

Usually the reverse. Selecting from a short, well-ordered list is faster than typing, and it removes the need to think about wording. The list must be kept short and relevant for this to hold.

### What do we do with years of old free-text data?

Map the most common entries to the new values and leave the long tail as historical notes. Most of the value sits in a handful of frequent phrases, so a partial clean-up is often enough.

### Who should decide the list of values?

The manager who uses the data to make decisions should own the list, with input from the people who capture it. Changes should go through that owner so the list does not grow without control.

## Diagnostic questions

- Which fields on your main forms have you tried to report on and given up?
- How many different spellings or phrasings exist for your most common return, complaint or cancellation reason?
- Are any quantities, amounts or dates stored as text?
- What share of entries in your category fields end up as "other"?
- Could a workflow act on this field today without a person reading it first?

## Bottom line

A free-text field in a structured process feels flexible, but it hands the cost of interpretation to everyone downstream. Giving the fields that matter a defined type, and keeping notes for genuine context, turns records into data the business can count, act on and automate.

## Article summary

If your team records the right events but cannot analyse them without days of manual sorting, the issue is likely field design rather than effort or tools. Structured values where decisions depend on them, with free text kept for notes, improves reporting, makes automation possible and supports accurate records. Our page on [data, reporting and visibility](/topics/data-reporting-and-visibility/) and our [digital operations improvement](/services/digital-operations-improvement/) service describe how we approach this kind of change. If this sounds familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) about the forms your business depends on.
