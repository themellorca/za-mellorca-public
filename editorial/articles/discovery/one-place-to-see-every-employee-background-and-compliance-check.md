---
hub: discovery
record_id: DISC-244
slug: one-place-to-see-every-employee-background-and-compliance-check
title: One place to see every employee background and compliance check
description: Police clearance, qualifications, sector registers: each check sits with a different provider. How HR can track them all without over-sharing sensitive data.
lead: Police clearance, qualifications, sector registers: each check sits with a different provider. How HR can track them all without over-sharing sensitive data.
category: HR & Workforce Operations
published_date: 2026-12-31
updated_date: 2026-12-31
eyebrow: HR & Workforce Operations
problem_domain: HR & Workforce Operations
problem_owner: HR manager or HR operations lead, with compliance for regulated roles
budget_owner: HR director or managing director
sources:
  - Apply for a Police Clearance Certificate (PCC) - South African Government | https://www.gov.za/services/services-residents/travel-outside-sa/apply-police-clearance-certificate-pcc
  - Justice/Criminal/NRSO | https://www.justice.gov.za/vg/nrso.html
  - Section 33 Authorisation concerning data subject’s criminal behaviour or biometric information - POPIA | https://popia.co.za/section-33-authorisation-concerning-data-subjects-criminal-behaviour-or-biometric-information/
  - Manager self service overview - Human Resources - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/human-resources/mss-overview
related:
  - Employee queries lost in a shared HR inbox: moving to tracked cases | /discovery/employee-hr-queries-in-shared-inboxes-without-case-tracking/
  - When HR, payroll and finance each hold a different version of the employee | /discovery/employee-headcount-and-staff-cost-differ-between-hr-payroll-and-ledger/
  - Why benefit changes get typed into HR, payroll and the provider separately | /discovery/benefit-changes-keyed-separately-into-hr-payroll-and-provider-portals/
summary: Police clearance, qualifications, sector registers: each check sits with a different provider. How HR can track them all without over-sharing sensitive data.
layout: plain
---
HR can see every check in one place by keeping a single register that holds the status of each check, not the report itself. One row per person per check, with who asked for it, where it stands, the outcome and the date it lapses. The documents can stay with the provider or in a restricted folder.

Few teams work this way. Imagine a private care group hiring twelve carers. One provider does identity and credit checks through its portal. Qualifications go to another. Police clearance depends on the applicant visiting a station. Registration with a professional body is a screenshot in an email. The HR officer keeps a spreadsheet, but it was last updated on Thursday, and the operations manager wants to know today who can be placed on Monday's roster.

## What HR is missing

The information exists. It is spread across provider portals, inboxes, paper and people's heads, and each source uses its own words. "Complete" in one portal means the search has been run. In another it means the result was clear.

When HR managers look for a solution they talk about screening software, onboarding checklists or audit readiness. The underlying need is to answer three questions at any moment: who may start work, who is waiting and on what, and whose clearance is about to lapse.

## Why the checks are scattered

