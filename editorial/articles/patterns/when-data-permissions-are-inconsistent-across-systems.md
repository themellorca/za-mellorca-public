---
hub: patterns
record_id: PAT-245
slug: when-data-permissions-are-inconsistent-across-systems
title: When Data Permissions Are Inconsistent Across Systems
description: Salaries are locked down in payroll but sit in an open shared folder; customer balances are restricted in accounting while anyone can export the contact list elsewhere. Gaps between systems undo the controls within them.
lead: Salaries are locked down in payroll but sit in an open shared folder; customer balances are restricted in accounting while anyone can export the contact list elsewhere. Gaps between systems undo the controls within them.
category: Data Quality, Ownership & Governance
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Data Quality, Ownership & Governance
pattern_family: Data Quality, Ownership & Governance
observable_condition: The same sensitive information is restricted in its home system but visible to many more people through exports, shared folders or other applications.
primary_identification: Inconsistent access across systems: permissions are designed per application rather than per role and data type, with no cross-system view or review.
commercial_value_dimensions: Risk, compliance, staff trust and operational control
sources:
  - least privilege - Glossary - CSRC | https://csrc.nist.gov/glossary/term/least_privilege
  - What are access reviews? - Microsoft Entra - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
related:
  - When nobody knows which system holds the correct data | /patterns/when-nobody-knows-which-system-holds-the-correct-data/
  - The Pattern Behind Conflicting Customer Records | /patterns/the-pattern-behind-conflicting-customer-records/
  - Why Integration Can Spread Bad Data Faster | /patterns/why-integration-can-spread-bad-data-faster/
summary: Salaries are locked down in payroll but sit in an open shared folder; customer balances are restricted in accounting while anyone can export the contact list elsewhere. Gaps between systems undo the controls within them.
layout: plain
---
## Observable condition

A fleet maintenance and logistics business in Mbombela with about eighty staff runs payroll in one package, job cards in a workshop system, customer accounts in an accounting package and shared files in a cloud drive. In the payroll package, salary details are carefully restricted to the owner and the payroll officer. In the workshop system, technicians can see only their own jobs.

Yet every month the payroll officer exports a salary summary to the shared drive so the financial manager can prepare the management pack. That folder is open to all supervisors. The workshop system lets any user export the full customer list with contact details, even though the accounting package restricts customer balances to the finance team. A supervisor who was moved out of the stores team still has stock-adjustment rights in the inventory module, because nobody thought to change them there.

Each system, viewed alone, seems reasonably controlled. Taken together, the same information is locked in one place and open in another.

## Realisation

The realisation is that access to data is only as strong as the weakest place that data appears. Businesses tend to set permissions system by system, usually when each tool is introduced, by whoever implemented it. Nobody steps back to ask whether a given piece of information, or a given role, is treated the same way across all of them.

The result is not a single obvious gap. It is a set of quiet inconsistencies that only become visible when something goes wrong.

**Realisation prompt:** take one sensitive data set, such as salaries or customer contact details, and list every system, export and shared folder where it can be seen. Compare who can see it in each place.

## Identification

This is a pattern of inconsistent access across systems. The visible symptom is information that is restricted in its home system but freely available through exports, shared folders or other tools. The common assumption is that each system's permissions are adequate. The structural cause is that access is designed per application rather than per role and per type of data, so there is no single view of who should see what, and no way to check that every system agrees.

It is related to [why permissions managed by hand stop working as the team grows](/patterns/why-permissions-managed-by-hand-stop-working-as-the-team-grows/), which focuses on the volume of access requests as headcount rises. This pattern concerns consistency: the same role or data set being treated differently from one system to the next, whatever the size of the team.

## Diagnosis

- **Permissions set at implementation.** Each system's roles were configured by whoever installed it, with their own assumptions.
- **No common role definitions.** "Supervisor" or "finance" means different things in each tool.
- **Exports escape controls.** Data restricted inside an application is exported to spreadsheets and folders that have looser access.
- **Role changes update one system.** When someone moves team, access is changed in the main system but left behind in others.
- **Nobody reviews across systems.** Any reviews that happen are done per application, never comparing one with another.

## Commercial impact

