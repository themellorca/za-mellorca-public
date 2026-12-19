---
hub: discovery
record_id: DISC-064
slug: supplier-insurance-and-compliance-documents-expire-when-tracked-by-hand
title: Supplier insurance and compliance papers tracked by hand expire without anyone noticing
description: Insurance certificates, tax status and B-BBEE papers are filed at onboarding and then forgotten. How to turn supplier compliance into dated obligations with an owner, a reminder and a rule for lapses.
lead: Insurance certificates, tax status and B-BBEE papers are filed at onboarding and then forgotten. How to turn supplier compliance into dated obligations with an owner, a reminder and a rule for lapses.
category: Contracts & Obligation Management
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Contracts & Obligation Management
problem_domain: Contracts & Obligation Management
problem_owner: Procurement lead or commercial manager responsible for supplier agreements, supported by legal or risk
budget_owner: Financial director, COO or general counsel
sources:
  - Manage your Tax Compliance Status - South African Revenue Service | https://www.sars.gov.za/businesses-and-employers/manage-your-tax-compliance-status/
  - How to verify Tax Compliance Status - South African Revenue Service | https://www.sars.gov.za/individuals/manage-your-tax-compliance-status/how-to-verify-tax-compliance-status/
  - Implementing Procurement | https://docs.oracle.com/en/cloud/saas/procurement/25d/oapro/how-you-monitor-expiring-or-expired-supplier-business-classification-certificates.html
  - Who receives notification email when a vendor's insurance expires? | https://v2.support.procore.com/en-gb/faq-who-receives-notification-emails-when-a-vendors-insurance-expires
related:
  - Why negotiated supplier terms cannot be compared side by side | /discovery/why-negotiated-supplier-terms-cannot-be-compared-side-by-side/
  - When payment terms agreed in a contract never reach the finance system | /discovery/when-payment-terms-agreed-in-a-contract-never-reach-the-finance-system/
  - Why sales teams start customer renewal conversations too late | /discovery/why-sales-teams-start-customer-renewal-conversations-too-late/
summary: Insurance certificates, tax status and B-BBEE papers are filed at onboarding and then forgotten. How to turn supplier compliance into dated obligations with an owner, a reminder and a rule for lapses.
layout: plain
---
A facilities company in Gauteng hires a cleaning contractor for its client sites. At onboarding, procurement collects the contractor's public liability certificate, a tax compliance PIN, a B-BBEE affidavit and a letter of good standing for workplace injury cover. The documents go into a folder named after the supplier. Fourteen months later a cleaner is injured on a client's premises, and the client asks for proof that the contractor was insured on the day. The certificate in the folder expired four months earlier. Nobody knows whether it was renewed, because nobody asked.

This is the ordinary result of treating supplier compliance as an onboarding step rather than as a set of obligations with dates. The documents were collected correctly. They were simply never looked at again.

## Why the folder feels like control

Most growing businesses start with a sensible rule: no supplier is paid until its paperwork is on file. That rule works at the moment of onboarding. It says nothing about what happens next. Insurance policies run for a year and then renew, lapse or change insurer. B-BBEE certificates and affidavits carry an issue date and an expiry date. Tax standing changes whenever a supplier falls behind on a return. Each of these is a fact that was true when it was filed and may not be true today.

A folder, or a spreadsheet with a column of expiry dates, records the past. It does not raise its hand when a date passes. The spreadsheet approach usually depends on one person scanning the column every few weeks, and it fails quietly when that person is on leave, changes role or simply gets busy at month-end.

## What actually changes after onboarding

It helps to separate supplier compliance into three kinds of item, because each behaves differently.

- **Dated documents**: insurance certificates, B-BBEE certificates or affidavits, professional registrations and industry accreditations. These have a known expiry date and can be tracked by date alone.
- **Live statuses**: tax standing and similar good-standing checks that can change at any time, not only on a renewal date.
- **Contractual requirements**: the minimum cover amount, the named insured parties or the notification duties written into your agreement with the supplier. These do not expire, but they define what a valid document must contain.