They come from different places by design. A [police clearance certificate](https://www.gov.za/services/services-residents/travel-outside-sa/apply-police-clearance-certificate-pcc), as the government's service page explains, is applied for at a police station, where fingerprints are taken, and confirms whether the person has a criminal record. The applicant drives that process, and HR hears about it afterwards.

Other checks fall on the employer. The Department of Justice says of the [National Register for Sex Offenders](https://www.justice.gov.za/vg/nrso.html) that employers have a legal obligation to vet people placed in charge of vulnerable persons, a group that includes children, people with mental disabilities and older people receiving care. The employer applies using a prescribed form. The same page describes a separate route, through the Department of Social Development, for checking the National Child Protection Register. So one carer may need two register checks, through two departments, on two forms.

Then there is the sensitivity of the results. [Section 33 of POPIA](https://popia.co.za/section-33-authorisation-concerning-data-subjects-criminal-behaviour-or-biometric-information/) deals with information about criminal behaviour and biometric data, and allows organisations to process it where it was obtained lawfully, with employee information handled under rules that comply with labour legislation. A shared spreadsheet with a "criminal record" column that half the office can open is hard to defend.

HR systems can carry part of the load. In Dynamics 365 Human Resources, the [manager self service workspace](https://learn.microsoft.com/en-us/dynamics365/human-resources/mss-overview) can show tiles for screenings, certificates and identification numbers that are expiring for a manager's team. The manager sees that something is lapsing. That is the right idea: share the status widely and the detail narrowly.

## Ownership and timing

The HR manager or HR operations lead owns the register. Compliance decides which roles need which checks where a regulator is involved. The HR director or managing director funds it.

Payroll trouble is often what forces the change. Someone starts before a check is finished, is added to payroll, and is then removed from the roster when the result comes back. Now there is a dispute about pay for days worked, an entry to reverse and a manager who is short of staff. Client audits, tenders that ask for proof of vetting, and incidents involving an unchecked employee do the same.

## What it costs to leave it

New hires sit idle, or start when they should not. HR staff spend their mornings logging in to portals to answer the same question. Checks are ordered twice because nobody could find the first. Contracts that require vetted staff are put at risk by one lapsed certificate. And if a decision is challenged, the business cannot show what it knew and when.

## Root causes

- **No list of required checks by role.** Each request starts from memory or from the last person hired.
- **Status and evidence are treated as one thing.** Because the report is sensitive the status is hidden with it, and everyone has to ask HR.
- **Renewals are nobody's job.** Pre-employment checks get attention, while those that lapse in year two do not.

## A register that works

**Start from the role.** For each type of role list the checks required, the reason (law, client contract, own policy), whether the person may start before the result, and how often it is repeated. If you cannot give a reason for a check, question whether you should be running it.

**Use one status vocabulary.** Not requested, waiting for employee, with provider, clear, needs review, lapsed. Translate every provider's wording into these six.

**Record the reference, not the report.** Keep the provider, reference number, date requested, date returned and expiry date. Store any document you must keep in a restricted location and link to it.

**Name who decides on "needs review".** A result that is not clear requires a person to weigh it fairly against the role. It should never be settled by a colour in a spreadsheet.

**Make the start date depend on it.** Before a person is placed on the roster or activated in payroll, the register must show that every check marked "before start" is clear.

**Set reminders ahead of expiry.** Work backwards from how long the renewal has taken in your own experience, and alert both the employee and HR.

## Quick self-assessment

- Can you say, right now, how many new hires are waiting for a check and for which one?
- Is there a written list of the checks each role needs and why?
- Who can open the results of a criminal record check?
- Has anyone been added to payroll before a required check came back?
- Which clearances lapse in the next 60 days?

## What good looks like

A line manager opens a view and sees green or not green for each new hire, with nothing about the reason. HR sees the same list with references and dates. Compliance can pull the history for an audit. Nobody starts early by accident, and renewals begin before the old certificate runs out.

Joining the register to the rest of the starter process is covered in [employee onboarding leaves HR chasing multiple departments](/discovery/employee-onboarding-leaves-hr-chasing-multiple-departments/), and safer ways to receive documents in [employee documents collected as email attachments](/discovery/employee-documents-collected-as-email-attachments-scatter-personal-information/).

## Where Mellorca fits

Mellorca helps HR teams design the register, connect it to provider portals where that is possible and tie it to roster and payroll activation, through [business automation](/services/business-automation/). See also our topic on [security, access and compliance](/topics/security-access-and-compliance/).

## Practical next actions

1. List every check you currently run, who provides it and where the result is stored.
2. Write the required checks for your three most common roles, with the reason for each.
3. Agree one set of status words and create the register with a row per person per check.
4. Move sensitive reports out of shared folders and inboxes into a restricted location.
5. Add a rule that payroll activation needs every "before start" check to be clear.
6. Review lapsing checks every month and record who is following up.

## Common questions

### May line managers see the result of a background check?

They usually need to know only whether the person is cleared for the role. Keep the detail with the few people who make the decision, and record why they need it.

### Can someone start work while a check is still running?

That depends on the role and the reason for the check. Where a law requires vetting, wait for the result. For other checks, decide the rule in advance and write it into the offer.

### Do we have to keep the full report?

Not always. A reference, outcome and date may be enough to show that the check was done. Decide what you need as evidence and avoid keeping sensitive detail without a purpose.

*Method note: the care group is an illustrative example. Legal points are summarised from the pages cited and are general information, not legal advice. Regulated sectors may have further vetting rules.*
