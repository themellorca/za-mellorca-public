---
hub: discovery
record_id: DISC-189
slug: refunds-and-credits-stuck-between-customer-service-and-finance
title: Refunds and credits stuck between customer service and finance
description: When agents email finance for every refund, customers wait and nobody can see progress. How to build one request, clear limits and a status both teams share.
lead: When agents email finance for every refund, customers wait and nobody can see progress. How to build one request, clear limits and a status both teams share.
category: Customer Service & Support Operations
published_date: 2026-12-30
updated_date: 2026-12-30
eyebrow: Customer Service & Support Operations
problem_domain: Customer Service & Support Operations
problem_owner: Head of customer service, with the financial manager for approval and payment
budget_owner: Operations director or financial director
sources:
  - Consumer Protection Act, 2008 (Act No. 68 of 2008) - 56. Implied warranty of quality - Acts Online | https://www.acts.co.za/consumer-protection/56_implied_warranty_of_quality
  - Process sales returns or cancellations - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-process-sales-returns-cancellations
  - Credit Notes: The Unseen Danger | https://bdo.co.za/en-za/insights/2022/tax/credit-notes-the-unseen-danger-953e7fe53ad5a9a3426513277d83f32f
related:
  - Customers have to repeat their problem after every handoff | /discovery/customers-repeat-the-same-problem-after-every-handoff/
  - Support agents cannot see recent orders, billing or service changes | /discovery/support-agents-cannot-see-recent-orders-billing-or-service-changes/
  - Keep every photo, document and message with the customer case | /discovery/keep-every-photo-document-and-message-with-the-customer-case/
summary: When agents email finance for every refund, customers wait and nobody can see progress. How to build one request, clear limits and a status both teams share.
layout: plain
---
Refunds stall because the request changes shape on its way to finance. The agent has a customer, a story and a promise. Finance needs an invoice number, an amount, a reason and an approval. When the bridge between them is an email, someone has to rebuild the request by hand, and the customer waits while they do.

Take an online homeware retailer. A customer returns a cracked lamp, the agent agrees to a refund and emails the accounts mailbox with a photo and an order number. The bookkeeper needs the invoice number, asks which items came back, and waits for a reply. Four days later the customer phones. A different agent sees only "refund requested" on the ticket and sends the bookkeeper a second email. Now there are two requests for one lamp.

## What is going wrong

Refund, credit note and goodwill payment sound alike to a customer, but finance treats them differently. A credit note reduces what an invoice was for. A refund sends money back. A goodwill gesture may be neither, or may be a discount on the next order. An agent who writes "please refund" has often not decided which of these is meant, so finance has to ask.

Managers describe the problem as slow refunds, too many refund queries, or finance being a bottleneck. What they want is for a decision made in the support case to reach the ledger and the bank without being retyped, and for anyone who answers the phone to see how far it has got.

## What the law and the ledger both expect

