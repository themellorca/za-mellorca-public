---
hub: patterns
record_id: PAT-363
slug: when-nobody-owns-third-party-access
title: When Nobody Owns Third-Party Access
description: Accountants, developers, vendors and agencies can reach company systems, yet responsibility is split between the requester, IT and whoever signed the contract. Naming one owner per supplier closes the gap.
lead: Accountants, developers, vendors and agencies can reach company systems, yet responsibility is split between the requester, IT and whoever signed the contract. Naming one owner per supplier closes the gap.
category: Security, Access & Operational Risk
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Security, Access & Operational Risk
pattern_family: Security, Access & Operational Risk
observable_condition: Several outside parties can sign in to systems or receive company data, each set up by a different person, and nobody can produce a complete list when a client or incident demands one.
primary_identification: Unowned third-party access: accountability is split between the requesting manager, IT and the contract holder, so no one is responsible for scope, review and removal across the relationship lifecycle.
commercial_value_dimensions: Resilience, governance, continuity, financial and reputational risk, and sales cycle speed
sources:
  - I. Understand the risks | https://www.ncsc.gov.uk/collection/supply-chain-security/principles-supply-chain-security/understand-the-risks
  - Supply chain security | https://www.ncsc.gov.uk/collection/10-steps/supply-chain-security
  - Section 21 Security measures regarding information processed by operator - POPIA | https://popia.co.za/section-21-security-measures-regarding-information-processed-by-operator/
related:
  - When Convenience Creates Persistent Risk | /patterns/when-temporary-convenience-becomes-permanent-risk/
  - Why Offboarding Is a Security Workflow, Not an HR Checklist | /patterns/why-offboarding-is-a-security-workflow-not-an-hr-checklist/
  - Why Security Visibility Must Extend Across Integrations | /patterns/why-security-visibility-must-extend-across-integrations/
summary: Accountants, developers, vendors and agencies can reach company systems, yet responsibility is split between the requester, IT and whoever signed the contract. Naming one owner per supplier closes the gap.
layout: plain
---
## Observable condition

A Durban freight forwarding business works with around a dozen outside parties who can reach its systems or its data. The external accountants sign in to the finance package at month-end. A freelance developer maintains the customs integration and holds an administrator account on the server it runs on. The telephone system vendor connects remotely whenever calls start dropping. A payroll bureau receives the employee file every month, and a marketing agency can publish to the website and export the customer mailing list.

Each arrangement was set up by a different person at a different time: the financial manager, the operations director, the office manager and an IT contractor who has since moved on. When a large prospective client sends a supplier security questionnaire asking which third parties can access customer information, nobody can answer with confidence. IT says the business units asked for the access. The business units say IT created the accounts. Finance holds the contracts but has never seen who has a login. The questionnaire sits unanswered for three weeks while the deal waits.

## Realisation

The realisation is that third-party access is rarely missing a technical control. It is missing an owner. Every outside connection touches at least three parts of the business: the manager who wants the work done, the person who creates the account and the person who signs the contract. Each assumes one of the others is keeping track. The result is access that nobody approved as a whole, nobody reviews and nobody can describe end to end.

The UK's National Cyber Security Centre puts knowing your suppliers near the start of its [supply chain security principles](https://www.ncsc.gov.uk/collection/supply-chain-security/principles-supply-chain-security/understand-the-risks), including understanding what physical and logical access suppliers have to your systems, premises and information, and how you will control it. That cannot happen if the question has no home inside the business.

**Realisation prompt:** pick one outside party that can sign in to your systems and ask who would be phoned at midnight if that account were misused. If several names come back, or none, the access has no owner.

## Identification

This is a pattern of unowned third-party access. The visible symptom is that nobody can produce a complete, current list of who outside the business can reach what. The common assumption is that IT owns it because IT creates the accounts. The structural cause is that accountability for each outside relationship is split across the sponsor, the administrator and the contract holder, and none of them is responsible for the full lifecycle from first request to final removal.

This differs from the problem of [vendor access that remains after the work is complete](/impact/vendors-access-systems-after-work-complete-forgotten-third-party-access-security-cost/), which is about forgotten accounts at the end of an engagement. Unowned access starts much earlier: at the moment access is granted without anyone being named to answer for it while the relationship is live.

## Diagnosis

- **Access granted by whoever needed the work.** A manager under pressure asks for a login for the vendor, and the request is fulfilled without a scope, an end date or a recorded reason.
- **Contracts silent on access.** Agreements cover price and service levels but say nothing about which systems the supplier may use, how incidents are reported or what happens to data at the end.
- **Generic vendor accounts.** One login such as "support" is shared by everyone at the supplier, so nobody knows which individual acted.
- **Remote tools left open.** Remote support software installed for a single call stays running and reachable for months.
- **Data sent rather than accessed.** Files emailed to a bureau or agency are not seen as third-party access at all, so they never appear on any list.
- **Invisible sub-contractors.** The supplier passes the work, and the credentials, to someone the business has never heard of.

