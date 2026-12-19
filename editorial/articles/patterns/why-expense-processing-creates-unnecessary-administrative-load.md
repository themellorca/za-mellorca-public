---
hub: patterns
record_id: PAT-164
slug: why-expense-processing-creates-unnecessary-administrative-load
title: Why Expense Processing Creates So Much Unnecessary Admin
description: Staff photograph slips, managers sign forms they barely read and finance retypes everything at month end. Why expense claims cost so much effort for small amounts, and how to redesign them.
lead: Staff photograph slips, managers sign forms they barely read and finance retypes everything at month end. Why expense claims cost so much effort for small amounts, and how to redesign them.
category: Finance, Billing & Cash Flow
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Finance, Billing & Cash Flow
pattern_family: Finance, Billing & Cash Flow
observable_condition: Employees collect paper slips, fill in claim forms or spreadsheets, wait for a manager's signature and then for finance to check, capture and reimburse each claim by hand, often weeks after the spend.
primary_identification: Handling-heavy claim design: receipt capture, policy checks, approval, VAT treatment and ledger capture are separate manual steps performed by different people, so a small expense passes through many hands.
commercial_value_dimensions: Finance capacity, staff time, VAT recovery, spend control, record-keeping compliance and employee experience
sources:
  - Record keeping - South African Revenue Service | https://www.sars.gov.za/businesses-and-employers/record-keeping/
  - Expense Management Overview in Business Central - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/expense-management/expense-management-overview
related:
  - When finance teams become data clean-up teams | /patterns/when-finance-teams-become-data-clean-up-teams/
  - Why does sending an invoice require so much work? | /patterns/why-sending-an-invoice-requires-so-much-work/
  - Why supplier invoices still need so many hands before they are paid | /patterns/why-supplier-invoices-still-need-so-many-hands-before-they-are-paid/
summary: Staff photograph slips, managers sign forms they barely read and finance retypes everything at month end. Why expense claims cost so much effort for small amounts, and how to redesign them.
layout: plain
---
## Observable condition

At a Cape Town engineering consultancy, engineers travel to sites across the Western Cape. Each month they collect fuel slips, toll receipts, parking tickets and the occasional client lunch bill. At month end they paste the slips onto A4 sheets, fill in a claim spreadsheet, and leave both on their manager's desk.

The manager signs the claims in a batch, usually without checking much, because the amounts are small and the pile is large. The bookkeeper then checks each line against the slips, queries faded receipts, works out which amounts include VAT, captures the totals into the accounting system and adds the reimbursements to the next payment run. Claims that arrive after the cut-off wait another month.

The engineers complain that they are funding the company. The bookkeeper complains that expense claims consume the first week of every month. The owner wonders why the rand value is so small and the effort so large.

## Realisation

The realisation is that the workload is created by the claim process, not by the expenses. A R180 parking receipt and a R4,000 hotel bill pass through the same steps: collection, transcription, signature, checking, VAT decision, capture, filing and payment. Each step is done by hand, often by a different person, and often long after the spend when the details are hardest to recall.

Because every claim is small, nobody treats the process as important. Because there are many claims, the total effort is large.

**Realisation prompt:** count how many times a single fuel slip is handled in your business between the pump and the ledger. Who touches it, and what does each person add?

## Identification

This is a pattern of handling-heavy claim design. The visible symptom is a month-end expense crunch and frustrated staff waiting for reimbursement. The common assumption is that expense admin is a small, unavoidable nuisance. The structural cause is that capture, policy checking, approval, tax treatment and posting are all separate manual activities, with paper as the carrier between them.

The Moment [when claiming a small expense costs more than the expense](/moments/when-claiming-a-small-expense-costs-more-than-the-expense/) describes how this feels for the person claiming. This pattern looks at why the process produces that experience across the business.

## Diagnosis

- **Capture happens late.** Receipts are collected for weeks and processed in a batch, so faded slips, missing details and forgotten purposes are common.
- **Data is transcribed twice.** The employee copies receipt details into a form, and finance copies the form into the ledger.
- **Policy lives in a document.** Limits, allowed categories and required justifications are written in a policy that is checked by eye, if at all. The Discovery note on [claims checked by hand against a written policy](/discovery/expense-claims-are-checked-by-hand-against-a-written-policy/) explores this step.
- **Approval is a signature, not a review.** Managers approve batches without the context to judge them, so approval adds delay without adding control.
- **VAT is worked out manually.** Finance decides line by line whether a valid tax invoice exists and how much input VAT can be claimed, which is slow and easy to get wrong.
- **Record keeping is physical.** Original slips are stored in files, which makes later retrieval slow and leaves the business exposed if they are lost.
- **Some spend should not be a claim at all.** Recurring costs such as software subscriptions arrive as claims because there is no other route, as the Discovery note on [subscriptions that slip through as expense claims](/discovery/software-subscriptions-slip-through-as-expense-claims/) describes.

