---
hub: impact
record_id: CPS-140
slug: third-party-suppliers-broad-access-business-systems-supplier-security-exposure-cost
title: Suppliers With Broad System Access: The Cost When One of Them Is Breached
description: IT providers, resellers and developers often hold far more access than their work requires. When one supplier account is compromised, that breadth decides how much of the business is affected.
lead: IT providers, resellers and developers often hold far more access than their work requires. When one supplier account is compromised, that breadth decides how much of the business is affected.
category: Information Security
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Information Security
commercial_domain: Information Security
primary_pain: Outside suppliers hold administrator-level or business-wide access far beyond the systems their contracts cover, often through shared logins and always-on remote tools
primary_cost_mechanism: Supplier compromises that spread across the whole environment, larger investigation and rebuild costs, backups put at risk, POPIA operator-contract gaps and lost accountability for changes
sources:
  - Protecting Against Malicious Use of Remote Monitoring and Management Software - CISA | https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-025a
  - Supply chain security | https://www.ncsc.gov.uk/collection/10-steps/supply-chain-security
  - Section 21 Security measures regarding information processed by operator - POPIA | https://popia.co.za/section-21-security-measures-regarding-information-processed-by-operator/
related:
  - Access That Follows Staff Between Roles: The Cost of Permissions Piling Up | /impact/access-rights-not-reviewed-employees-change-roles-permission-accumulation-cost/
  - Sensitive files open to everyone: The cost of permissions nobody manages | /impact/sensitive-files-open-to-everyone-unmanaged-permissions-overexposure-privacy-cost/
  - Unapproved Apps on Work Devices: The Security and Support Cost of Free Software | /impact/employees-installing-unapproved-applications-work-devices-uncontrolled-software-security-support-cost/
summary: IT providers, resellers and developers often hold far more access than their work requires. When one supplier account is compromised, that breadth decides how much of the business is affected.
layout: plain
---
## The supplier who could see everything

A Durban freight forwarding company used three outside firms to keep its systems running: an IT support provider, the reseller who looked after its accounting package, and a developer who maintained the customer tracking portal. Over the years each was given what it asked for to get the job done quickly. The IT provider had a global administrator account in the email platform and a remote-access agent installed on every laptop. The accounting reseller had full administrator rights in the finance system so that it could run upgrades. The developer had a login to the hosting account that could also see the backups and the database of customer shipments.

None of this was unusual and none of it was malicious. But when the developer's own email was compromised and the attacker found saved credentials, the forwarder discovered that a small contractor it paid a few thousand rand a month held the keys to its customer data, its hosting and its recovery copies. The investigation took two weeks, the hosting environment had to be rebuilt, and every customer whose shipment details sat in that database had to be considered for notification.

## Breadth, not just duration

Most discussions of supplier access focus on accounts left open after a project ends, a problem covered in [vendors keeping access after work is complete](/impact/vendors-access-systems-after-work-complete-forgotten-third-party-access-security-cost/). This article is about a different and often larger issue: the scope of access suppliers hold while they are still actively working for you. A supplier can be current, trusted and fully paid up, and still have far more reach into your business than its contract requires.

Broad supplier access tends to look like this:

- outside firms using the same top-level administrator role as your own most senior IT person;
- one shared supplier login used by whichever technician is on duty, so nobody can tell which person did what;
- remote-access software installed permanently on every device rather than started for a specific support session;
- a specialist who maintains one application but whose account can also reach email, file storage or backups;
- suppliers who are exempt from multi-factor authentication or sign-in rules because it was easier for their help desk.

## Why the supplier becomes the easier target

Attackers have learned that a supplier with access to many customers is a more efficient target than any single business. The joint advisory from the United States Cybersecurity and Infrastructure Security Agency on [malicious use of legitimate remote monitoring and management software](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-025a) notes that managed service providers and IT help desks are frequent targets because compromising them can give access to their customers. It also points out that this kind of legitimate software rarely triggers antivirus alerts, so an attacker using a supplier's tools can look exactly like the supplier doing routine work.