Some refunds are not a matter of discretion. Under [section 56 of the Consumer Protection Act](https://www.acts.co.za/consumer-protection/56_implied_warranty_of_quality), where goods fail to meet the required standards a consumer may return them within six months of delivery, at the supplier's risk and expense, and the supplier must repair or replace them or refund the price, at the consumer's direction. If the case record does not say that a request falls under this section, finance may treat it as a favour to be argued about.

The paperwork has rules as well. BDO South Africa's article on [credit notes and VAT](https://bdo.co.za/en-za/insights/2022/tax/credit-notes-the-unseen-danger-953e7fe53ad5a9a3426513277d83f32f) lists what section 21 of the VAT Act requires, including a brief explanation of the circumstances that led to the credit note and enough information to identify the original transaction. Both facts are known to the agent at the start and are the ones most easily lost in an email.

Accounting systems are built around that link. In Business Central, a [sales credit memo can be created directly from the posted invoice](https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-process-sales-returns-cancellations), so the correct invoice details are carried over, the lines can be edited for a partial return, and a refund payment can follow once it is posted. The mechanism works well when the request arrives with the invoice and the lines. It cannot help when it arrives as a paragraph.

## Owner and trigger

The head of customer service owns the request and the promise to the customer. The financial manager owns approval rules, posting and payment. The budget usually sits with the operations or financial director.

Customer churn brings it to the surface. Exit comments mention refunds that took weeks, or a retention review finds that customers who waited for money back did not order again. A seasonal spike in returns, a chargeback, or a duplicate refund found by the auditors has the same effect.

## The cost of the gap

Every unanswered refund creates further contacts, and each contact costs an agent's time and often a second email to finance. Duplicate requests can lead to duplicate payments. Credits that are agreed but not posted leave customers looking overdue, which then triggers reminders for money they do not owe. Finance staff spend hours on questions that one form field would have answered.

## Root causes

- **No structured request.** The case system has no fields for invoice, lines, amount, type and reason, so agents write prose.
- **No limits.** Without written amounts that agents or team leaders may approve, a R90 credit queues beside a R40,000 one.
- **No way back.** Finance posts the credit in its own system, and nothing updates the case.

The last of these is a general pattern, described in [why credit notes often reveal broken processes](/patterns/why-credit-notes-often-reveal-broken-processes/).

## How to fix the handoff

**Define the types.** Agree three or four request types with a sentence each: return under consumer law, billing error, service failure, goodwill. Tie each to what finance will do.

**Put the request inside the case.** Ask for customer, invoice number, lines or amount, type, reason and evidence. Make the invoice number compulsory. If the case system can look invoices up from the accounting system, use that rather than typing.

**Set limits by amount and type.** For example, agents approve small billing corrections, team leaders approve up to a middle figure, and finance approves the rest. The figures are a business decision; what matters is that they are written down and applied by the system.

**Keep creation and payment apart.** The person who raises a refund should not be the person who releases the money. That protects staff as much as the business.

**Send the status back.** Use a few plain stages: requested, approved, credit posted, refund paid. Show them on the case so any agent can answer the customer.

**Check for a twin.** Warn the agent when an open request already exists for the same invoice.

Handing work between teams without relying on memory is covered further in [how to design a handoff that cannot depend on memory](/insights/how-to-design-a-handoff-that-cannot-depend-on-memory/).

## Check your own process

- How many days pass between an agent agreeing to a refund and the customer receiving it?
- How often does finance have to go back to the agent with a question?
- Can an agent see whether a credit has been posted without asking?
- Are approval limits written down, and does the system enforce them?
- Would you notice if the same refund were requested twice?

## What good looks like

An agent opens the case, picks the invoice, chooses a type and submits. Small amounts are approved at once and larger ones go to a named person. Finance receives everything needed to post, and the case shows each stage. Customers are told what will happen and by when, and they rarely need to phone.

## Where Mellorca fits

Mellorca connects support and accounting systems so that requests, approvals and status move between them without retyping, through [systems implementation and integration](/services/systems-implementation-integration/). More on joining up service teams is in our [sales and customer operations](/topics/sales-and-customer-operations/) topic.

## Practical next actions

1. Pull the last 30 refund and credit requests and note how long each took and how many questions finance asked.
2. Agree the request types and what each means for the ledger.
3. Build a request form in the case system with a compulsory invoice number, amount, type and reason.
4. Write approval limits and have the financial director sign them off.
5. Add four status stages and decide who or what updates each one.
6. Set a target time from request to payment and review the misses every month.

## Common questions

### Should agents be allowed to issue refunds themselves?

They can approve small, well-defined corrections if there is a written limit and a record. Releasing the payment should stay with someone else, so that no one person controls the whole transaction.

### Is a credit note the same as a refund?

No. A credit note reduces the value of an invoice, while a refund returns money to the customer. A customer on account may need only the credit note, whereas one who has already paid may need both.

### What if our support tool cannot connect to the accounting system?

Start with a structured form and a shared status list that finance updates. It removes most of the questions, and it shows which fields an integration would need to carry later.

*Method note: the retailer is an illustrative example. Legal points are summarised from the sources cited and are not legal or tax advice; check current requirements with your adviser before setting policy.*
