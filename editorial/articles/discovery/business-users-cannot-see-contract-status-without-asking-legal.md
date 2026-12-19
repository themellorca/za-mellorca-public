---
hub: discovery
record_id: DISC-072
slug: business-users-cannot-see-contract-status-without-asking-legal
title: Business users cannot see contract status without asking legal
description: When the only way to know whether an agreement is signed is to message the lawyer, legal becomes a help desk. How a simple status register gives the business its own answer.
lead: When the only way to know whether an agreement is signed is to message the lawyer, legal becomes a help desk. How a simple status register gives the business its own answer.
category: Contracts & Obligation Management
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Contracts & Obligation Management
problem_domain: Contracts & Obligation Management
problem_owner: Legal adviser or commercial manager responsible for agreements
budget_owner: Financial director, general counsel or chief operating officer
sources:
  - Manage contracts using a Microsoft 365 solution | https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/solution-manage-contracts-in-microsoft-365
  - Get started with Power Automate approvals - Power Automate | https://learn.microsoft.com/en-us/power-automate/get-started-approvals
related:
  - Revenue recognition that starts from the invoice instead of the signed contract | /discovery/revenue-recognition-that-starts-from-the-invoice-instead-of-the-signed-contract/
  - Contract amendments filed apart from the agreement they change | /discovery/contract-amendments-filed-apart-from-the-agreement-they-change/
  - Contract details typed again into the CRM and the ERP, and why the copies drift | /discovery/contract-details-typed-again-into-the-crm-and-the-erp/
summary: When the only way to know whether an agreement is signed is to message the lawyer, legal becomes a help desk. How a simple status register gives the business its own answer.
layout: plain
---
A branch manager wants to know whether the new cleaning contract has been signed. A sales lead needs to tell a customer when the revised service agreement will come back. A finance clerk has an invoice from a supplier and cannot tell whether the agreement it refers to is in force. All three send the same message to the same person: the one in-house lawyer, or the commercial manager who handles agreements as part of a much bigger job. Each question takes two minutes to answer. There are forty of them a week.

This is a common situation in growing South African businesses that have one legal or commercial person and no shared view of where agreements stand. Legal becomes the help desk for contract status, and the questions crowd out the legal work.

## What people are really asking

Most of these questions are not legal questions. They are status questions. Has it been sent? Who has it now? Has the other side signed? Is it approved internally? When does it start and when does it end? The person asking does not need a legal opinion. They need a single line of information that already exists somewhere, usually in the lawyer's inbox or memory.

When people search for help with this problem, they tend to describe the symptom: legal is a bottleneck, nobody knows where contracts are, the business keeps chasing legal for updates. The underlying need is narrower and easier to meet than those phrases suggest. It is a visible status for every agreement that is in progress or in force, kept up to date as part of the work rather than reported on request.

## How the status gets trapped

Contracts usually move through a handful of stages: requested, drafting, with the other party, under internal approval, signed, active, expired or terminated. In many businesses each of those stages happens in a different place. The request arrives by email or a chat message. The draft sits in a personal folder. Negotiation happens through tracked changes sent back and forth. Approval is a reply-all. The signed copy is saved wherever the signer happened to save it.

None of those places records the stage. The only way to know where an agreement stands is to ask the person who has been moving it along. That person becomes a human index, and every new agreement adds to the load.

The tools to fix this are often already licensed. Microsoft's guidance on [managing contracts with a Microsoft 365 solution](https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/solution-manage-contracts-in-microsoft-365) describes a design built from SharePoint lists, a Teams channel and Power Automate. It names the needs plainly: a reliable way to find whether contracts have been approved or rejected, a site where stakeholders can see a few key fields from each contract rather than the whole document, and routing of approved and rejected contracts to the next step. It notes that the components are available in Microsoft 365 Business Basic, Standard and Premium plans, which many small and mid-sized businesses already pay for.

