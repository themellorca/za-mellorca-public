---
hub: patterns
record_id: PAT-267
slug: why-spreadsheet-based-approvals-create-invisible-bottlenecks
title: Why Spreadsheet-Based Approvals Create Invisible Bottlenecks
description: Requests are added as rows and approved by typing initials in a column. Nobody is notified, nobody can see how long anything has waited, and WhatsApp messages decide which requests move first.
lead: Requests are added as rows and approved by typing initials in a column. Nobody is notified, nobody can see how long anything has waited, and WhatsApp messages decide which requests move first.
category: Spreadsheet Dependency & Shadow Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Spreadsheet Dependency & Shadow Operations
pattern_family: Spreadsheet Dependency & Shadow Operations
observable_condition: Requests are added as rows in a shared spreadsheet and approved by typing initials into a column, with no notification and no record of how long requests wait.
primary_identification: Spreadsheet-recorded approvals: the sheet holds the decision but provides no notification, queue, timestamps or approver control, so delay cannot be seen or managed.
commercial_value_dimensions: Speed, cost control, manager capacity, accountability and accuracy
sources:
  - Get started with Power Automate approvals - Power Automate | https://learn.microsoft.com/en-us/power-automate/get-started-approvals
  - Require approval of items in a list or library - Microsoft Support | https://support.microsoft.com/en-us/office/require-approval-of-items-in-a-list-or-library-cd0761c4-8c3f-4ea2-9435-13c28aa23d08
related:
  - The Signs That a Spreadsheet Should Become a Proper Workflow | /patterns/signs-a-spreadsheet-should-become-a-proper-workflow/
  - When Shared Spreadsheets Become Informal Databases | /patterns/when-shared-spreadsheets-become-informal-databases/
  - When the Real Problem Is the Process Behind the Spreadsheet | /patterns/when-the-real-problem-is-the-process-behind-the-spreadsheet/
summary: Requests are added as rows and approved by typing initials in a column. Nobody is notified, nobody can see how long anything has waited, and WhatsApp messages decide which requests move first.
layout: plain
---
## Observable condition

An electrical subcontractor in Johannesburg with about seventy staff runs purchase requests through a shared spreadsheet. Site foremen add a row for cable, conduit or hire equipment. The contracts manager is meant to type "approved" and her initials in column K. The buyer filters for approved rows twice a day and places the orders.

Nothing tells the contracts manager that a new row has appeared. She checks the sheet when she remembers, usually in the evening. Foremen who need materials tomorrow send her a WhatsApp as well, and she approves those first. Requests added without a message can sit for days. When a site stalls for lack of materials, the first question is whether the request was ever submitted, and the second is whether anyone saw it.

## Realisation

The realisation is that a spreadsheet can record an approval but cannot run one. It has no way to tell the approver that something is waiting, no way to show how long it has waited, and no way to stop someone typing "approved" in a cell they should not touch. The approval happens, but the process around it, which is the part that decides how fast work moves, is left to memory and side messages.

Because nothing measures the wait, the bottleneck is invisible. Everyone experiences it, but nobody can see where it sits.

**Realisation prompt:** pick ten recent rows in your approval spreadsheet. For each, find out when it was added and when it was approved. If you cannot tell, that is the finding.

## Identification

This is a pattern of spreadsheet-recorded approvals. The visible symptom is requests that wait an unknown time and side messages used to jump the queue. The common assumption is that the approver is too busy or too slow. The structural cause is that the spreadsheet holds the decision but has no notification, no queue, no timestamps and no control over who approves, so delay cannot be seen, measured or managed.

It is related to [why one approval holds up an entire process](/patterns/why-does-one-approval-hold-up-an-entire-process/), which examines how approval steps are designed. This pattern concerns the tool the approval runs in: even a well-designed approval stalls when it lives in a shared sheet.

## Diagnosis

- **No notification.** The approver has to remember to look. New rows arrive silently.
- **No age.** The sheet shows what is pending but not since when, so the oldest request does not stand out.
- **Anyone can approve.** Every editor can type in the approval column. There is no record of who actually made the change unless someone digs through version history.
- **Side channels take priority.** Requests backed by a phone call or message jump ahead, so the sheet's order means little and quiet requesters wait longest.
- **No trail of the decision.** Rejections, questions and conditions are discussed elsewhere, so the sheet shows an outcome without the reasoning.

