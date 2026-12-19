---
hub: discovery
record_id: DISC-033
slug: purchase-requests-that-arrive-without-enough-information-to-approve
title: Purchase requests arrive without enough information to evaluate
description: Procurement receives requests that say what someone wants but not why, how much, from whom or against which budget. Why incomplete requests stall buying, and how to define what a request must contain before it is submitted.
lead: Procurement receives requests that say what someone wants but not why, how much, from whom or against which budget. Why incomplete requests stall buying, and how to define what a request must contain before it is submitted.
category: Procurement & Supplier Operations
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Procurement & Supplier Operations
problem_domain: Procurement & Supplier Operations
problem_owner: Head of procurement or operations manager
budget_owner: CFO or COO
sources:
  - Purchasing policies overview - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-policies
  - Purchase requisition overview - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-overview
related:
  - Why departments buy overlapping software for the same capability | /discovery/departments-buy-overlapping-software-for-the-same-capability/
  - When teams consume events without knowing their delivery guarantees | /discovery/event-consumers-do-not-know-the-delivery-guarantees/
  - Signed agreements are scattered across inboxes and shared drives | /discovery/why-signed-agreements-end-up-scattered-and-how-to-gather-them/
summary: Procurement receives requests that say what someone wants but not why, how much, from whom or against which budget. Why incomplete requests stall buying, and how to define what a request must contain before it is submitted.
layout: plain
---
A procurement officer at a Gqeberha manufacturing group opens a request that reads "Need new laptops for the sales team, urgent." There is no quantity, no specification, no budget line, no preferred supplier and no delivery address. She replies with six questions. The requester answers two of them three days later. Meanwhile a request for a maintenance service arrives without a scope of work, and another for a software subscription arrives without any indication of whether IT has approved it. Each needs a round of email before anyone can decide whether to buy, from whom, and at what price.

## The problem in plain language

A purchase request is meant to give procurement and approvers enough information to decide. In practice, requesters write what they know: what they want and, sometimes, when. They often do not know what procurement needs, such as the cost centre, the category, the estimated value, whether a contract already exists, or what technical or legal checks apply. Procurement then spends its time collecting information instead of evaluating it. Requests wait in a back-and-forth that neither side enjoys, and the business experiences procurement as slow.

## What the buyer is actually trying to solve

The head of procurement or operations manager looking at this problem wants requests to arrive complete enough to act on the first time. That raises practical questions. What is the minimum information for each type of purchase? How can the request form ask the right questions without becoming a burden for simple purchases? Which details can be filled in automatically from catalogues, budgets and supplier records? And how should incomplete requests be handled so they do not reach an approver at all?

## Evidence and system mechanism

### Requisition systems treat required fields as policy, not preference

Microsoft's documentation on [purchasing policies](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-policies) in Dynamics 365 Supply Chain Management describes a purchasing policy as a collection of rules that control the requisition process. One of those rules, the purchase requisition control rule, lets administrators configure the fields that must be entered on a requisition line before it can be submitted for approval, and the fields required under certain order quantity conditions. Other rules determine which catalogue a requester sees, which procurement categories they can choose, and when a request for quotation is required. The principle is that completeness is enforced at submission, and that the rules can differ by organisation unit and category.

### Catalogues and categories carry information the requester should not have to type

The same vendor's [purchase requisition overview](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-overview) explains that requesters can choose items from a procurement catalogue or, for items not in a catalogue, select a procurement category and enter product details. Requisitions move through a workflow from draft to approved, can be distributed across cost centres and departments, and can trigger a request for quotation when the vendor and price are not yet known. Catalogue items arrive with supplier, price and description already attached; category-based requests can prompt for the details that category needs. Either way, the requester supplies only what the system cannot know.

## Why this becomes urgent

Supplier-base expansion is a common trigger. When a business enters new regions, adds product lines or diversifies suppliers for resilience, the variety of purchases grows faster than procurement headcount. Each new category brings its own questions about specification, compliance and contract terms, and informal knowledge of what to ask no longer covers them. Other triggers include budget pressure, when finance wants every request tied to a budget line before commitment; an audit finding about purchases without documented justification; and a new procurement system, which forces the business to decide what a request must contain.

## Economic consequence

Incomplete requests cost time on both sides. Procurement staff spend hours chasing details rather than negotiating or managing suppliers. Requesters wait, so urgent needs become emergencies and are sometimes bought outside the process, at higher prices and without contract terms. Approvers either reject requests they cannot assess, adding another cycle, or approve them without the information they need, which weakens control. Spend cannot be analysed properly because category and cost centre are filled in inconsistently. And opportunities to consolidate demand or use existing contracts are missed because nobody can see that several requests are for the same thing.

## Root cause

- **Free-text intake.** Requests arrive by email or as unstructured forms, so there is no way to require specific information.
- **One form for every purchase.** A single form either asks too little for complex purchases or too much for simple ones.
- **Requirements known only to procurement.** The information needed for each category lives in buyers' experience, not in the request process.
- **No catalogue or preferred supplier data.** Requesters must describe items from scratch because nothing can be selected.
- **Incomplete requests reach approvers.** There is no completeness check before a request enters the approval queue.

## What good looks like

Requests start from a structured form that adapts to the category selected. Common items come from a catalogue with supplier, price and specification pre-filled. Non-catalogue requests ask the questions that category needs, such as scope of work for services, IT approval for software, or safety information for hazardous goods. Budget line and cost centre are chosen from lists, not typed. A request cannot be submitted until required fields are complete. Procurement reviews only complete requests and spends its time on sourcing and negotiation. Request data feeds spend analysis without clean-up.

This problem is related to [procurement requests that disappear into email](/discovery/why-procurement-requests-disappear-into-email/), which is about where requests go, [approvals routed to the wrong people as suppliers multiply](/discovery/purchase-approvals-go-to-the-wrong-people-when-suppliers-multiply/) and [suppliers starting work before onboarding checks are finished](/discovery/suppliers-start-work-before-onboarding-checks-are-finished/). Here the focus is the content of the request itself.

## Diagnostic questions

- What share of purchase requests needs at least one follow-up question before procurement can act?
- Which details are most often missing: quantity, specification, budget line, supplier or justification?
- Do requesters use one form for everything, or does the form change by category?
- How many common purchases could be selected from a catalogue instead of described?
- Can an incomplete request reach an approver today?

## Practical next actions

1. Sample recent purchase requests and record which fields were missing and how long the follow-up took.
2. Define the minimum information for each main purchase category, agreed between procurement, finance and the relevant specialists.
3. Build a structured request form that asks category-specific questions and requires those fields before submission.
4. Create a catalogue or preferred item list for the most frequent purchases so requesters select rather than describe.
5. Pull budget lines, cost centres and supplier records from existing systems as pick lists.
6. Track follow-up rates and request cycle time monthly to confirm the change is working.

## Where Mellorca fits

Mellorca helps procurement and operations teams define category-based request requirements and build structured intake that connects to budgets, catalogues and approval workflows. This work sits within [digital operations improvement](/services/digital-operations-improvement/), typically starting with a review of recent requests and where they stalled.

## Method note

This article draws on Microsoft documentation for Dynamics 365 purchase requisitions and purchasing policies as an example of how requisition systems enforce completeness. The same principles apply in other procurement and workflow tools. The opening example is illustrative.