The approval step itself can be made visible too. The documentation for [Power Automate approvals](https://learn.microsoft.com/en-us/power-automate/get-started-approvals) describes approval types such as everyone-must-approve, first-to-respond and sequential approval, with approvers able to respond from Outlook, a Teams card or the action centre. The point is not the specific product. It is that approval status can be a recorded fact rather than something that lives in a reply-all thread.

## Who owns the problem, and when it becomes urgent

The person who feels the pain is the legal adviser or commercial manager. The person who pays for it, usually without seeing the bill, is the financial director or chief operating officer, because the cost shows up as slower deals, delayed supplier onboarding and a senior specialist spending part of every day on admin.

It tends to become urgent when the business consolidates suppliers or signs a wave of new customer agreements at once. Supplier consolidation is a good example. Procurement wants to know which agreements can be terminated, which are in notice periods and which replacement agreements are signed. If every one of those answers requires a conversation with legal, the project moves at the speed of one person's calendar.

## What it costs

The direct cost is time: the lawyer's time spent answering, and the asker's time spent waiting. The indirect costs are harder to see. Deals slip because nobody knew the agreement was sitting with the customer for two weeks. Suppliers start work before their agreement is signed because the operations team assumed it had been. Invoices are paid against agreements that have already expired. None of these failures is caused by bad legal work. They are caused by status that nobody else can see.

For a related failure further along the life of an agreement, see [obligations that start after a contract is signed](/discovery/nobody-owns-the-obligations-that-start-after-a-contract-is-signed/), and for the date-tracking version of the same issue, [termination notice windows missed because dates live in spreadsheets](/discovery/termination-notice-windows-missed-because-dates-live-in-spreadsheets/).

## Root cause: status is not a field anywhere

It is tempting to blame the volume of questions, or to ask legal to send a weekly update. Both treat the symptom. The root cause is that the business has no record in which the status of an agreement is a field that someone updates as part of moving the agreement on. Without that field, every status report is a manual piece of work, and it is out of date the moment it is sent.

A second cause is that the start of the process is informal. If requests for new agreements arrive by email, there is no record of the agreement until legal creates one, and the asker has no reference to look up.

## A practical intervention

The fix does not require a dedicated contract system on day one. It needs four things:

- **One register**, a list with one row per agreement, holding counterparty, owner in the business, stage, start date, end date and notice period.
- **A fixed set of stages**, short enough that nobody argues about which one applies.
- **A front door for requests**, a simple form that creates the register row when someone asks for a new agreement, so the asker can see it from the start.
- **Read access for the business**, so that people can look up status themselves. The document itself can stay restricted; the status line does not need to be.

Approval can be added to the same flow once the register is in use. The underlying design principle is covered in [how to reduce manual status checking](/insights/how-to-reduce-manual-status-checking-across-your-team/): the status should be updated by the act of doing the work, not by a separate reporting step.

## Diagnostic questions

- How many messages a week does legal receive that ask only where an agreement stands?
- Could a sales lead find out today, without asking anyone, whether a customer has signed?
- Is there a single list of agreements in progress, or does it exist only in someone's inbox?
- When an agreement expires, who finds out, and how?

## What good looks like

Anyone in the business who has a reason to know can see, in one place, the stage of every agreement they are involved in. Legal receives requests through one channel and spends its time on drafting, negotiation and risk, not on status updates. Finance can check that an agreement is active before paying against it. When procurement starts a consolidation project, the first list it needs already exists.

## Where Mellorca fits

Mellorca helps businesses design the register, stages and request flow around the tools they already license, and connect approval and notification steps so that status updates itself. Where a business has outgrown a list, the same groundwork makes the choice of a dedicated contract tool much easier. Our broader approach is described in [how to design ownership into a process](/insights/how-to-design-ownership-into-a-process/).

## Practical next actions

1. Count the status questions legal receives over two weeks, and note who asks them and what they want to know.
2. Agree a short list of agreement stages, from request to expiry, and write a one-line definition for each.
3. Create a single register with one row per agreement in progress or in force, starting with the agreements that generate the most questions.
4. Give the people who ask the questions read access to the register, while keeping the documents themselves restricted.
5. Replace email requests for new agreements with a short request form that creates the register row automatically.
6. Review the register monthly with finance and procurement to confirm end dates and notice periods are filled in.

## Method note

This article describes a common operating pattern rather than a measured benchmark. Product references show what readily available tools support; they are not endorsements, and the same design can be built on other platforms.
