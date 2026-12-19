---
hub: moments
record_id: STORY-ANGLE-000179
slug: when-a-mobile-only-customer-meets-a-desktop-only-process
title: When a Mobile-Only Customer Meets a Desktop-Only Process
description: For many customers the phone is the only computer they own. When a business process assumes a desktop, a laptop and a printer, those customers lose hours or give up. How to design for the device people actually have.
lead: For many customers the phone is the only computer they own. When a business process assumes a desktop, a laptop and a printer, those customers lose hours or give up. How to design for the device people actually have.
category: Inclusion and Access
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Inclusion and Access
thematic_domain: inclusion_and_access
human_situation: A client with only a phone is asked to print, sign and scan a multi-page form, and loses a Saturday, a printing fee and a relative's help to comply.
human_dividend: Time and independence: the process can be completed on the phone she owns, at a time that suits her, without paid help.
trade_off: Some documents need stronger verification; online forms and e-signatures cost money; some customers prefer paper; uploads still use customers' data.
epistemic_state: HYPOTHESISED: reasoned from W3C accessibility guidance and common small-business practice, not from measured device use or abandonment rates; the worked example is illustrative.
sources:
  - Mobile Accessibility at W3C | https://www.w3.org/WAI/standards-guidelines/mobile/
  - Understanding Success Criterion 1.4.10: Reflow - WAI - W3C | https://www.w3.org/WAI/WCAG22/Understanding/reflow.html
  - Understanding Success Criterion 2.2.1: Timing Adjustable - WAI - W3C | https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html
related:
  - Why Older Customers Get Stuck at the Login Screen | /moments/why-older-customers-get-stuck-at-the-login-screen/
  - Why Shift Workers Can't Reach Office-Hours Services | /moments/why-shift-workers-cant-reach-office-hours-services/
  - When Data Costs Shape Who Gets Served | /moments/when-data-costs-shape-who-gets-served/
summary: For many customers the phone is the only computer they own. When a business process assumes a desktop, a laptop and a printer, those customers lose hours or give up. How to design for the device people actually have.
layout: plain
---
The instruction looks harmless: download the form, print it, sign it, scan it and email it back. For a customer sitting at a desk with a printer, that is ten minutes. For a customer whose only computer is a mid-range phone with limited data, it is a trip to an internet café, a printing fee, a taxi fare and part of a working day.

This piece looks at what happens when customers who live on their phones meet processes designed for desktops, and what a small business can change without rebuilding everything. It is a hypothesis reasoned from accessibility standards and common business practice, not a survey of device use among any group of customers.

## The quiet assumption in many processes

Many small-business processes were designed by people working at a computer, and they carry that assumption without anyone noticing. Common examples:

- **Print, sign and scan.** Application, consent and account forms that only exist as PDFs designed for paper.
- **Portals built for wide screens.** Customer portals with tables that cannot be read on a phone without zooming and scrolling sideways.
- **Uploads that expect a file system.** Requests to attach a specific file type, when the customer has a photo in a gallery or a document in a messaging app.
- **Short sessions.** Online forms that time out while someone switches apps to find a reference number.

An illustrative example, not a real case: a small insurance broker in Mthatha. A client needs to update her policy beneficiaries. The broker emails a six-page PDF to print, initial on every page and return. She has no printer and no laptop. She asks a relative in town to help on Saturday. The form comes back with one page missing initials, and the cycle starts again.

## The human tax: access

The cost here is access. The customer is willing and able to do what is asked, but the process demands equipment she does not have. She can still comply, at a price in time, money and dependence on others. Some customers will pay it. Others will quietly give up, and the business may never know why the policy was not updated or the application never arrived. The pattern is close to the one described in [when digital-only leaves some customers behind](/moments/when-digital-only-leaves-some-customers-behind/), except that here the customer is digital. She is simply on the wrong device for the process.

Connectivity adds another layer. A process that needs a long, continuous session is fragile when data is expensive or power interruptions cut the router, a theme also explored in [why load-shedding turns into an access problem](/moments/why-load-shedding-turns-into-an-access-problem/).

## What the standards already say

Accessibility guidance has been dealing with this for years. The W3C explains in its overview of [mobile accessibility](https://www.w3.org/WAI/standards-guidelines/mobile/) that the Web Content Accessibility Guidelines apply to mobile web content and apps, and that mobile issues include small screens, touch input and use in difficult conditions such as bright sunlight. The W3C's explanation of the [Reflow success criterion](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) sets the expectation that content can be read in a viewport 320 CSS pixels wide without scrolling in two directions, and notes that this helps mobile users as well as people with low vision who zoom in.

Time limits matter as well. The guidance on [adjustable timing](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html) asks that users can turn off, adjust or extend time limits, with a warning and a simple way to ask for more time. A phone user who has to leave a form to find a policy number benefits from that in the same way as anyone who needs more time.

A small business does not need to treat these as a legal checklist to use them. They describe, in practical terms, what makes a process usable on the device most people have in their hand. For a broader view, see [why accessibility is also an operational question](/moments/why-accessibility-is-also-an-operational-question/).

## What could realistically change

Most of the improvement comes from a short list of changes. Replace print-sign-scan with an online form or a simple e-signature step that works on a phone. Accept photos of documents instead of requiring scans in a particular format. Check that any customer-facing page can be read on a narrow screen without sideways scrolling. Where a process genuinely needs a desktop, say so at the start and offer an alternative, such as completing it by phone with a staff member.

The cheapest test is also the most revealing. Ask a colleague to complete your most common customer process using only a phone, on mobile data, without help. Note every point where they get stuck.

## Practical next actions

1. **Run the phone-only test.** Complete your three most common customer processes on a phone, on mobile data, and list every obstacle.
2. **Retire print-sign-scan where possible.** Move the most used paper forms to a phone-friendly online form or e-signature step.
3. **Accept photos.** Tell customers that a clear photo of a document is acceptable, unless there is a specific legal reason it is not.
4. **Check narrow screens.** Open your customer pages on a small phone and fix anything that needs sideways scrolling to read.
5. **Offer an assisted route.** Give customers a way to complete the process by phone or in person when the online route does not suit them.

## The business outcome

Processes that work on phones tend to be completed faster and abandoned less often. Fewer forms come back incomplete, so staff spend less time chasing missing pages. The business also reaches customers it may have been losing without knowing it, which matters in markets where phones are the main way people go online. The story [the friction customers feel before they ever speak to you](/moments/the-friction-customers-feel-before-they-ever-speak-to-you/) describes how much of this happens out of sight.

## The human dividend

The dividend is time, and with it independence. A customer who can update her policy from her phone on a Tuesday evening does not need a Saturday trip, a printing fee or a relative's help. She deals with her own affairs, at her own pace, with the device she already owns.

## The trade-offs

- **Some documents need stronger checks.** Photos and e-signatures may not satisfy every legal or regulatory requirement, so confirm what each process needs.
- **Online forms cost money.** Phone-friendly forms and e-signature tools may carry subscription costs.
- **Not everyone wants digital.** Removing paper entirely can exclude customers who prefer it, so keep an assisted route.
- **Data still costs customers.** Large pages and uploads use data, so keep forms light.

## Why it matters

A process that assumes a desktop quietly sorts customers into those who can comply easily and those who must pay to comply. Designing for the phone does not lower standards. It removes an obstacle that had nothing to do with the customer's ability or willingness, and it lets more people deal with a business on fair terms.
