---
hub: insights
record_id: INS-142
slug: how-to-reduce-operational-work-without-cutting-necessary-controls
title: How to Reduce Operational Work Without Cutting Necessary Controls
description: Cutting admin is easy if you are willing to drop checks. A method for separating the control from the labour around it, so the business does less work and stays protected.
lead: Cutting admin is easy if you are willing to drop checks. A method for separating the control from the labour around it, so the business does less work and stays protected.
category: Process Improvement
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Process Improvement
sources:
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
  - Record keeping - South African Revenue Service | https://www.sars.gov.za/businesses-and-employers/record-keeping/
  - Get started with Power Automate approvals - Power Automate | https://learn.microsoft.com/en-us/power-automate/get-started-approvals
related:
  - How to Scale Work Without Scaling Administrative Overhead at the Same Rate | /insights/how-to-scale-work-without-scaling-administrative-overhead-at-the-same-rate/
  - How to Find Steps That Exist Only Because the System Is Bad | /insights/how-to-find-steps-that-exist-only-because-the-system-is-bad/
  - How to Prioritise Operational Improvements Month by Month | /insights/how-to-prioritise-operational-improvements-month-by-month/
summary: Cutting admin is easy if you are willing to drop checks. A method for separating the control from the labour around it, so the business does less work and stays protected.
layout: plain
---
Every business carries some work that exists only because something once went wrong. A second signature on payments after a fraud attempt. A weekly stock count after a shrinkage scare. A manual check of every new supplier's bank details after a misdirected transfer. These steps are tedious, and when a business looks for ways to lighten the load, they are the first things people want to remove. Sometimes that is correct. Often it removes the only thing standing between the business and a repeat of the original loss.

The better approach is to stop treating a control and the work around it as one thing. A control is the decision or evidence that prevents a specific risk. The work is everything people do to produce that decision or evidence. In most small and mid-sized businesses the work has grown far larger than the control needs, and that is where the savings are.

## Step one: name the risk each control addresses

Start by listing the checks, approvals, counts, reconciliations and sign-offs in a process. For each one, write a single sentence: what would go wrong if this step disappeared tomorrow? If nobody can answer, the step may be a leftover. If the answer is specific, such as paying a fraudulent bank account or releasing stock that was never invoiced, the control is necessary and the question becomes how to deliver it with less effort.

Some controls are required by law rather than by internal choice. In South Africa, for example, section 19 of the Protection of Personal Information Act requires a responsible party to take [appropriate, reasonable technical and organisational measures](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/) to protect personal information, to identify foreseeable risks, to maintain safeguards and to verify regularly that the safeguards work. SARS sets out how long businesses must [keep records](https://www.sars.gov.za/businesses-and-employers/record-keeping/), generally five years from the date a return is submitted, and longer while an audit or dispute is open. You can change how these obligations are met. You cannot decide they no longer apply. This article is not legal or tax advice; check specifics with a qualified adviser.

## Step two: separate the decision from the preparation

Look at what a person actually does in each control step. In a typical payment approval, the approver spends most of the time finding the invoice, checking the order, confirming the supplier and working out whether the amount is in budget. The control itself, the moment of judgement that the payment is legitimate, takes seconds once that information is in front of them.

Preparation is usually where the labour sits, and preparation is usually automatable. A system can gather the order, the delivery note and the invoice into one view, flag mismatches, and show the approver only what needs judgement. The control stays; the hunting disappears. Our article on [automating approvals without losing control](/insights/how-to-automate-approvals-without-losing-control/) covers the design of that one-screen view in more detail.

## Step three: match the effort to the risk

Many controls apply the same effort to every case. Every purchase order needs a manager's approval, whether it is R200 of stationery or R200,000 of equipment. Every new customer gets the same verification, whether they pay upfront or on 60-day terms. This is where a business can cut a large amount of work without weakening protection.

- **Use thresholds.** Low-value, low-risk items pass with an automated check; higher-value items go to a person.
- **Use sampling where full checking adds little.** If an automated match confirms most transactions, a person can review a sample plus every mismatch, instead of every line.
- **Use exception-only review.** Let rules handle what matches the expected pattern and route only the unusual cases to a person.

Tools now make this straightforward. Microsoft's guide to [Power Automate approvals](https://learn.microsoft.com/en-us/power-automate/get-started-approvals), for instance, describes approval types including sequential approval and first-to-respond, and notes that approval responses are kept in an approvals history. That means a threshold rule can send only the high-value cases to a second approver while every decision is still recorded.

## Step four: make evidence a by-product

A lot of control work is producing proof that a control happened: printing, signing, scanning, filing, and later searching. If the approval, check or count happens inside a system that records who did what and when, the evidence produces itself. The person still makes the decision, but nobody spends Friday afternoon assembling the file for the auditor.

This is one of the safest ways to reduce work, because it often makes the control stronger at the same time. A signature on paper can be added after the fact. A timestamped approval in a system is much harder to fake.

## Step five: remove duplicate controls, deliberately

Processes that grew over years often check the same thing twice. The buyer checks the price, the receiving clerk checks the price, and the bookkeeper checks the price. Each check was added for a reason, and nobody removed the earlier one. Where two steps address the same risk, keep the one that is best placed to catch the problem and remove the others, but do it on purpose and write down which control now carries the risk.

Be careful with segregation of duties. In a small business it can look like duplication when two people touch the same transaction, but the point is that no single person can both create and approve a payment. That separation is a control in its own right, and it should survive any streamlining.

## An illustrative example

Consider a hypothetical distributor with 40 staff where every supplier payment runs through a paper pack: purchase order, goods received note, invoice and a cover sheet signed by the financial manager. The manager signs about 300 packs a month and spends roughly two days doing it, mostly locating missing documents.

A redesign keeps the financial manager's approval but changes the work around it. The accounting system matches order, receipt and invoice automatically. Matched payments under an agreed amount to established suppliers are released in a daily batch that the manager reviews as a list. Mismatches, new suppliers, changed bank details and anything above the threshold come to the manager individually with the documents attached. The approval history is kept in the system. The manager now reviews perhaps 40 items in detail instead of 300, and the protection against the original risks is at least as strong.

## Warning signs that you have cut too far

- No one can say which step now protects against a risk that an old step used to cover.
- Exceptions are being approved in bulk because the queue is too long.
- A control depends on a person who is often away, with no delegate.
- Thresholds were set once and never reviewed against actual losses or errors.

If you see these, revisit the risk sentence for each control. Our article on [reducing human error without removing human judgement](/insights/how-to-reduce-human-error-without-removing-human-judgment/) covers how to keep people involved where it matters, and [which process steps to remove before automation](/insights/which-process-steps-should-be-removed-before-automation-six-candidates-and-a-test/) offers a test for steps that really can go.

## Practical next actions

1. List every check, approval and sign-off in one high-volume process and write one sentence per step describing the risk it prevents.
2. Mark which controls are required by law or regulation, and confirm the requirement with your adviser.
3. For each necessary control, time how long the decision takes versus the preparation, and target the preparation first.
4. Introduce thresholds or exception-only review where every case currently gets the same effort, and record the rule.
5. Move approvals and checks into a system that records who decided what and when, so evidence stops being a separate task.
6. Review thresholds and exception volumes after three months and adjust them based on what was actually caught.