Tax status is a good example of the second kind. The South African Revenue Service explains on its page about [managing tax compliance status](https://www.sars.gov.za/businesses-and-employers/manage-your-tax-compliance-status/) that the status is not static and changes with the taxpayer's continued compliance. The guidance on [how to verify tax compliance status](https://www.sars.gov.za/individuals/manage-your-tax-compliance-status/how-to-verify-tax-compliance-status/) adds that a third party uses the supplier's PIN on eFiling, and that the result reflects the status at the date and time the PIN is used. A green result printed during onboarding therefore proves only that the supplier was compliant on that day. If your policy is to pay only compliant suppliers, the check has to be repeated on a schedule, not stored once.

## How procurement systems handle expiry

Purpose-built supplier tools treat expiring documents as a monitored list rather than an archive. Oracle's procurement documentation on [monitoring expiring or expired supplier certificates](https://docs.oracle.com/en/cloud/saas/procurement/25d/oapro/how-you-monitor-expiring-or-expired-supplier-business-classification-certificates.html) describes an overview showing certificates expiring in the next 30, 60 or 90 days, plus a scheduled notification process with a configurable number of days before expiry and a reminder frequency. It also notes that once a certificate has expired, the expired notice is sent once and then stops. That last detail matters: an automated reminder is not the same as an owner who follows up.

Construction software makes a similar distinction between internal and supplier recipients. Procore's help article on [who receives notifications when a vendor's insurance expires](https://v2.support.procore.com/en-gb/faq-who-receives-notification-emails-when-a-vendors-insurance-expires) says internal insurance managers receive daily emails about policies expiring soon and policies that expired recently, while vendors are told only about upcoming expiries. Whatever tool you use, someone inside the business has to own the expired list.

You do not need either product to apply the principle. A shared register with one row per document, an expiry date, a named internal owner and a reminder rule achieves most of the benefit, provided someone reviews the exceptions.

## Who owns the problem, and when it becomes urgent

Day to day, the problem sits with procurement or the commercial manager who manages supplier agreements, often with support from legal or risk. The budget usually belongs to the financial director, chief operating officer or, in larger firms, general counsel, because the consequences land on them.

The trigger is often a change in how legal and contract work is organised. When a business formalises its contract management, appoints its first legal operations person or starts answering client due-diligence questionnaires, someone asks the simple question: can we prove that every active supplier is currently insured and compliant? With manual tracking, the honest answer takes days to produce.

## What it costs

The costs are uneven. Most months nothing happens. Then a single lapse creates an outsized problem: an uninsured incident on a client site, a public-sector or corporate client rejecting your own compliance pack because a subcontractor's papers are out of date, or a procurement score that drops because supplier B-BBEE recognition was based on expired certificates. There is also the steady labour cost of chasing documents in a rush whenever an audit or tender asks for them.

## The root cause

The underlying issue is not a missing reminder. It is that the business never decided who owns each obligation after onboarding, what counts as a valid document, and what should happen when one expires. The related article on [obligations that nobody owns after signature](/discovery/nobody-owns-the-obligations-that-start-after-a-contract-is-signed/) describes the same gap from the contract side, and [suppliers starting work before onboarding checks are finished](/discovery/suppliers-start-work-before-onboarding-checks-are-finished/) covers the front end of the same process.

## What good looks like

In a well-run setup, every supplier has a short list of required documents set by its risk level. A cleaning or security contractor working on client sites needs more than a stationery supplier. Each document has an expiry date, an internal owner and a rule: the supplier is reminded before expiry, the owner is alerted at expiry, and new purchase orders or payments are held if the document is not replaced within a defined grace period. Live statuses such as tax standing are re-checked on a fixed cycle and before large payments. The register can answer, in minutes, which active suppliers are out of compliance today.

The same thinking applies to any renewal that nobody owns, as covered in [certificates that expire because nobody owns renewal](/discovery/certificates-expire-because-nobody-owns-renewal/), and the cost of late action is set out in [expiry dates kept in a spreadsheet](/impact/manual-deadline-renewal-monitoring-late-action-cost/).

## Questions to ask yourself

- Could you list every active supplier whose insurance certificate has expired, today, without opening individual folders?
- Does each required document type have a named owner inside the business?
- When did you last re-check the tax standing of your ten largest suppliers?
- Do your supplier agreements state the minimum insurance cover, and does anyone compare certificates against it?
- What happens to a purchase order if a supplier's paperwork has lapsed?

## Where Mellorca fits

Mellorca helps businesses audit their current supplier compliance records, redesign the process so that documents become dated obligations with owners, and automate reminders and holds in the systems they already use. The aim is a register that tells you what is out of date before a client or auditor does.

## Practical next actions

1. Export your list of active suppliers and mark which ones work on your premises, on client sites or with your data, since they carry the highest risk.
2. For those suppliers, record each required document with its issue date, expiry date and the minimum terms your agreement requires.
3. Name one internal owner per document type, such as procurement for insurance and finance for tax standing.
4. Set reminders at a fixed interval before expiry, and a separate alert to the owner on the day a document lapses.
5. Schedule a repeat tax compliance check for your largest suppliers, and before any unusually large payment.
6. Agree a written rule for what happens when a document is not replaced, including whether new orders or payments are put on hold.