The more each supplier can reach, the more damage a single compromised supplier account can do. The UK National Cyber Security Centre's guidance on [supply chain security](https://www.ncsc.gov.uk/collection/10-steps/supply-chain-security) makes the underlying point plainly: an attack on a supplier can be just as damaging to you as a direct attack. It recommends listing suppliers, ranking them by risk, agreeing in writing who is responsible for what, and setting minimum security requirements in proportion to the risk each supplier carries.

## How broad access becomes money

The examples and figures below are illustrative and should be replaced with your own numbers.

### Larger incidents

When a supplier's account can reach only the application it maintains, a compromise of that account is contained to one system. When the same account can reach email, files and backups, the incident covers the whole business. Investigation time, outside incident-response fees and downtime all scale with the number of systems involved. A rebuild that might have taken two days for one application can take two weeks for an entire environment.

### Recovery put at risk

If a supplier's administrator role can delete or alter backups, an attacker who takes over that role can do the same. A business that believed it could restore from yesterday's copy may find the copies gone. Our article on [backups kept in the same environment](/impact/backups-same-environment-losing-both-copies-risk/) explains why recovery copies need separate protection.

### Legal and contractual exposure

Under section 21 of the [Protection of Personal Information Act](https://popia.co.za/section-21-security-measures-regarding-information-processed-by-operator/), a business that has an operator process personal information on its behalf must have a written contract requiring that operator to maintain appropriate security safeguards, and the operator must notify the business immediately if it believes personal information has been accessed without authorisation. Many smaller firms give suppliers wide access without any such contract. When something goes wrong, they have neither the safeguards in writing nor a clear notification obligation to rely on.

### Accountability gaps

Shared supplier logins mean that when a setting is changed, a file is deleted or money is redirected, nobody can tell who did it. Disputes with the supplier become harder to resolve, insurance claims become harder to support, and internal reviews stall.

### An illustrative comparison

Consider a 40-person business with four outside suppliers. Scoping each supplier down to the systems it supports, giving each technician a named account and switching remote access to on-demand sessions might take an IT provider two to three days of work, perhaps R15,000 to R25,000. Against that, an incident that spreads from one supplier account to the whole environment can cost several weeks of disruption, outside investigation fees and customer notifications. The comparison does not need precise figures to be clear.

## Why businesses tolerate it

Broad access is convenient. Suppliers prefer it because it avoids delays and repeated requests. Owners accept it because they trust the supplier and do not want to slow down support. Few businesses have anyone whose job is to ask what each supplier actually needs. The access is granted once, when the relationship starts, and is never revisited as the supplier's role changes. Our broader article on [uncontrolled system access](/impact/uncontrolled-system-access-financial-risk/) shows how this pattern repeats for staff as well.

## The commercial trigger point

The usual triggers are a supplier security incident reported in the news, an insurer's questionnaire asking how third-party access is controlled, a client's due-diligence request, or a near miss in which a supplier technician changes something they should not have been able to reach. Each of these exposes the same gap: the business cannot quickly say which suppliers can reach which systems, and with what level of authority.

## What better looks like

In a well-run arrangement, each supplier has named accounts for each technician, limited to the systems in its contract. Administrator rights are granted for a specific task and removed afterwards, or held in a separate account that is used only when needed. Remote-access sessions are started on request and logged. Multi-factor authentication applies to suppliers exactly as it does to staff. Contracts set out security expectations, incident notification and what happens to data when the relationship ends. Once a year, the business and each supplier review the access together. A [digital systems audit](/services/digital-systems-audit/) is a practical way to establish the starting point.

## Practical next actions

1. **List every outside party with access.** Include IT support, software resellers, developers, payroll bureaux, marketing agencies and hosting providers.
2. **Record what each one can reach.** For each supplier, note the systems, the role and whether the login is shared or named.
3. **Cut access to the contract scope.** Remove rights to systems the supplier does not support and replace top-level administrator roles with narrower ones where the platform allows.
4. **End shared supplier logins.** Ask for a named account per technician, with multi-factor authentication switched on.
5. **Make remote access on demand.** Replace always-on remote tools with sessions your staff approve, and keep the session logs.
6. **Put security terms in writing.** Where suppliers handle personal information, make sure the contract covers safeguards and immediate notification of any compromise.

Trusting a supplier and limiting what its accounts can reach are not in conflict. The narrower each supplier's access, the smaller the bill when any one of them has a bad day.
