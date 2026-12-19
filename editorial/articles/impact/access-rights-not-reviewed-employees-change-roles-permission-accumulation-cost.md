---
hub: impact
record_id: CPS-141
slug: access-rights-not-reviewed-employees-change-roles-permission-accumulation-cost
title: Access That Follows Staff Between Roles: The Cost of Permissions Piling Up
description: When staff are promoted, transferred or moved between teams, new access is added but old access rarely goes. Over time, long-serving employees can reach far more than any single job requires.
lead: When staff are promoted, transferred or moved between teams, new access is added but old access rarely goes. Over time, long-serving employees can reach far more than any single job requires.
category: Information Security
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Information Security
commercial_domain: Information Security
primary_pain: Employees who change roles keep the access from their previous jobs because role changes never trigger a review of what should be removed
primary_cost_mechanism: Segregation-of-duties failures and payment fraud exposure, extra audit testing and findings, larger impact when a long-serving account is compromised, and POPIA safeguard gaps
sources:
  - What are access reviews? - Microsoft Entra - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview
  - Identity and access management | https://www.ncsc.gov.uk/collection/10-steps/identity-and-access-management
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
related:
  - Suppliers With Broad System Access: The Cost When One of Them Is Breached | /impact/third-party-suppliers-broad-access-business-systems-supplier-security-exposure-cost/
  - No Clear Way to Report a Suspicious Email: The Cost of Slower Detection | /impact/no-process-reporting-suspicious-emails-security-incidents-slower-detection-damage-cost/
  - One Click, Real Rands: What Weak Phishing Awareness Costs a Business | /impact/employees-clicking-fraudulent-links-weak-security-awareness-phishing-fraud-interruption-cost/
summary: When staff are promoted, transferred or moved between teams, new access is added but old access rarely goes. Over time, long-serving employees can reach far more than any single job requires.
layout: plain
---
## Promoted, but still doing the old job on paper

A bookkeeper at a Johannesburg engineering firm was promoted to run procurement. The bookkeeper kept the existing login to the accounting system, including the right to capture and release supplier payments, because the finance team was short-staffed and help was still needed during the handover. New rights were added in the purchasing system to raise and approve orders. Eighteen months later, an external auditor noticed that one person could create a supplier, approve an order to that supplier, capture the invoice and release the payment. Nothing improper had happened. But the auditor had to treat every payment that login had touched as unverified, and the firm paid for two extra weeks of audit work to test them.

This is the typical shape of the problem. Joiners get set up because they cannot work without access. Leavers usually get switched off, eventually. Movers, the people who change role, team or branch, are the group whose access almost nobody revisits.

## How permissions pile up

Every role change is handled as an addition. The employee needs access to new systems, so someone adds it. Nobody asks what should be taken away, because removing access feels risky: the person might still need it for a few weeks, and nobody wants to be the reason work stops. The old rights stay. After several moves, a long-serving employee can hold the combined access of every job they have ever done.

