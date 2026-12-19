---
hub: insights
record_id: INS-286
slug: how-to-handle-onboarding-exceptions
title: How to Handle Onboarding Exceptions
description: Missing documents, unusual structures and credit questions stall new clients. How to design onboarding so exceptions are expected, visible, owned and resolved without derailing the standard path.
lead: Missing documents, unusual structures and credit questions stall new clients. How to design onboarding so exceptions are expected, visible, owned and resolved without derailing the standard path.
category: Process Design
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Process Design
sources:
  - Manage order holds - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/sales-marketing/tasks/manage-order-holds
  - Business process flows overview - Power Automate | https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview
  - Configure service-level agreements in Dynamics 365 Customer Service | https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/define-service-level-agreements
related:
  - How to Handle Work That Does Not Fit the Standard Process | /insights/how-to-handle-work-that-does-not-fit-the-standard-process-without-breaking-it/
  - How to Design Ownership Into a Process | /insights/how-to-design-ownership-into-a-process/
  - How to Route New Customers to the Right Team Automatically | /insights/how-to-route-new-customers-to-the-right-team-automatically/
summary: Missing documents, unusual structures and credit questions stall new clients. How to design onboarding so exceptions are expected, visible, owned and resolved without derailing the standard path.
layout: plain
---
A Bloemfontein accounting practice had a clean onboarding process for new business clients: engagement letter, identity documents, company registration, tax numbers, access to bank feeds, and a kick-off meeting. About two-thirds of new clients went through it smoothly. The other third did not. A trust with three trustees who lived in different cities. A client whose previous accountant would not release the files. A company whose tax number did not match its registration documents. Each of these clients sat in limbo, sometimes for weeks, tracked only in a partner's head or an email thread. Several gave up and went elsewhere.

Exceptions are not a failure of onboarding. They are a normal part of it. The failure is designing a process that assumes they will not happen.

## Know your common exceptions

Start by listing the exceptions you have seen in the last six to twelve months. In most businesses, a small number account for most of the delay. Typical onboarding exceptions include:

- **Missing or incomplete documents:** expired identity documents, unsigned forms, proof of address that is too old.
- **Unusual structures:** trusts, partnerships, group companies, foreign directors or owners.
- **Mismatched information:** names, numbers or addresses that differ between documents.
- **Third-party delays:** previous service providers, banks or government systems that are slow to respond.
- **Commercial questions:** credit checks that need review, non-standard pricing, contract changes.
- **Technical access problems:** systems or accounts the client cannot connect or share.

Count how often each happens and how long it delayed onboarding. This list is the foundation for everything that follows.

## Make "on hold" a visible state with a reason

The most important design change is to give exceptions a home in your system. Business software often provides this already. Microsoft's Dynamics 365 documentation on [order holds](https://learn.microsoft.com/en-us/dynamics365/supply-chain/sales-marketing/tasks/manage-order-holds) shows the pattern: each type of hold has a code and a description, each code can specify which role is allowed to clear it, held items cannot proceed to the next stage, and a single workbench shows all current holds so they can be managed together.

You can apply the same idea to onboarding in whatever system you use. Each client in onboarding should have a status, and "on hold" should always carry a reason from your list of common exceptions, a date it started and an owner responsible for resolving it. That one change turns invisible stalls into a list someone can manage.

## Keep the standard path moving

An exception in one area should not stop unrelated work. If a client's bank feed cannot be connected yet, there is usually no reason to delay the engagement letter or the kick-off meeting. Break onboarding into stages and identify which items genuinely block the next stage and which can run in parallel. Microsoft's guidance on [business process flows](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview) describes "stage-gating": making specific steps required before a record can move to the next stage. Use that only for things that truly must be done first, such as verifying identity before accepting money, and let everything else continue around the exception.

## Write a short playbook for each common exception

For each exception on your list, write a few lines covering:

- How to recognise it.
- Who owns resolving it, by role.
- What to ask the client for, in plain language, ideally as a ready-made message.
- Who can approve a workaround, and what workarounds are acceptable.
- How long it should take before it is escalated.

The playbook does not need to be long. Its job is to stop each exception being solved from scratch by whoever happens to encounter it. Our article on [documenting exceptions, not just the happy path](/insights/how-to-document-exceptions-not-just-the-happy-path/) has a format you can adapt.

## Separate the exception clock from the client clock

When onboarding is waiting on the client, your internal service targets should pause; when it is waiting on you, they should run. Customer service platforms handle this explicitly. Microsoft's documentation on [service level agreements](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/define-service-level-agreements) describes pausing and resuming the SLA timer while a record is on hold, with warning and failure times that trigger actions. Applying the same logic to onboarding gives you honest measurements: how long clients take to provide what is needed, and how long your team takes to act once they do.

## Set escalation points

Each exception should have an age at which it moves up. For example, a missing document might trigger a reminder after three days, a call from the account manager after seven, and a partner review after fourteen. Escalation is not a punishment; it is a way of making sure stalled clients are seen by someone who can make a decision, such as accepting an alternative document or declining the engagement. Our piece on [designing better escalation paths](/insights/how-to-design-better-escalation-paths-for-business-systems/) goes deeper.

## Learn from exceptions

Exceptions that keep recurring are telling you something about the standard process. If many clients send expired documents, your request should state the validity period clearly. If trusts always stall, perhaps they need a separate onboarding route with its own checklist from the start. Review the exception list monthly: which reasons are most common, which take longest, and which could be prevented at intake. Our guide to [designing an onboarding workflow that scales](/insights/how-to-design-a-customer-onboarding-workflow-that-scales/) shows how to feed these lessons back into the design.

## What the accounting practice changed

The practice added an "on hold" status with seven reasons to its practice management system and a weekly review of all held clients. It wrote a half-page playbook for each reason, including template messages for clients. Trusts got their own checklist sent at the start. Engagement letters and kick-off meetings went ahead regardless of document gaps where the law allowed. Average onboarding time for clients with exceptions fell from five weeks to under three, and the number of prospective clients who gave up during onboarding dropped noticeably.

## Practical next actions

1. List every onboarding exception from the last six months with how often it occurred and how long it delayed the client.
2. Add an "on hold" status with a required reason, start date and owner to your onboarding records.
3. Identify which onboarding steps truly block the next stage and let the rest proceed in parallel.
4. Write a short playbook for your five most common exceptions, including a template client message and an approver for workarounds.
5. Set escalation ages for each exception type and pause internal service timers while waiting on the client.
6. Review held clients weekly and the exception reasons monthly, and change the standard intake to prevent the most frequent ones.
