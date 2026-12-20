---
hub: insights
record_id: INS-216
slug: how-to-escalate-automation-exceptions-to-humans
title: How to Escalate Automation Exceptions to Humans
description: When an automation meets a case it cannot handle, the hand-off to a person decides whether the work is rescued or lost. How to design escalations with clear triggers, context, owners, time limits and a way back.
lead: When an automation meets a case it cannot handle, the hand-off to a person decides whether the work is rescued or lost. How to design escalations with clear triggers, context, owners, time limits and a way back.
category: Automation
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Automation
sources:
  - Get started with Power Automate approvals - Power Automate | https://learn.microsoft.com/en-us/power-automate/get-started-approvals
  - Google SRE - On Call Engineer Best Practices for IT Services | https://sre.google/sre-book/being-on-call/
related:
  - How to choose the first workflow to automate | /insights/how-to-choose-the-first-workflow-to-automate/
  - When to Retire an Automation | /insights/when-to-retire-an-automation/
  - How to Measure Whether an Automation Is Still Valuable | /insights/how-to-measure-whether-an-automation-is-still-valuable/
summary: When an automation meets a case it cannot handle, the hand-off to a person decides whether the work is rescued or lost. How to design escalations with clear triggers, context, owners, time limits and a way back.
layout: plain
---
Every automation eventually meets a case it should not decide on its own: an order that exceeds a customer's credit limit, a supplier invoice that does not match the purchase order, a claim with a missing document, a customer message that sounds like a complaint. What happens next determines whether the automation is an asset or a liability. If the case disappears into a log, or lands in a shared inbox with a vague subject line, the customer waits and the team finds out later.

Escalating to a person is not a failure of automation. It is part of its design. This article covers how to make those hand-offs reliable.

## Distinguish exceptions from errors

Two different things need a human. An error is when the automation could not do what it was built to do: a connection failed, a system was unavailable, data was malformed. An exception is when the automation worked correctly but reached a case that, by design, needs human judgement: a value outside a threshold, a combination of conditions the rules do not cover, a decision with consequences that the business wants a person to own.

Errors usually go to whoever maintains the automation. Exceptions usually go to someone in the business process: a credit controller, a dispatcher, a customer service lead. Mixing them sends technical failures to operational staff, who cannot fix them, and business decisions to technical staff, who should not make them. Our article on [how exceptions should be designed into a workflow](/insights/how-exceptions-should-be-designed-into-a-workflow/) covers how to identify them during design.

## Define the triggers explicitly

An escalation should happen because a written rule says so, not because a step happened to fail. For each automation, list the conditions that require a person, for example:

- amount above a threshold, or outside a normal range for that customer;
- required information missing after a set number of attempts to collect it;
- records that do not match across systems, such as an invoice and a purchase order;
- customer-facing actions with legal, financial or reputational consequences;
- anything the automation's rules do not recognise.

Consider a hypothetical wholesaler whose order automation checks stock, credit and delivery region. Its written triggers might be: credit limit exceeded, delivery address outside the served regions, or a quantity more than three times the customer's usual order. Each trigger has a different owner and a different decision to make.

Writing these down has a side benefit: it forces the business to document the exceptions, not just the normal path. Our guide to [documenting exceptions, not just the happy path](/insights/how-to-document-exceptions-not-just-the-happy-path/) explains why that matters.

## Send the case, not just an alert

A message saying "Automation X needs attention" pushes the investigation onto the person receiving it. A good escalation carries the case: who the customer or supplier is, what the automation was trying to do, which rule triggered the escalation, the relevant values, links to the records in each system, and the decision being asked for. The person should be able to act without opening the automation platform.

Automation platforms provide building blocks for this. Microsoft's guide to [getting started with Power Automate approvals](https://learn.microsoft.com/en-us/power-automate/get-started-approvals) describes how a flow can send a request to approvers and wait for the response before it continues, with types including approve or reject by everyone, first to respond, custom responses and sequential approval, and with approvers able to respond from Outlook, a Microsoft Teams card or the Power Automate action centre. Similar features exist on other platforms. The key design point is that the human decision flows back into the automation, rather than the person having to complete the rest of the process by hand.

## Route to an owner, not a crowd

Each type of escalation needs a named role responsible for it, a backup for when that person is away, and a defined route when neither responds. Shared mailboxes and group chats are fine as a channel, but someone must be accountable for each case. Google's Site Reliability Engineering book, discussing [being on call](https://sre.google/sre-book/being-on-call/), emphasises clear escalation paths and warns that frequent low-priority alerts disrupt productivity and cause fatigue, which can lead to serious alerts getting less attention. The same applies to business escalations: if people receive too many, they stop reading them. Tune the triggers until most escalations genuinely need a decision.

Our article on [designing better escalation paths for business systems](/insights/how-to-design-better-escalation-paths-for-business-systems/) covers routing in more depth.

## Set time limits and a default

An escalation that nobody answers is a stalled process. Decide how long each type of case may wait, what happens when that time passes (a reminder, a move to the backup, a move to a manager), and what the safe default is if no decision is ever made. For a credit check, the safe default might be to hold the order and tell the customer it is under review. For a supplier payment, it might be not to pay. The default should protect the business and the customer, not simply let the automation continue.

## Close the loop

When a person resolves an exception, record the decision and the reason alongside the original record. This serves three purposes: an audit trail of who decided what, a way for the automation to resume or the case to close cleanly, and evidence for improving the rules. If the same type of exception is resolved the same way many times, it may be safe to automate that decision. If certain exceptions keep arising from the same source, the problem may be upstream data rather than the automation.

Review escalation volumes monthly: how many, of which types, how long they waited, and how they were resolved. That review keeps the hand-off from becoming a hidden backlog.

## Practical next actions

1. For one important automation, separate the conditions that are technical errors from those that are business exceptions.
2. Write the escalation triggers as explicit rules and assign a named owner and backup to each type.
3. Redesign escalation messages so that they carry the full case, links to records and the decision required.
4. Set a response time, an escalation step and a safe default for each type of exception.
5. Record every decision with its reason and review escalation volumes and waiting times monthly.
