---
hub: insights
record_id: INS-215
slug: how-to-handle-partial-failure-in-multi-step-automations
title: How to Handle Partial Failure in Multi-Step Automations
description: When step three of a five-step automation fails, the first two have already happened. How to design automations that know where they stopped, finish or undo cleanly, and tell someone.
lead: When step three of a five-step automation fails, the first two have already happened. How to design automations that know where they stopped, finish or undo cleanly, and tell someone.
category: Workflow Automation
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Workflow Automation
sources:
  - Saga Design Pattern - Azure Architecture Center | https://learn.microsoft.com/en-us/azure/architecture/patterns/saga
  - Compensating Transaction Pattern - Azure Architecture Center | https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction
  - Handling errors in Step Functions workflows - AWS Step Functions | https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html
related:
  - How to Avoid Creating a Fragile Automation Stack | /insights/how-to-avoid-creating-a-fragile-automation-stack/
  - What to Automate When Your Team Is Already Overloaded | /insights/what-to-automate-when-your-team-is-already-overloaded/
  - How to Automate Approvals Without Losing Control | /insights/how-to-automate-approvals-without-losing-control/
summary: When step three of a five-step automation fails, the first two have already happened. How to design automations that know where they stopped, finish or undo cleanly, and tell someone.
layout: plain
---
An East London wholesaler automated its order process. When a customer order arrived, the automation reserved stock in the warehouse system, charged the customer's account, created a delivery booking with a courier and emailed a confirmation. One morning the courier's system rejected bookings for two hours because of a change in its address format. Forty orders had stock reserved and customers charged, but no delivery booked. The confirmation emails still went out. Nobody knew until customers started asking where their goods were.

This is partial failure: some steps of a process succeeded and others did not. It is the most common and most damaging way multi-step automations go wrong, because the business is left in a state nobody designed for. A full failure is obvious. A half-finished one looks like success from most angles.

## Why partial failure is different

Inside a single database, a transaction can be made all-or-nothing: either every change is saved or none is. Once a process spans several systems, that guarantee disappears. Microsoft's description of the [Saga pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/saga) explains why: each system commits its own changes, so data cannot simply be rolled back when a later step fails. Instead, the process has to be designed as a sequence of steps, each with a plan for what happens if something after it fails.

Most business automations, whether built in a workflow tool, an integration platform or custom code, are exactly this kind of multi-system sequence. They need the same thinking, even if nobody uses the technical vocabulary.

## Step one: classify every step

Write the automation's steps in order and label each one. The Saga pattern uses three useful categories:

- **Reversible steps** can be undone by another action: a stock reservation can be released, a draft invoice can be cancelled, a calendar hold can be removed.
- **The point of no return** is the step after which undoing is no longer sensible or possible: a payment taken, a parcel collected, a legal notice sent.
- **Retryable steps** come after the point of no return and must eventually succeed: sending the confirmation, updating the CRM, posting to the ledger. They are retried until they work, and must be safe to repeat.

This labelling usually reveals a design problem straight away. In the wholesaler's case, charging the customer was effectively the point of no return, yet it happened before the riskiest step, the courier booking.

## Step two: put risky and irreversible steps in the right order

Microsoft's [Compensating Transaction pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction) recommends identifying which steps are compensable and which are irreversible, and designing the workflow so irreversible steps happen only after all critical validations succeed. In plain terms: do the checks and the things most likely to fail first, and do the things you cannot take back last.

For the wholesaler, the better order was: validate the order, reserve stock, request a courier booking, and only then charge the customer and send the confirmation. If the courier booking failed, the stock reservation could be released and the customer was never charged.

## Step three: retry briefly before giving up

Many failures are temporary: a timeout, a brief outage, a rate limit. The same Microsoft guidance advises treating failures as transient first and retrying, and only stopping and triggering compensation if a step fails repeatedly. Workflow tools usually support this directly. AWS Step Functions, for example, lets each step define [retry rules and catch fallbacks](https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html), with a wait between attempts that grows each time and a maximum number of attempts, after which the workflow moves to a defined fallback step instead of failing outright.

Whatever tool you use, check three settings: how many times a step retries, how long it waits between attempts, and where the work goes when retries run out. Our piece on [designing retries without creating duplicate work](/insights/how-to-design-retries-without-creating-duplicate-work/) explains why repeated steps must be safe to run twice.

## Step four: decide what "undo" means for each step

When a step fails for good, the earlier steps need a response. That response is a business decision, not just a technical one. Microsoft's guidance notes that a compensating action may not restore the exact original state and may need business rules: cancelling a booking may not refund everything, and offering an alternative may be better than cancelling at all. For high-impact or ambiguous cases, it suggests pausing for a human decision rather than undoing automatically.

For each reversible step, write down the undo action and who approves it. For example:

- Stock reserved: release the reservation automatically.
- Courier booking created: cancel it automatically if no collection has happened.
- Customer charged: do not refund automatically; place the order on hold and alert the accounts team to contact the customer.

## Step five: record where each run got to

An automation that cannot say which steps it completed for a particular order cannot recover cleanly. Each run should record its progress: which steps succeeded, with references such as the reservation number or booking number, which step failed, and why. Microsoft's guidance makes the same point about compensations themselves: they can also fail, so progress must be recorded so they can resume from the point of failure.

This record should be visible on the business record, not only in a technical log. A sales order that shows "stock reserved, payment pending, courier booking failed: address format rejected" can be handled by an operations person without calling a developer.

## Step six: route stuck work to a named person

When retries and automatic undo are not enough, the work must land somewhere a person will see it, with enough context to act. A failure queue with an owner, a daily review and clear instructions is far better than an email to an unattended address. Our articles on [why every automation needs a failure path](/insights/why-every-automation-needs-a-failure-path/) and [handling failed integrations without losing work in flight](/insights/how-to-handle-failed-integrations-without-losing-the-work-in-flight/) cover this in detail.

## Step seven: test the failure paths deliberately

Most automations are tested on the happy path only. Before go-live, and after any significant change, force each step to fail in a test environment and check what happens: does it retry, does it undo the right things, does the record show the right status, does the right person get alerted? A failure path that has never been exercised usually does not work when it is needed.

## What the wholesaler changed

The wholesaler reordered its steps so the courier booking came before the charge. It configured three retries with increasing waits for the courier step, and on final failure the automation released the stock and set the order to "awaiting delivery booking" with the courier's error message attached. Confirmation emails were only sent once every earlier step had succeeded. A dispatcher reviewed the stuck queue twice a day. The next courier outage affected thirty orders; all thirty were visible within minutes, none were charged, and all were booked by hand that afternoon.

## Practical next actions

1. Choose your most important multi-step automation and list its steps in order, labelling each as reversible, point of no return or retryable.
2. Move the riskiest and most failure-prone steps earlier, and irreversible steps such as payment or notification as late as possible.
3. Check each step's retry count, wait time and final fallback, and confirm repeated runs cannot create duplicates.
4. Write the undo action and approver for each reversible step, and decide which failures need a human decision.
5. Make each run's progress and failure reason visible on the business record and route stuck work to a named owner.
6. Force each step to fail in a test environment and confirm the automation behaves as designed.
