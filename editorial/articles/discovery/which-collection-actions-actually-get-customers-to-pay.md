---
hub: discovery
record_id: DISC-175
slug: which-collection-actions-actually-get-customers-to-pay
title: How to tell which collection actions actually get customers to pay
description: Reminders, calls and account holds all look busy. Learn how to log each action, compare like with like and keep only the ones that bring payment forward.
lead: Reminders, calls and account holds all look busy. Learn how to log each action, compare like with like and keep only the ones that bring payment forward.
category: Accounts Receivable & Collections
published_date: 2026-12-30
updated_date: 2026-12-30
eyebrow: Accounts Receivable & Collections
problem_domain: Accounts Receivable & Collections
problem_owner: Credit control or accounts receivable manager
budget_owner: CFO or financial director
sources:
  - Collections management key concepts - Finance - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-collections-concepts
  - Set Up Reminder Terms and Levels - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/finance-setup-reminders
  - Fraud, error and debt: behavioural insights team paper | https://www.gov.uk/government/publications/fraud-error-and-debt-behavioural-insights-team-paper
  - Test, Learn, Adapt: Developing Public Policy with Randomised Controlled Trials | https://www.gov.uk/government/publications/test-learn-adapt-developing-public-policy-with-randomised-controlled-trials
related:
  - When customers cannot see a clear account statement for themselves | /discovery/customers-cannot-see-a-clear-self-service-account-statement/
  - Customers receive reminders for invoices they already paid | /discovery/why-paying-customers-still-get-overdue-invoice-reminders/
  - Failed direct debits do not automatically create follow-up work | /discovery/failed-direct-debits-do-not-automatically-create-follow-up-work/
summary: Reminders, calls and account holds all look busy. Learn how to log each action, compare like with like and keep only the ones that bring payment forward.
layout: plain
---
To find out which collection actions work, record every action against the invoice it was meant to move, then compare what happened to similar accounts that did not receive it. Most businesses do neither. They know how many calls were made and how much cash came in, and assume the first caused the second.

Consider a building supplies wholesaler with 400 open accounts. The credit controller emails statements on the 25th, phones the biggest debtors in the first week of the month and puts a few accounts on hold when things get tense. Cash arrives throughout. When the financial director asks whether the phone calls are worth the two days they take, nobody can answer. Some of those customers always pay in the first week, call or no call.

## Activity is not the same as effect