Microsoft's own documentation on [access reviews in Microsoft Entra](https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview) frames the problem in exactly these terms, asking how a business makes sure that when people move teams their old access is removed. It notes that excessive access rights can lead to compromises and can also lead to audit findings, because they indicate a lack of control over access. The UK National Cyber Security Centre's guidance on [identity and access management](https://www.ncsc.gov.uk/collection/10-steps/identity-and-access-management) recommends a joiners, movers and leavers policy, so that access is changed when someone changes role, and regular reviews of accounts for unnecessary privileges.

## Symptoms worth looking for

- Long-serving employees who can open almost every folder and system in the business.
- Staff in sales or operations who can still see payroll or finance data from an earlier role.
- Branch managers who moved branches but can still approve transactions at their old site.
- Temporary rights given to cover a colleague's leave that were never removed.
- Nobody able to say, without checking several systems, what a given employee can currently access.

## How accumulated access becomes money

The examples below are illustrative.

### Segregation-of-duties failures

The most expensive result is an employee who, through a series of moves, ends up able to complete a sensitive transaction from start to finish without anyone else being involved. In finance, that means creating a supplier, approving a purchase and releasing payment. Even when the person is honest, the business has lost a control it believed it had. When the person is not honest, the loss can run for months before it is noticed. Our article on [supplier payments without a clear approval trail](/impact/supplier-payments-without-clear-approval-trail-fraud-audit-cost/) shows how this exposure turns into fraud and audit cost.

### Audit and assurance cost

When auditors find people with conflicting access, they cannot rely on the control and must test more transactions directly. A finding can add days of audit work, management time spent pulling evidence and, in some industries, questions from clients, funders or regulators about whether controls are reliable.

### Larger damage from a single compromised account

An attacker who takes over the login of a long-serving employee inherits every right that employee has gathered. If that person's account can reach finance, HR and customer records, a single phishing email exposes all three. The wider pattern of [employees holding more access than their job requires](/impact/employees-more-system-access-than-job-requires-excess-permissions-cost/) describes the general risk; role changes are one of the main ways it builds up.

### Privacy exposure

Section 19 of the [Protection of Personal Information Act](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/) requires a business to take reasonable technical and organisational measures against unauthorised access to personal information, and to check regularly that its safeguards work. A sales manager who can still browse payroll records two years after leaving HR is hard to reconcile with that obligation.

### A transparent cost model

Suppose a business of 60 staff has about 12 role changes a year, and each mover keeps, on average, access to two systems they no longer need. After three years, around 70 unneeded permissions exist. Cleaning them up in one exercise might take an IT provider and the relevant managers four or five days. Handling each move properly at the time it happens might take 20 minutes. The cleanup is affordable; the risk carried in the meantime is what costs money.

## Why businesses tolerate it

Role changes are rarely recorded as a system event. HR updates the job title, a manager tells IT what the person needs, and that is the end of it. There is no trigger that asks what the person no longer needs. Managers worry about removing access too early, and IT providers will not remove access without instructions. In many businesses, permissions are also granted person by person rather than through roles or groups, which makes it hard to see what a normal role should look like. Weak [connections between HR and other systems](/impact/hr-entering-same-employee-details-into-multiple-systems-duplicate-admin-error-cost/) mean that a role change in one place never reaches the others.

## The commercial trigger point

The trigger is usually an audit finding, an internal investigation into an unexplained transaction, or an insurer asking how access is reviewed. Occasionally it is a dispute with a departing employee, when the business realises how much that person could still see. The best time to fix the process is when a restructure or new system rollout is already planned, because roles are being redefined anyway.

## What better looks like

In a business that handles movers well, a role change recorded by HR automatically creates a task for IT and the old and new managers. Access is granted through role-based groups, so moving someone from one group to another removes the old rights and adds the new ones in one step. Where a person needs old access during a handover, it is given an end date. Every quarter, managers confirm the access of their team members, and conflicting combinations in finance and procurement are checked specifically. Platforms such as Microsoft Entra support recurring reviews of group membership, although some of those features require additional licences.

## Practical next actions

1. **List everyone who changed role in the last two years.** HR or payroll records will show title, department and branch changes.
2. **Compare their access with their current job.** Start with finance, payroll, HR and customer data, where the risk is highest.
3. **Remove what is no longer needed.** Where there is doubt, agree an end date with the manager rather than leaving the access open.
4. **Check for conflicting combinations.** Look specifically for anyone who can both create suppliers and release payments, or both approve and pay.
5. **Make role changes a formal trigger.** Require HR to notify IT and both managers of every move, with a checklist of access to add and remove.
6. **Move to role-based groups.** Grant access by role rather than by person, so that each move is a clean swap.
7. **Schedule quarterly manager reviews.** Ask each manager to confirm their team's access and record the outcome.

Each role change is a moment when access can be put right for the cost of a few minutes. Missed repeatedly, those moments add up to a business where nobody's access matches their job.
