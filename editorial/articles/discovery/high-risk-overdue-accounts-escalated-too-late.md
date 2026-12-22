---
hub: discovery
record_id: DISC-160
slug: high-risk-overdue-accounts-escalated-too-late
title: High-risk overdue accounts that are escalated too late
description: Age-based reminder sequences treat a deteriorating customer like a slow payer. How to add behaviour-based risk signals, an escalation ladder and owners with time limits.
lead: Age-based reminder sequences treat a deteriorating customer like a slow payer. How to add behaviour-based risk signals, an escalation ladder and owners with time limits.
category: Accounts Receivable & Collections
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Accounts Receivable & Collections
problem_domain: Accounts Receivable & Collections
problem_owner: Credit manager or credit control lead
budget_owner: Financial director or CFO
sources:
  - Set Up Reminder Terms and Levels - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/finance-setup-reminders
  - Collect outstanding balances - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-collect-outstanding-balances
  - https://www.gov.za/sites/default/files/gcis_document/201505/act-68-1969.pdf | https://www.gov.za/sites/default/files/gcis_document/201505/act-68-1969.pdf
related:
  - Why credit notes take too long to reach the people chasing payment | /discovery/why-credit-notes-take-too-long-to-reach-the-people-chasing-payment/
  - Payment reminders are still sent by hand from individual inboxes | /discovery/payment-reminders-sent-manually-from-individual-inboxes/
  - Large invoices are chased the same way as routine ones, and arrive late | /discovery/large-invoices-chased-the-same-way-as-routine-ones/
summary: Age-based reminder sequences treat a deteriorating customer like a slow payer. How to add behaviour-based risk signals, an escalation ladder and owners with time limits.
layout: plain
---
A packaging supplier in Ekurhuleni has a customer that has bought from it for six years. In March the customer starts paying in part rather than in full. In April it misses a promised payment date, then pays a small amount. In May its buyer stops answering calls, but orders keep arriving through the online portal and keep being delivered. The reminder letters go out on schedule: first, second, final. By the time the account reaches the financial director's desk in July, the balance has tripled and the customer has gone into business rescue.

Every individual step was followed. What was missing was a rule that said this account had stopped behaving like a slow payer and started behaving like a risk, and that someone more senior needed to act on it.

## The problem in plain language

Most collections processes are built around the age of the debt. An invoice moves from 30 to 60 to 90 days, and the reminders become firmer as it ages. That works for customers who are disorganised or slow. It does not work well for customers whose ability or willingness to pay is deteriorating, because the warning signs often appear before the debt is very old: broken promises, part-payments, disputes raised only after reminders arrive, silence from a usually responsive contact, or orders continuing while the balance grows.

When escalation depends only on age, these accounts move at the same pace as everyone else. The decisions that could limit the loss, such as stopping supply, involving a director or handing over to attorneys, come late.

## What credit managers are actually trying to solve

Credit managers and financial directors describe this as "we escalate too late" or "bad debts surprise us". The underlying need is a short list of risk signals that move an account to a higher level of attention regardless of its age, a clear ladder of escalation steps, a named decision-maker for each step, and a time limit at each level so accounts cannot drift. Deciding the order of the daily call list is a related but separate problem, discussed in [collections teams that chase customers without a priority queue](/discovery/collections-teams-chase-customers-without-a-priority-queue/).

## How systems handle escalation today

Finance systems already have a structure for staged follow-up, but it is usually configured around time alone. Microsoft's documentation on [setting up reminder terms and levels](https://learn.microsoft.com/en-us/dynamics365/business-central/finance-setup-reminders) in Business Central describes reminder terms with a set of levels, each with rules about when the reminder is issued, what fees to charge and a grace period. When a customer needs another reminder, the system looks for the highest level already used on open entries and applies the next level. It notes that most companies use only two or three levels.

That design is useful, and its limits are the point. Reminder levels advance by date and count. Nothing in a standard reminder sequence knows that a promise was broken, that a contact has gone silent, or that orders are still being shipped. The same vendor's overview of [collecting outstanding balances](https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-collect-outstanding-balances) also explains that an entry marked on hold does not prompt a reminder by itself. Holds are useful for genuine disputes, but an account with several entries on hold can quietly drop out of the escalation path altogether.

## Why timing matters in South Africa