## Commercial impact

The commercial value at stake is speed, cost control, accuracy and the capacity of managers.

Speed suffers directly. A site waiting for materials or equipment loses productive time while a request sits unseen.

Cost control weakens. When approvals can be typed by anyone, the business cannot be sure that orders were authorised by the right person, which undermines the reason for having an approval step at all.

Manager capacity is consumed by chasing. The approver spends time scanning a sheet and answering messages instead of making decisions, and the buyer spends time confirming which approvals are real.

Accuracy and accountability fall when the decision and its reasons live in different places. Disputes about who authorised an order become hard to settle.

## Common misidentification

The first misreading is that the approver needs to be more disciplined. Discipline helps for a week. The tool still gives her no prompt and no view of what is overdue.

The second is to add more approvers to share the load. That adds more people checking the same sheet and more uncertainty about who has looked.

The third is to remove the approval. Sometimes that is right for small amounts, but it should be a deliberate decision about risk, not a reaction to a slow tool.

## Possibility

The possibility is an approval that arrives where the approver already works, waits in a visible queue with its age showing, and records who decided, when and why. Low-value requests can follow a lighter path, and overdue items can be escalated automatically.

This does not need a large system. Microsoft's documentation on [getting started with Power Automate approvals](https://learn.microsoft.com/en-us/power-automate/get-started-approvals) describes approval requests that notify approvers, who can respond from an Outlook email, a Teams card or the action center, with types such as everyone must approve, first to respond and sequential approval. A simpler option is [content approval on a SharePoint list](https://support.microsoft.com/en-us/office/require-approval-of-items-in-a-list-or-library-cd0761c4-8c3f-4ea2-9435-13c28aa23d08), where submitted items stay pending until someone with the right permissions approves them. Many accounting and ERP systems include approval workflows of their own.

## Intervention

Start by measuring. Add a "date requested" and "date approved" column to the existing sheet for a month, or reconstruct them from version history for recent requests. The results show where waits are longest and whether value or requester makes a difference.

Agree approval rules: who approves what, up to what amount, and what happens when the approver is away. Write them down.

Move requests into a form that creates a record and sends the approval to the right person automatically. Keep the outcome, approver, time and comments on the record. Give requesters a view of their own requests so they stop sending messages to ask.

Review the waiting times monthly and adjust thresholds or delegates where requests still stall.

## Practical next actions

1. Record when each request is submitted and approved for the next month.
2. Write down who may approve which kinds and values of request, including cover during absence.
3. Replace the spreadsheet row with a request form that notifies the approver.
4. Restrict who can mark a request approved and record who did it.
5. Give requesters a view showing the status of their own requests.
6. Review average and longest waits each month and adjust the rules.

## Common questions

### Can we keep using Excel for approvals if the team is small?

For a handful of requests a week it may be workable, provided you record request and approval dates and limit who can edit the approval column. Once requests regularly wait or arrive through side messages, the tool is costing more than it saves.

### Will an automated approval simply move the bottleneck to email?

Not if it is set up with a visible queue, reminders and a delegate for absences. The difference is that waiting time becomes visible and can be managed.

### Do small purchases really need approval?

That is a risk decision for the business. Many companies set a threshold below which requests are approved automatically or reviewed after the fact, which frees the approver to focus on larger items.

## Diagnostic questions

- How does an approver learn that a new request is waiting?
- Can you see how long each pending request has been waiting?
- Who can mark a request approved, and how would you know if the wrong person did?
- How many requests are chased by phone or message each week?
- Where are the reasons for a rejection recorded?

## Bottom line

A spreadsheet can hold an approval decision but cannot move one along. Without notifications, timestamps and control over who approves, delay builds where nobody can see it. Moving approvals into a tool that routes, records and measures them makes the bottleneck visible, and a visible bottleneck can be fixed.

## Article summary

If your approvals live in a spreadsheet column, requests are probably waiting longer than anyone realises, and side messages are deciding priority. A routed, recorded approval speeds up work and strengthens cost control. Our pages on [finance and revenue operations](/topics/finance-and-revenue-operations/) and our [business automation](/services/business-automation/) service explain how we approach this. If it sounds familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) about where your approvals wait.
