---
hub: insights
record_id: INS-322
slug: how-to-build-controls-into-a-service-workflow
title: How to Build Controls Into a Service Workflow
description: Controls work best when the system enforces them at the moments where a service can go wrong. A step-by-step method for placing checks, approvals and evidence inside the workflow itself.
lead: Controls work best when the system enforces them at the moments where a service can go wrong. A step-by-step method for placing checks, approvals and evidence inside the workflow itself.
category: Process Design
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Process Design
sources:
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
  - Record keeping - South African Revenue Service | https://www.sars.gov.za/businesses-and-employers/record-keeping/
  - DORA - Capabilities: Streamlining change approval | https://dora.dev/capabilities/streamlining-change-approval/
related:
  - Why Processes Break Between Departments | /insights/why-processes-break-between-departments-and-how-to-close-the-gaps/
  - Why Manual Work Often Hides Poor Ownership | /insights/why-manual-work-often-hides-poor-ownership/
  - How to Design Ownership Into a Process | /insights/how-to-design-ownership-into-a-process/
summary: Controls work best when the system enforces them at the moments where a service can go wrong. A step-by-step method for placing checks, approvals and evidence inside the workflow itself.
layout: plain
---
To build controls into a service workflow, find the few moments where the service can go wrong in a way that costs money, breaks the law or harms a customer, and make the system itself check, block or record what happens at each of those moments. A control that lives inside the workflow runs every time, at the point of risk, and leaves its own evidence. A control that lives in a monthly review, a reminder email or one manager's habit runs only when someone remembers.

Most service businesses already have controls. The problem is where they sit. A field maintenance company checks that jobs were invoiced at month-end. An accounting practice reviews client files once a quarter. An IT support provider audits user access when a client asks. Each check finds problems weeks after they happened, when they are expensive to fix and the people involved have moved on. The method below moves those checks into the flow of work.

## Step one: walk the service and mark the risk points

Take one service from first request to final payment and list every step. For a hypothetical Pretoria facilities company that might be: request received, job logged, quote prepared, quote approved by the client, technician scheduled, work done, job signed off, invoice issued, payment received, job closed. Then ask of each step: what could go wrong here that we would care about?

Typical risk points in service work are:

- **Commitment:** quoting a price or promising a date the business cannot meet, or agreeing to work outside the contract.
- **Personal information:** collecting, sharing or keeping customer details in places they should not be.
- **Completion:** marking work done without evidence that it was done.
- **Billing:** work delivered but never invoiced, or invoiced at the wrong rate.
- **Changes:** altering a price list, a contract term or system settings without anyone else seeing it.

You will usually find five to eight real risk points in a service. That is the list you design for. Everything else can stay light.

## Step two: decide whether each point needs prevention or detection

A preventive control stops the problem happening: the system will not issue a quote below the minimum margin without a second approval. A detective control finds the problem soon after: a daily list of jobs completed yesterday with no invoice. Prevention costs more effort at the moment of work, so reserve it for risks that are costly or hard to reverse. Detection suits risks that are cheap to correct if caught within a day or two.

Be wary of making everything preventive. DORA's research on [streamlining change approval](https://dora.dev/capabilities/streamlining-change-approval/) found no evidence that heavier, external approval processes were linked to fewer failed changes, and notes that they slow work down. It recommends extra scrutiny for higher-risk changes, peer review where a second pair of eyes is needed, and controls built into the tools rather than added as manual sign-off. The same logic applies to service work: approve the risky exceptions, let routine work flow, and catch the rest quickly.

## Step three: make the system do the checking

Once you know the control you want, put it in the software the work already passes through. Useful patterns include:

- **Required fields at the right stage.** A job cannot move to "done" without a completion photo or signed job card attached.
- **Thresholds that route to approval.** Discounts above a set percentage, or quotes above a set value, go to a named approver automatically.
- **Separation of duties enforced by permissions.** The person who captures a supplier's bank details cannot also approve payments to that supplier.
- **Status rules.** A closed job cannot be edited without reopening it, and reopening is logged.
- **Exception lists.** A daily or weekly report of items that broke a rule: completed but not invoiced, quoted but not followed up, overdue against the promised date.

