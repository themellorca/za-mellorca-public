---
hub: insights
record_id: INS-373
slug: how-to-avoid-recreating-the-old-process-in-the-new-tool
title: How to Avoid Recreating the Old Process in the New Tool
description: New systems often copy old habits. Label each legacy step by purpose, start from the platform standard and make every exception earn its place.
lead: New systems often copy old habits. Label each legacy step by purpose, start from the platform standard and make every exception earn its place.
category: Process Design
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Process Design
sources:
  - Optimize your implementation with a fit-to-standard and fit-gap analysis - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/process-focused-solution-fit-to-standard-fit-gap-analysis
  - Implement a solution based on business processes - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/process-focused-solution
  - Principles behind the Agile Manifesto | https://agilemanifesto.org/principles.html
related:
  - How to Design Ownership Into a Process | /insights/how-to-design-ownership-into-a-process/
  - How to Handle Work That Does Not Fit the Standard Process | /insights/how-to-handle-work-that-does-not-fit-the-standard-process-without-breaking-it/
  - How to Handle Onboarding Exceptions | /insights/how-to-handle-onboarding-exceptions/
summary: New systems often copy old habits. Label each legacy step by purpose, start from the platform standard and make every exception earn its place.
layout: plain
---
To avoid recreating the old process in a new tool, question every step of the current process before you configure anything: ask what each step is for, whether it exists only because of a limit in the old system, and whether the new tool's standard way of working already achieves the same purpose. Start from the new platform's standard process, adapt it only where there is a real business reason, and make each exception justify itself in writing.

Recreating the old process is the default outcome, not a rare mistake. Requirements are gathered by asking people what they do today, so the specification describes today. Users understandably want the new screens to feel familiar. Implementers are paid to deliver what the specification says. The result is an expensive new platform doing exactly what the old one did, sometimes with the same spreadsheets bolted on.

## Why it happens, and why it matters

Microsoft's Dynamics 365 guidance on [fit-to-standard and fit-gap analysis](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/process-focused-solution-fit-to-standard-fit-gap-analysis) names the temptation directly: implementation teams are tempted to recreate the processes used in legacy systems, which leads to costly and unnecessary customisations needing more design, coding, testing, training and documentation. Among the pitfalls it lists are lost opportunities for improvement, reduced usability from forcing the system to fit processes designed for different software, and capacity spent on customisations that add little business value.

The same guidance's page on [implementing a solution based on business processes](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/process-focused-solution) adds an important counterweight: the system should serve the business, not define it. Technology is an enabler, and your stakeholders define your business model. The aim is not to adopt whatever the software does. It is to stop carrying over steps that exist for no reason other than history.

## Four kinds of legacy step

When you map the current process, label each step. Most fall into one of four kinds.

### Steps that serve a real business purpose

Credit checks before releasing a large order, a second signature on supplier bank detail changes, or recording a customer's consent for marketing. The purpose stays. The way it is done may change: a credit check can become an automatic rule rather than a phone call to finance.

### Steps that compensate for the old system

Re-keying orders from email into the stock system, printing a report to check it against another report, or a weekly export to reconcile two databases that did not talk to each other. These steps exist because the old system could not do something. If the new tool can, the step should disappear, not be rebuilt.

### Steps that compensate for a past incident

"Since the time a quote went out at the wrong price in 2019, the sales manager checks every quote." Controls born from one incident often outlive the problem. Ask whether the risk still exists, how often the check catches anything, and whether a validation rule in the new tool would do the job more reliably.

### Steps nobody can explain

Every process has some. A form filled in for a manager who left years ago, a code typed into a field nobody reads, a copy saved to a folder nobody opens. If no one can name the purpose and the person who uses the output, remove the step and see whether anyone notices.

The principles behind the [Agile Manifesto](https://agilemanifesto.org/principles.html) describe simplicity as the art of maximising the amount of work not done. A legacy process review is one of the best chances a business gets to apply that idea to its own operations.

## Start from the new tool's standard, then add

The order of the conversation matters. If workshops begin with "here is how we do it today", the new system will be configured to match. If they begin with "here is how the platform handles order-to-cash as standard; where would that not work for us?", the conversation focuses on genuine differences.

Microsoft describes this as fit-to-standard first, with a culture of "adopt wherever possible, adapt only where justified", followed by fit-gap analysis for the remaining differences. Before customising, its guidance asks you to weigh the cost and time of building and maintaining the change, its effect on usability and performance, the chance that a future product release will make it redundant, and its impact on connected processes. Those four questions work for any platform, from a full ERP to a small business CRM.

A practical rule for smaller businesses: every customisation or bespoke workaround must have a one-line written reason that names the business purpose, not the old habit. "Because we have always captured it that way" is not a reason. "Because our largest customer requires its purchase order number on every invoice" is.

## Watch for the old process creeping back after go-live

Even a well-designed implementation can slide back. Within weeks, staff under pressure rebuild the familiar: a spreadsheet tracker beside the CRM, a printed daily list, an email to confirm what the system already shows. These are signs that the new process is not yet trusted or does not cover a real case. Treat each one as a question to answer rather than a habit to forbid. Our article on [why the official process is often not the real process](/insights/why-the-official-process-is-often-not-the-real-process/) covers how to find them.

## A worked example

A Pretoria building supplies business was moving from an ageing accounting package to a cloud ERP. Its current order process had eleven steps, including a printed picking slip signed by the branch manager, a manual entry into a stock spreadsheet, and a daily email of all orders to the owner. Labelling the steps showed that the stock spreadsheet existed because the old package could not show stock by yard location, which the new ERP could. The signed slip dated from a theft incident in 2018, and the owner agreed a system approval for orders above a set value would control the same risk. The daily email had no reader: the owner admitted to filtering it into a folder years earlier. The configured process had six steps, and the only customisation was a customer purchase order field required by two large accounts.

## Practical next actions

1. Map the current process for each area in scope and label every step as business purpose, old-system workaround, past-incident control or unexplained.
2. Run configuration workshops starting from the new platform's standard process and ask only where it would not work for the business.
3. Require a one-line written business reason for every customisation or added step, and reject those that describe a habit rather than a purpose.
4. For each control kept from a past incident, check whether the risk still exists and whether a system rule could replace the manual check.
5. In the first months after go-live, log every side spreadsheet or manual list that appears and decide whether it reveals a gap to fix or a habit to retire.

Our guide on [what to decide before configuring a new platform](/insights/what-to-decide-before-configuring-a-new-platform/) covers the decisions that should come before this work, and the [systems strategy and growth](/topics/systems-strategy-and-growth/) topic page collects related articles. If you want an outside view during design, our [systems implementation and integration](/services/systems-implementation-integration/) service includes process review alongside configuration.

## Common questions

### Does this mean we should always accept the software's standard process?

No. Start from the standard, but adapt it where there is a genuine business reason, such as a customer requirement or a legal obligation. The point is to make every difference earn its place rather than inherit it from the old system.

### How do we get staff to let go of familiar steps?

Involve them in labelling the steps, because they usually know which ones are workarounds. Explaining what each removed step was for, and how the new tool achieves that purpose, is more persuasive than simply announcing a new procedure.

### What if a removed step turns out to be needed?

Add it back, ideally as a system rule rather than a manual task, and record why. Removing an unexplained step and watching for consequences is a reasonable test, provided someone is responsible for noticing and responding.