## Commercial impact

The commercial value at stake is finance capacity, staff time, VAT recovery, spend control and compliance.

Finance capacity is the most visible cost. Days at month end that go on checking slips and capturing claims are days not spent on debtors, cash forecasting or management reporting. The Impact note on [chasing employees for receipts and expense information](/impact/chasing-employees-for-receipts-expense-information-payroll-cost/) sets out how that labour accumulates.

Staff time is the hidden cost. Every employee who claims spends time collecting, pasting and filling in, and waits weeks to be repaid. For junior staff, carrying business costs on a personal card or in cash is a real burden and a source of resentment.

VAT that could legitimately be claimed is often missed when receipts are illegible, incomplete or processed in a rush, and VAT claimed without proper support is a risk on review.

Control is weaker than it looks. Batch signatures create the appearance of approval without much scrutiny, and out-of-policy spend can pass unnoticed.

Records matter beyond the month. [SARS guidance on record keeping](https://www.sars.gov.za/businesses-and-employers/record-keeping/) explains that records generally must be kept for five years from the date a return is submitted, in their original form or in an electronic form prescribed by the Commissioner, and kept safe and available for inspection. A shoebox of thermal slips that fade within months is not a comfortable position.

## Common misidentification

The usual response is a stricter policy and a stern email about deadlines. That increases the checking burden and the friction without changing the process.

Another response is to scrap claims by giving out company cards. Cards remove reimbursement but not the need for receipts, coding, VAT treatment and review, and without a capture process they can make reconciliation harder.

A third is to assume the volume is too small to justify any change. The amounts may be small, but the handling is not.

## Possibility

The possibility is an expense process where receipts are captured at the point of spend with a phone, the details are extracted rather than typed, policy limits are checked as the claim is entered, approvers see only exceptions and the context they need, VAT is suggested for review rather than calculated from scratch, and approved claims post to the ledger and payment run without being captured again.

Accounting platforms now support this directly. [Microsoft's expense management overview for Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/expense-management/expense-management-overview), for example, describes expense categories and rules such as amount limits and required justification that are checked during entry and submission, approval workflows, VAT breakdowns that an accountant reviews before posting, and posting approved reports to the general ledger. Comparable features exist in other accounting and expense tools used by South African businesses. Before adopting any of them, check how they store receipt images against your record-keeping obligations.

## Intervention

Start by measuring the process rather than choosing a tool. Take one month's claims and count the claims, the lines, the people involved and the time spent by each role. Identify which steps add control and which only move paper.

Then redesign around four principles: capture at the point of spend, check policy automatically, approve by exception and post without retyping. Move recurring costs out of claims and into normal supplier payments.

## Practical next actions

1. **Measure one month of claims.** Count claims and lines, and estimate the minutes spent by claimants, approvers and finance on each.
2. **Turn the policy into rules.** Express limits, allowed categories and required information as rules a system can check, rather than paragraphs a person must remember.
3. **Introduce photo capture at the point of spend.** Ask staff to photograph each receipt the same day and record its purpose while it is fresh, using your accounting platform's app or an expense tool.
4. **Change approval to exception review.** Let in-policy, low-value claims pass with light review and route out-of-policy or unusual claims to the manager with the context attached.
5. **Remove recurring costs from claims.** Move software subscriptions and other regular spend onto supplier accounts or company cards with proper coding.
6. **Confirm your record-keeping approach.** Check with your accountant that the way receipts are stored meets SARS requirements before you stop keeping the paper.

## Diagnostic questions

- How many days after the spend does a typical receipt reach finance?
- How many times is the same receipt detail typed into a form or system?
- What does a manager actually check before approving a claim?
- How confident are you that input VAT on expenses is claimed correctly and fully supported?
- Could you retrieve a specific expense receipt from three years ago within a few minutes?

## Article summary

Expense claims create unnecessary administrative load because every small expense passes through the same chain of manual capture, signature, checking, VAT treatment and posting. The effort is spread across staff, managers and finance, so nobody sees its full size. Capturing receipts at the point of spend, checking policy automatically, approving by exception and posting without retyping usually frees finance time, improves VAT recovery and strengthens records. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine how your expense process runs and how Mellorca may be able to help.
