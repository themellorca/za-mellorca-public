---
hub: impact
record_id: CPS-434
slug: website-enquiries-becoming-customers-unknown-incomplete-marketing-attribution-cost
title: Which Website Enquiries Become Customers? The Cost of Incomplete Attribution
description: Analytics shows which campaigns brought visitors and form submissions, but the trail stops there. Without linking enquiries to the deals and invoices that followed, marketing spend is judged on clicks rather than revenue.
lead: Analytics shows which campaigns brought visitors and form submissions, but the trail stops there. Without linking enquiries to the deals and invoices that followed, marketing spend is judged on clicks rather than revenue.
category: Digital Marketing Operations
published_date: 2027-01-02
updated_date: 2027-01-02
eyebrow: Digital Marketing Operations
commercial_domain: Digital Marketing Operations
primary_pain: The business can see which campaigns produce website visits and enquiries, but cannot tell which enquiries became paying customers or how much revenue each channel produced
primary_cost_mechanism: Budget allocated to channels that produce cheap enquiries but few customers, under-investment in channels that produce valuable customers, ad platforms optimising for the wrong outcome, and repeated agency and staff time spent arguing over unprovable results
sources:
  - https://support.google.com/analytics/answer/10917952 | https://support.google.com/analytics/answer/10917952
  - https://support.google.com/google-ads/answer/2998031?hl=en | https://support.google.com/google-ads/answer/2998031?hl=en
summary: Analytics shows which campaigns brought visitors and form submissions, but the trail stops there. Without linking enquiries to the deals and invoices that followed, marketing spend is judged on clicks rather than revenue.
layout: plain
---
## Cheap enquiries, expensive conclusions

A Johannesburg company that installs solar and backup power systems for homes and small businesses ran three main channels: search advertising, social media advertising and a directory listing. Its monthly marketing report was clear. Social media produced enquiries at about R180 each. Search cost about R420 per enquiry. The directory was somewhere in between. The obvious conclusion was to move budget from search to social, and the agency recommended exactly that.

Six months later revenue had dropped. When a new sales manager went back through the signed quotes, a different picture emerged. Most social enquiries were people comparing prices with no firm plans. Search enquiries were fewer but far more likely to become installations, and the jobs were larger. The report had been accurate about enquiries and silent about customers. The business had optimised for the wrong number.

## Where the trail goes cold

Website analytics can tell a business a great deal about a visitor up to the moment they submit a form or click a phone number. After that, the enquiry usually leaves the website and enters a different world: an email inbox, a CRM, a quoting tool, an accounting system. The information about where that person came from rarely travels with them.

The common breaks are:

- **Forms that send email only.** The enquiry arrives as a message with a name and phone number, but no record of the campaign or channel.
- **Inconsistent campaign tagging.** Some links carry campaign parameters, many do not, and the ones that do use different spellings.
- **Phone calls and walk-ins.** Customers who saw an advert but called the office are never connected to it.
- **Sales outcomes kept elsewhere.** Quotes and invoices live in systems that marketing never sees.

## What the platforms already support

Much of the plumbing exists. Google's guidance on [collecting campaign data with custom URLs](https://support.google.com/analytics/answer/10917952) explains that adding source, medium and campaign parameters to links lets Analytics attribute visits to campaigns. It recommends always setting those three parameters, using lowercase and one consistent name per source, because values are case sensitive and inconsistent naming splits the data.

Google Ads documents the next step. Its page on [offline conversion imports](https://support.google.com/google-ads/answer/2998031?hl=en) describes how a business can store the click identifier captured with a lead and later send it back when that lead closes by phone or in person, so the ad platform can see which ads and keywords produced signed contracts rather than only form submissions. Other advertising platforms offer comparable mechanisms. The common requirement is the same: the source of the enquiry must be captured at the start and kept with the lead until the outcome is known.

## How incomplete attribution costs money

The figures below are illustrative.

### Budget in the wrong place

Suppose a business spends R60,000 a month across two channels. Channel A produces enquiries at R200 each and one in twenty-five becomes a customer, so each customer costs R5,000. Channel B produces enquiries at R500 each and one in six becomes a customer, so each customer costs R3,000. Judged on enquiries, Channel A looks two and a half times better. Judged on customers, it is two-thirds more expensive. Moving budget towards it would buy fewer customers for the same money.

### Platforms learning the wrong lesson

Automated bidding systems optimise towards whatever conversion they are told about. If the only conversion is a form submission, the platform will find more people who submit forms, including those who never buy. Feeding back real sales outcomes teaches it to find buyers instead.

### Unprovable arguments

Without revenue attribution, every budget meeting becomes a debate between opinions. Agencies defend their channels, sales disputes lead quality and the owner has no neutral data. That cycle is described in [campaigns that send traffic to pages that do not convert](/impact/marketing-campaigns-traffic-to-pages-that-do-not-convert-wasted-ad-spend-cost/) and is made worse when the enquiry trail is broken.

### Under-investing in what works

The quietest cost is opportunity. A channel that reliably produces profitable customers may be capped or cut because its cost per enquiry looks high. Growth that was available is left unbought.

## Why businesses tolerate it

Connecting marketing data to sales data sounds like a technical project, and it crosses two teams and often two suppliers. The analytics report is readily available and looks authoritative, so it becomes the measure by default. The underlying weakness is often structural: [website forms that email instead of updating systems](/impact/website-forms-emailing-instead-of-updating-systems-response-cost/) and [enquiries managed from an inbox](/impact/website-enquiries-email-inbox-sales-process-revenue-cost/) make attribution almost impossible.

## The commercial trigger point

The trigger is usually a moment when marketing spend rises enough to matter, an agency asks for a larger budget, or revenue falls despite strong enquiry numbers. If the business cannot answer "how many customers and how much revenue did this channel produce last quarter?", every spending decision is a guess.

## What better looks like

In a business with working attribution, every campaign link is tagged with a consistent naming convention kept in a shared sheet. The website form captures the source, medium, campaign and any click identifier in hidden fields and writes them, with the enquiry, directly into the CRM. Phone enquiries are asked how they heard about the business, and the answer is recorded in the same fields. When a quote is accepted or an invoice raised, the deal is marked won with its value, so the original source is now linked to revenue.

Each month marketing reports three figures per channel: enquiries, customers and revenue, with cost per customer alongside cost per enquiry. Where the advertising platform supports it, closed sales are fed back so its bidding learns from buyers. Budget changes are made on cost per customer and revenue, not on clicks.

## Practical next actions

1. **Trace last quarter's customers.** For each new customer, try to find the original source of their enquiry. The share you cannot trace shows the size of the gap.
2. **Standardise campaign tagging.** Agree source, medium and campaign names, use lowercase and apply them to every paid and email link.
3. **Capture source data on every form.** Add hidden fields for campaign parameters and click identifiers, and send them into your CRM with the enquiry.
4. **Record how phone and walk-in customers found you.** Make the source a required field when staff log a new enquiry.
5. **Mark deals won with a value.** Ensure quotes and invoices update the lead record so source and revenue meet in one place.
6. **Report cost per customer by channel.** Review it monthly and, where possible, feed closed sales back to advertising platforms.

An enquiry is only an early signal. Until the business can follow it to a customer and an invoice, its marketing budget is being steered by the easiest number to measure rather than the one that pays the bills.
