---
hub: insights
record_id: INS-297
slug: how-to-find-where-customers-drop-out-of-an-onboarding-process
title: How to Find Where Customers Drop Out of an Onboarding Process
description: A step-by-step method for locating the exact points where new customers stall or give up during setup, using stage data, funnel analysis, stalled-case reviews and short conversations with the people who left.
lead: A step-by-step method for locating the exact points where new customers stall or give up during setup, using stage data, funnel analysis, stalled-case reviews and short conversations with the people who left.
category: Customer Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Customer Operations
sources:
  - Measuring completion rate | https://www.gov.uk/service-manual/measuring-success/measuring-completion-rate
  - [GA4] Funnel exploration - Analytics Help | https://support.google.com/analytics/answer/9327974
  - Measuring user satisfaction | https://www.gov.uk/service-manual/measuring-success/measuring-user-satisfaction
related:
  - How to Track Onboarding Progress Without Chasing People | /insights/how-to-track-onboarding-progress-without-chasing-people/
  - What to Measure in Customer Onboarding | /insights/what-to-measure-in-customer-onboarding/
  - How to Capture Customer Requirements Once and Reuse Them | /insights/how-to-capture-customer-requirements-once-and-reuse-them/
summary: A step-by-step method for locating the exact points where new customers stall or give up during setup, using stage data, funnel analysis, stalled-case reviews and short conversations with the people who left.
layout: plain
---
Some customers sign up and never become active. They accept the quote, perhaps even pay a deposit, and then go quiet. A few weeks later someone notices the account has had no activity, sends a polite email, and gets no reply. The sale is recorded as won, the revenue never arrives, and nobody can say with confidence where it went wrong.

Drop-out during onboarding is expensive because the business has already paid to win the customer. Marketing, sales time and proposal work are all spent before the first rand of value is delivered. Finding exactly where customers stall is usually more profitable than finding new ones, and it is a diagnostic job that most businesses can do with the systems they already have.

## Step 1: list the steps as the customer experiences them

Write down every step a new customer goes through, from their point of view, not your departments'. "Receives welcome email", "completes online form", "uploads ID and proof of address", "books installation", "attends training session", "places first order". Internal steps that the customer does not see, such as a credit check, still matter, but list them separately and mark them as waits from the customer's side.

The aim is a sequence of steps that each have a clear finish. A step such as "gets set up" is too vague to measure. If you have not mapped the process before, our guide to [mapping a workflow without making it complicated](/insights/how-to-map-a-business-workflow-without-making-it-complicated/) keeps this exercise to an afternoon.

## Step 2: find a date for each step in a system

For each step, ask where the system records that it happened. The form tool records submissions. The e-signature tool records signatures. The booking system records appointments. The CRM may record stage changes. Write down which system holds each date. Steps with no recorded date are blind spots, and drop-out usually concentrates in blind spots because nobody can see the customer has stopped.