Collections reports usually describe effort (calls, emails, letters) or outcome (cash received, debtors' days). The link between them is missing. An account that paid the day after a call might have been scheduled for payment already. An account that was phoned four times and paid late might have paid later still without the calls, or might have paid at exactly the same time.

People looking for help with this ask how to improve collections performance, which reminder works best, or how to justify another credit controller. Underneath is one question: if we stopped doing this particular thing, what would change?

## What the systems already record

Finance systems can hold much of the raw material. Microsoft's description of [collections management in Dynamics 365 Finance](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-collections-concepts) sets out collections activities, used to track collections work, alongside cases that group transactions and activities. It also describes aging snapshots, which hold a customer's aged balances at a specific point in time. An activity and a before-and-after balance are the two halves of a measurement.

Smaller systems record part of it too. In Business Central, [reminder levels](https://learn.microsoft.com/en-us/dynamics365/business-central/finance-setup-reminders) are registered on the reminder entries when a reminder is issued, and those entries are linked to the individual customer ledger entries. So the system can say which invoice had reached a second reminder. What it will not know about is the phone call, the WhatsApp message or the sales rep's quiet word, unless someone logs them.

Testing wording and method is well established. A UK government paper on [fraud, error and debt](https://www.gov.uk/government/publications/fraud-error-and-debt-behavioural-insights-team-paper) reports that tax letters telling people most others in their area had already paid raised repayment rates by around 15 percentage points. That result belongs to tax debt in another country and should not be borrowed as a forecast. The useful lesson is that a small change in one action was compared with the existing version, so its effect could be seen.

The companion paper on [using randomised controlled trials](https://www.gov.uk/government/publications/test-learn-adapt-developing-public-policy-with-randomised-controlled-trials) explains why the comparison group matters: it shows what would have happened anyway.

## Who owns this, and why it surfaces now

The credit control or accounts receivable manager owns the actions and the log. The CFO or financial director owns the budget and the decision to stop doing something.

A backlog usually forces the issue. When there are more overdue accounts than hours, every action has a cost: a call to one customer is a call not made to another. Other triggers are a request to hire, a proposal to buy collections software, or a cash squeeze that makes debtors' days a board topic.

## What guessing costs

Time goes to habits. Large accounts that always pay on the 7th get courtesy calls while mid-sized accounts that respond well to a call get an email. Actions that annoy good customers continue because nobody can show they add nothing. Software gets bought to automate a sequence that was never shown to work. And cash forecasts lean on instinct about who will pay after a nudge.

## Why nobody can answer the question

- **Actions live outside the ledger.** Calls and messages sit in inboxes, phones and notebooks, a problem covered in [payment reminders sent manually from individual inboxes](/discovery/payment-reminders-sent-manually-from-individual-inboxes/).
- **Actions are chosen by the outcome.** The hardest accounts get the strongest treatment, so the strongest treatment looks as if it performs worst.
- **Several things happen at once.** A statement, a call and a hold in the same week cannot be separated afterwards.
- **Blocked invoices are mixed in.** An invoice in dispute will not respond to a reminder, however well written.

## A practical way to measure

Start with a short action list: statement, reminder email, phone call, message to the account manager, account hold, final demand. Log each with the invoice, date, person and result. Six options in a drop-down are enough.

Take out the noise. Exclude invoices that are disputed, awaiting a credit note or covered by an agreed payment plan. They need resolution, not reminders, as discussed in [why invoice disputes live in email while the ledger says overdue](/discovery/why-invoice-disputes-live-in-email-while-the-ledger-says-overdue/).

Choose one measure. Days from action to payment is easy to understand. The share of invoices paid within seven or fourteen days of the action is easier to compare. Use the same window for every action.

Compare like with like. Group accounts by size and usual payment habit, then split one group in two by a neutral rule such as odd and even account numbers. Give one half the current treatment and the other half the change. Split by customer rather than by invoice, so nobody receives both.

Change one thing at a time and run it over at least two or three payment cycles. With a few dozen accounts a small difference could be chance, so treat it as a hint and repeat the test before changing policy.

Then act on it. Stop what makes no difference, and move the time to the accounts where a call does.

## Questions to ask about your own collections

- Can you list every contact made about one overdue invoice, in order, from one screen?
- Do you know what share of invoices is paid within a week of a first reminder?
- Which customers pay on the same day each month regardless of what you do?
- Has any collection step ever been dropped because it was shown to add nothing?
- Are disputed invoices excluded when you judge collections performance?

## What good looks like

Every action is logged against the invoice in seconds. A monthly view shows, by customer group, how quickly invoices are paid after each type of action. One small test is always running. The credit controller can say which accounts to phone, which to email and which to leave alone, and can show the reason.

## Where Mellorca fits

Mellorca helps finance teams capture collection actions in the systems they already use and build the simple reports that compare them, through [digital operations improvement](/services/digital-operations-improvement/). Related guides are gathered under [finance and revenue operations](/topics/finance-and-revenue-operations/).

## Practical next actions

1. Write down every type of collection action your team takes and reduce it to six or fewer.
2. Add a place to log action, date, person and invoice in your ledger or a shared list linked to it.
3. Flag disputed, credit-pending and payment-plan invoices so they are left out of the measurement.
4. For one month, record the days between each action and payment without changing anything.
5. Pick one action to test and split a group of similar customers by a neutral rule.
6. Review the result after two or three payment cycles, then keep, change or drop the action.

## Common questions

### Is it risky to leave some customers without a reminder?

Keep the test small and leave out high-risk or very large balances. You can also compare two versions of an action, such as an email against a call, so that every customer still hears from you.

### Do we need collections software to measure this?

No. A shared list with the invoice number, action, date and payment date is enough to start. Software helps once volumes are too high to log by hand.

### What if we have too few customers for a proper test?

Log the actions anyway and look for patterns over several months, such as customers who always pay on a fixed date. Treat the findings as a guide to where to spend time rather than as proof.

*Method note: the wholesaler is an illustrative example, not a client. System behaviour comes from the Microsoft documentation cited. The tax letter result is quoted from the UK government publication page and is not a prediction for commercial debt.*