## Commercial impact

The commercial value at stake is resilience, governance, continuity and financial and reputational risk. When an outside party's account is compromised, the first hours matter. A business that cannot say quickly which suppliers can reach which systems loses time working out what to switch off, and may cut off the wrong connection and stop its own operations.

Governance is weaker than it looks. Under South Africa's data protection law, [section 21 of POPIA](https://popia.co.za/section-21-security-measures-regarding-information-processed-by-operator/) requires a business that has an operator process personal information on its behalf to ensure, through a written contract, that the operator maintains appropriate security measures, and requires the operator to report suspected unauthorised access immediately. If nobody owns the relationship, nobody checks that such a contract exists or that its terms are being met.

Sales slow down. Larger clients increasingly ask suppliers to describe their own third parties, and every unanswered questionnaire delays revenue. Continuity suffers too: when the one manager who set up a vendor arrangement leaves, the knowledge of what that vendor can do leaves with them.

## Common misidentification

The first misreading is that this is purely an IT task. IT can create and remove accounts, but it cannot decide whether a marketing agency still needs the mailing list. That judgement belongs to the business.

The second is that a tool will solve it. Access management software helps, but without named owners it simply records unowned access more neatly.

The third is a one-off clean-up. Removing old vendor accounts is useful, but if new access is still granted without an owner, the list fills up again within a year.

## Possibility

The possibility is that every outside connection has a named internal owner, usually the manager whose work depends on it. That owner answers for why the access exists, what it covers, when it is reviewed and when it ends. IT carries out the changes, and finance links the access to a contract. Responsibility is split by task, but accountability sits with one person per supplier.

The NCSC's guidance on [supply chain security](https://www.ncsc.gov.uk/collection/10-steps/supply-chain-security) describes the practical pieces: keep a list of suppliers ranked by risk, agree which security responsibilities sit with each side, include incident management and reporting requirements in contracts, and set out how information is returned and deleted when a contract ends. Owners make those pieces happen. This is part of the wider discipline covered under [security, access and compliance](/topics/security-access-and-compliance/).

## Intervention

Start with a third-party access register. For each outside party, record what it can reach, how it connects, which accounts it uses, what data it receives by file or email and which contract covers it. Include remote support tools and recurring file transfers, not only logins.

Assign one internal owner to each entry. Give each owner a short, fixed set of duties: confirm the access is still needed, confirm its scope, and request removal when the work ends.

Set rules for new access. No outside account is created without a named owner, a defined scope and a review or end date. Replace generic vendor logins with named individual accounts and turn on a second sign-in step for them.

Update contracts as they renew to cover access scope, incident reporting, sub-contracting and data return. Review the register every quarter with the owners. A [digital systems audit](/services/digital-systems-audit/) is a practical way to build the first version of the register if the current picture is unclear.

## Practical next actions

1. List every outside party that can sign in to your systems or receives your data by file or email.
2. Name one internal owner for each and confirm they accept the role.
3. Record the scope, connection method and contract for each entry.
4. Replace shared vendor logins with named accounts protected by a second sign-in step.
5. Require an owner, scope and end date before any new outside access is created.
6. Review the register quarterly and remove access that no owner will vouch for.

## Common questions

### Who should own third-party access, IT or the business?

The business manager whose work depends on the supplier should own the decision, because they know whether the access is still needed. IT should carry out the changes and keep the technical record accurate.

### Does sending files to a bureau count as third-party access?

Yes. If an outside party receives your personal or commercial information regularly, it belongs on the register even if it never signs in to your systems.

### How often should third-party access be reviewed?

A quarterly review with each owner suits most small and mid-sized businesses. High-risk suppliers, such as those with administrator access, deserve closer attention when their work changes.

## Diagnostic questions

- Can you produce, today, a list of every outside party that can reach your systems?
- For each supplier with access, who inside the business answers for it?
- Which vendors use a shared or generic login?
- Do your supplier contracts say how security incidents are reported to you?
- Which remote support tools are installed and reachable right now?

## Article summary

When outside parties can reach your systems but nobody inside the business answers for that access, risk accumulates quietly until an incident, a client questionnaire or a departing manager exposes it. Naming an owner for each connection, recording its scope and reviewing it regularly turns a scattered set of arrangements into something the business can explain and control. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where third-party access sits in your operations and how Mellorca may be able to help.