The UK Government Digital Service gives a simple rule for online services: its guidance on [measuring completion rate](https://www.gov.uk/service-manual/measuring-success/measuring-completion-rate) advises giving each step its own unique web address so analytics can tell the steps apart, and counts a transaction as failed when a user gives up before reaching a defined end page. The same principle applies offline: each step needs a distinct, recorded marker of completion.

## Step 3: build a simple funnel

Take every customer who started onboarding in the last three or six months. For each step, count how many reached it. Put the counts in order and calculate the percentage lost between each pair of steps. The biggest percentage drop is your first suspect.

If part of onboarding happens on your website or in an app, analytics tools can do this for you. Google's documentation on [funnel exploration](https://support.google.com/analytics/answer/9327974) describes how to define a sequence of steps and see how users progress, and explains the difference between closed funnels, where users must start at the first step, and open funnels, where they can enter at any step. For onboarding, a closed funnel starting at sign-up is usually the honest view, because it counts everyone you were responsible for.

Two cautions. First, a funnel shows where customers stopped, not why. Second, small numbers swing wildly. If only twelve customers started last month, look at a longer period before drawing conclusions.

## Step 4: separate stopped from slow

Not every customer missing from a later step has dropped out. Some are simply slow. Measure the time each customer has spent at their current step and compare it with the typical time. A customer who has been waiting to book training for three days is normal; one who has been there for five weeks has probably gone. Agree a threshold per step beyond which a case is treated as stalled, and produce a list of stalled cases every week. That list is both a diagnostic tool and a recovery tool.

## Step 5: read the stalled cases one by one

Numbers point to the step; individual cases explain it. Take ten stalled customers at the worst step and read everything recorded about them: emails, notes, form submissions, call logs. Patterns appear quickly. Perhaps the document upload rejects files from phone cameras. Perhaps the training booking link expired. Perhaps the customer was waiting for you, not the other way around, because an internal approval sat in someone's inbox.

This is where the line between "the customer dropped out" and "we dropped the customer" becomes visible. In many businesses, a large share of stalled onboardings are waiting on an internal step that nobody was watching. Our article on [where customer information gets lost during onboarding](/insights/where-customer-information-gets-lost-during-onboarding/) describes the handover points where this usually happens.

## Step 6: ask the people who left

Phone five or six customers who stalled and ask what happened, without a sales pitch. Keep it short: what were you expecting at this point, what got in the way, and what would have helped? People are often surprisingly candid when they are not being pushed to continue. Also ask the staff who deal with them, especially whoever answers the phone, because they hear the frustrations first.

The GOV.UK guidance on [measuring user satisfaction](https://www.gov.uk/service-manual/measuring-success/measuring-user-satisfaction) recommends recording where in a service people leave feedback, noting that drop-outs often hold useful insight, and supplementing surveys with helpdesk comments. A simple feedback link on each onboarding page or email, tagged with the step it came from, gives you a steady stream of this evidence.

## Common causes once you find the step

- **Too much asked too early.** Long forms requesting information that is not needed yet.
- **Unclear next step.** The customer finished something and did not know what came next or who to contact.
- **Internal waits invisible to the customer.** A credit check or approval that takes days with no update sent.
- **Technical friction.** Upload limits, expired links, emails landing in spam, forms that fail on mobile.
- **Lost momentum.** A long gap between signing and the first contact from the delivery team.

## A hypothetical example

Consider a hypothetical Cape Town short-term insurance broker that signs up small business clients online. Its funnel showed that of every hundred clients who accepted a quote, ninety completed the application form but only sixty-one uploaded the required documents within thirty days. Reading the stalled cases showed that the upload page accepted only PDF files, and most clients were photographing documents on their phones. Calls to six stalled clients confirmed it, and two mentioned they had assumed the broker would call them. The broker accepted image files, added an SMS reminder with a direct link after two days, and assigned stalled cases to a named consultant after seven. Document completion within thirty days rose to eighty-four per hundred.

## Practical next actions

1. List every onboarding step from the customer's point of view, each with a clear finish.
2. Identify which system records the date of each step, and flag any step with no record.
3. Build a funnel for the last three to six months and find the largest percentage drop between steps.
4. Set a stalled threshold for each step and produce a weekly list of customers past it.
5. Read ten stalled cases at the worst step and phone five customers who stopped.
6. Fix the most common cause, then rerun the funnel a month later to confirm the drop has shrunk.

## Common questions

### How many customers do we need before a funnel is meaningful?

There is no fixed number, but percentages based on a handful of customers swing too much to trust. If monthly volumes are small, combine three to six months of starts and lean more heavily on reading individual stalled cases.

### What if most of our onboarding happens by email and phone?

You can still build a funnel if each step has a recorded date somewhere, even a status change in the CRM. Where no record exists, adding one is the first improvement, because that step is invisible until you do.

### Should stalled customers be contacted automatically?

A simple automated reminder works well for steps the customer has to complete. Cases stalled for longer, or waiting on your own team, are better handed to a named person who can find out what is wrong.

Finding drop-out points is one part of the wider work described in our [sales and customer operations](/topics/sales-and-customer-operations/) topic. If you want an independent view of where your onboarding loses customers, a [digital systems audit](/services/digital-systems-audit/) can trace it across the systems involved.