Controls of this kind are more reliable than a checklist pinned to a wall, because nobody has to remember them. Our guide on [automating approvals without losing control](/insights/how-to-automate-approvals-without-losing-control/) covers the approval patterns in more detail.

## Step four: treat personal information as a control point, not a policy

Service businesses handle a lot of personal information: client contact details, site access codes, ID numbers on contracts, staff details on job cards. Section 19 of the Protection of Personal Information Act (POPIA) requires a responsible party to [identify reasonably foreseeable risks](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/) to personal information, put safeguards in place, regularly verify that the safeguards work and keep them updated. A privacy policy on its own does not meet that test.

In workflow terms, that means asking at each step where personal information enters, where it is stored and who can see it. Practical controls include restricting which roles can view sensitive fields, keeping customer details in the job system instead of forwarding them by personal email or messaging apps, and removing access the day a technician or contractor leaves. The "regularly verify" part is a detective control: a scheduled review of who has access to what, with the result recorded.

## Step five: make evidence a by-product

A control you cannot prove is hard to rely on in a dispute, an audit or a client review. The best evidence is created automatically as work happens: the approval recorded against the quote, the time-stamped sign-off on the job, the log of who changed a rate. That is far better than reconstructing proof from inboxes later.

Records also have a legal life. SARS [record-keeping guidance](https://www.sars.gov.za/businesses-and-employers/record-keeping/) says records must generally be kept for five years from the date a return is submitted, in their original form, in an orderly way and in a safe place, and that electronic records must follow the form the Commissioner prescribes. If your invoices, job records and supporting documents are spread across email threads and personal drives, the workflow should bring them into one system with sensible retention, not leave it to year-end clean-ups.

## Step six: give every control an owner and a test

Controls decay. Someone adds a workaround, a threshold goes stale after a price increase, or a report stops running and nobody notices. Assign each control an owner who checks, perhaps quarterly, that it still works: pick a few recent transactions and confirm the control fired as designed. Where a control produces an exception list, someone must be named to clear it, with a timeframe. An exception list nobody reads is not a control. Our article on [designing exceptions into a workflow](/insights/how-exceptions-should-be-designed-into-a-workflow/) explains how to route those items so they get resolved.

## What to avoid

- **Controls with no named risk.** If nobody can say what a check prevents, it may be safe to remove. Our piece on [reducing operational work without cutting necessary controls](/insights/how-to-reduce-operational-work-without-cutting-necessary-controls/) covers how to decide.
- **Duplicate sign-offs.** Two people approving the same thing often means neither looks closely.
- **Controls only one person understands.** Document why each control exists, not just what it does.

For broader reading on access, privacy and record-keeping, see our [security, access and compliance topic](/topics/security-access-and-compliance/). If you want help redesigning a specific service workflow, our [digital operations improvement service](/services/digital-operations-improvement/) starts from the work as it happens today.

## Practical next actions

1. Pick your highest-volume service and list every step from request to payment.
2. Mark the five to eight points where an error would cost money, breach POPIA or harm a customer.
3. For each point, decide whether it needs prevention, detection or both, and keep prevention for costly or irreversible risks.
4. Configure the control in the system the work already uses: required fields, approval thresholds, permissions or a daily exception list.
5. Name an owner for each control and test it quarterly against a sample of real transactions.
6. Confirm that records created by the workflow are kept in one place and retained for the periods SARS requires.

## Common questions

### How many controls does a small service business need?

Usually far fewer than it thinks. Focus on the handful of points in each service where an error is costly, illegal or hard to reverse, and keep everything else light. A few well-placed controls that the system enforces will do more than many manual checks.

### Should every important step require a manager's approval?

No. Research on change approval found that heavier external sign-off did not reduce failures and slowed work down. Reserve approval for risky exceptions, such as large discounts or out-of-contract work, and use detective controls like exception lists for the rest.

### Does POPIA require specific software controls?

Section 19 does not name particular tools. It requires you to identify foreseeable risks to personal information, put appropriate safeguards in place, verify regularly that they work and update them as risks change, with regard to generally accepted security practice.