The commercial value at stake is risk, trust, compliance and operational control.

Risk rises because sensitive information can be reached through its least-protected copy. Salary details in an open folder, or a customer list exportable by any user, expose the business regardless of how well the main system is configured.

Trust suffers internally when staff discover they can see colleagues' pay, or that someone who left their team can still change their records.

Compliance is harder to show. [Section 19 of POPIA](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/) requires a responsible party to secure the integrity and confidentiality of personal information through appropriate, reasonable technical and organisational measures, including identifying foreseeable risks and regularly verifying that safeguards are effective. A safeguard in one system does not help if the same information is open elsewhere.

Operational control weakens when people retain edit rights they no longer need, such as stock adjustments or price changes, which can produce errors that are hard to trace.

## Common misidentification

The usual misreading is that the business needs stricter passwords or a new security product. The weakness is in how access is designed, not in how people log in.

A second is to tighten permissions in the main system only. That can push more people towards exports and shared copies, widening the gap.

A third is to treat it as an IT task. Deciding who should see salaries or customer balances is a business decision that IT can implement but should not make alone.

## Possibility

The possibility is one simple access model that applies across every system: a small set of business roles, a list of sensitive data types, and a clear statement of which roles may see or change each type. Every system, folder and export is then configured to match.

The guiding principle is long established. NIST's glossary defines [least privilege](https://csrc.nist.gov/glossary/term/least_privilege) as limiting users' access rights to the minimum necessary to accomplish assigned tasks. Keeping that true over time needs regular review. Microsoft's overview of [access reviews in Microsoft Entra](https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview) notes that excessive access rights can lead to compromises and to audit findings, and describes recurring reviews in which resource owners confirm who still needs access. Similar periodic checks can be run manually for systems outside any single identity platform.

## Intervention

Start with the data, not the systems. List the five or six types of information that would cause the most harm if seen or changed by the wrong person, such as pay, personal records, customer contact details, pricing and banking details.

Define a short set of roles and decide, for each data type, which roles may see it and which may change it. Then go system by system, including shared drives and routine exports, and record who actually has access today. The differences are your work list.

Fix the largest gaps first, change exports so they land in restricted locations, and add a cross-system access check to the process for role changes and departures. Repeat the comparison at a set interval.

## Practical next actions

1. List the most sensitive types of data your business holds and every place each one appears, including exports and shared folders.
2. Define a small set of business roles and agree which roles may view or change each data type.
3. Compare actual access in every system against that agreement and record the differences.
4. Move routine exports of sensitive data into folders restricted to the same roles as the source system.
5. Add every system to the checklist used when someone changes role or leaves.
6. Repeat the cross-system comparison at least twice a year, with each data owner signing off.

## Common questions

### Do we need a single sign-on system to fix this?

Not necessarily. Single sign-on helps, but the core fix is an agreed access model and a regular comparison across systems. That can start with a spreadsheet and a few hours of review.

### Which systems should we check first?

Start wherever your most sensitive data is exported or copied, usually shared drives and spreadsheets. These are often less protected than the systems the data came from.

### Who should decide who sees what?

The owner of each data type, such as the financial manager for pay or the sales manager for customer details, should decide. IT or a service provider then configures the systems to match.

## Diagnostic questions

- Is salary information visible to more people in a shared folder than in your payroll system?
- Can users export full customer lists from any system, and who can see those exports?
- When someone changes role, how many systems are updated, and who checks?
- Does "supervisor" or "manager" mean the same level of access in every tool you use?
- When did anyone last compare access across systems rather than within one?

## Bottom line

Strong permissions in one system mean little if the same data is open in another. A single, business-owned view of who should see and change each type of information, applied to every system and export, closes the gaps that per-system configuration leaves behind.

## Article summary

If sensitive information is tightly controlled in its home system but freely available in exports, folders or other tools, access is being managed system by system rather than by role and data type. A shared access model and regular cross-system reviews reduce risk, support POPIA obligations and protect staff trust. Our page on [security, access and compliance](/topics/security-access-and-compliance/) and our [managed digital operations](/services/managed-digital-operations/) service explain how we help keep access consistent. If this sounds familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) about who can see what in your business.