There is also a legal clock. The [Prescription Act 68 of 1969](https://www.gov.za/sites/default/files/gcis_document/201505/act-68-1969.pdf) sets a period of three years for debts not covered by another specific period, and prescription begins to run as soon as the debt is due. The Act also provides that prescription is interrupted by an express or tacit acknowledgement of liability by the debtor. Most commercial accounts are escalated long before three years, but disputed or forgotten balances on dormant accounts can approach that limit unnoticed. This is a reason to record acknowledgements and escalation dates properly, and to take legal advice on specific accounts.

## Why this becomes urgent

A collections backlog is the usual trigger. When the team is behind, it works the oldest and largest balances and has no capacity to notice the account whose behaviour has just changed. Other triggers include a customer failure that produces a large write-off, a tightening economy in a customer's sector, an auditor questioning the bad debt provision, and growth in credit sales without growth in credit control staff.

## The economic consequence

The main cost is exposure that grows after the warning signs appear. Each delivery made to a deteriorating customer adds to the amount at risk. Late escalation also reduces the options available: a payment plan agreed early is easier to secure than one negotiated after the customer has prioritised other creditors. There are secondary costs too: legal fees on claims that might have been settled, provisions that swing at year-end, and management time spent on a crisis rather than on a decision made months earlier.

## The root cause

The root cause is that escalation was designed as a timetable rather than as a set of decisions. Age-based reminder levels were configured once and never supplemented with behaviour-based triggers. Promises, part-payments and contact attempts are recorded in notes, not in fields that a report can read, so no one can list the accounts that broke a promise this month. And the authority to stop supply or hand over an account is unclear, so collections staff wait for a manager who does not know the account needs attention. Informal arrangements agreed by sales, described in [how informal payment extensions from sales undermine collections](/discovery/how-informal-payment-extensions-from-sales-undermine-collections/), make the picture harder still.

## A practical intervention

Define a handful of risk signals. Agree four to six behaviours that move an account up a level regardless of age, for example a broken promise to pay, two part-payments in a row, a dispute raised only after a final reminder, no response to three contact attempts, or balance growth while overdue.

Make the signals recordable. Capture promises, payments against promises and contact outcomes in structured fields so a report can find them.

Write the escalation ladder. For each level, state the action, the owner and the maximum time an account may stay there: credit controller call, manager call, account on stop, director contact, formal letter of demand, handover to attorneys.

Link escalation to supply. Decide in advance at which level new orders are held and who can release them.

Review weekly. Hold a short meeting on accounts that hit a risk signal this week, with decisions recorded against each account.

## Diagnostic questions

- Can you list every account that broke a promise to pay this month?
- What, apart from age, moves an account to a more senior person?
- Who can put an account on stop, and how quickly does that happen once a risk signal appears?
- Are there overdue accounts with entries on hold that nobody has reviewed for months?
- How many of last year's write-offs showed warning signs well before they reached 90 days?

## What good looks like

Risk signals are captured as data and reviewed every week. An account that breaks a promise or goes silent reaches a manager within days, not at the next ageing milestone. Each escalation level has an owner and a time limit, supply decisions follow the ladder, and the financial director sees a short list of high-risk accounts with the action taken on each.

## Where Mellorca fits

Mellorca helps finance teams turn escalation rules into structured fields, reports and automated alerts inside their existing finance and CRM systems, through [business automation and AI workflows](/services/business-automation-ai-workflows/). Related reading sits under our [finance and revenue operations](/topics/finance-and-revenue-operations/) topic.

## Practical next actions

1. Agree four to six behavioural risk signals with the credit manager and financial director.
2. Add structured fields for promise-to-pay dates, amounts promised and contact outcomes if they live only in notes today.
3. Write a one-page escalation ladder with an action, an owner and a time limit for each level.
4. Decide the level at which new orders are held and who can approve a release.
5. Build a weekly report of accounts that triggered a risk signal and review it in a short standing meeting.
6. Review every account with entries on hold and confirm each hold still has a reason and an owner.

## Common questions

### Should a long-standing customer be escalated as quickly as a new one?

The signals should be the same, even if the response is gentler. History earns a conversation, not an exemption from the ladder.

### Does escalation mean stopping supply straight away?

Not always. The ladder should say at which level orders are held, and a senior person can choose to release them with a recorded reason.

### Can reminder automation handle escalation on its own?

It handles the timetable well, but most behaviour-based signals need structured data and a human decision. Use automation to surface the accounts and people to decide what happens next.

*Method note: this article uses one ERP vendor's documentation to illustrate how age-based reminder levels and holds work, and the gov.za copy of the Prescription Act for the prescription period. It is not legal advice; take advice on individual accounts. The Ekurhuleni scenario is illustrative, and no loss or recovery figures are claimed.*
