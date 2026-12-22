---
hub: patterns
record_id: PAT-195
slug: when-new-roles-expose-weak-access-and-permission-processes
title: When New Roles Expose Weak Access and Permission Processes
description: Creating a role or promoting someone often ends with copied logins and access nobody can explain. Here is why new and changed roles reveal missing access design, and how to define role access properly.
lead: Creating a role or promoting someone often ends with copied logins and access nobody can explain. Here is why new and changed roles reveal missing access design, and how to define role access properly.
category: People Operations & Internal Service
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: People Operations & Internal Service
pattern_family: People Operations & Internal Service
observable_condition: A newly created role or a promoted employee waits days for access, then receives a copy of a colleague's permissions and keeps old access after the move.
primary_identification: Undesigned role access: roles are not defined in terms of systems, data and approval rights, so new roles are set up by copying accounts and moves accumulate access.
commercial_value_dimensions: Productive time of new and promoted staff, data protection risk, client trust and audit effort
sources:
  - What is entitlement management? - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-overview
  - least privilege - Glossary - CSRC | https://csrc.nist.gov/glossary/term/least_privilege
related:
  - The Operational Risk of Poor Offboarding | /patterns/the-operational-risk-of-poor-offboarding/
  - When People Processes Depend on One Person's HR Knowledge | /patterns/when-people-processes-depend-on-one-persons-hr-knowledge/
  - Why Organisational Growth Multiplies People-Operations Work | /patterns/why-organisational-growth-multiplies-people-operations-work/
summary: Creating a role or promoting someone often ends with copied logins and access nobody can explain. Here is why new and changed roles reveal missing access design, and how to define role access properly.
layout: plain
---
## Observable condition

A Gqeberha engineering consultancy creates its first project controls role. The new hire is experienced and starts on a Monday. By Wednesday she still cannot see the project cost reports, the planning tool or the shared folders for two major clients. IT asks which access she needs. Her manager is not sure, because nobody has held this job before. Someone suggests copying the access of a senior engineer, since that person can see most things.

A few months later the same happens when a site coordinator is promoted to contracts administrator. He gains new access by request, one system at a time, and keeps everything from his old role as well.

Nobody considers this a problem until an audit, a client questionnaire or a data incident asks a simple question: why can this person see that?

## Realisation

The realisation is that new and changed roles test something the business rarely designs: what access each job actually needs. Existing staff mask the gap, because their access built up gradually over years. A new role has no history to inherit, so the business has to decide on the spot, and the quickest decision is usually to copy someone else.

Copying access feels helpful, but it hands the new person whatever the other employee has collected, including access they no longer need. Each promotion or new role repeats the shortcut, and access drifts further away from the work people do.

**Realisation prompt:** think of the last role you created or the last promotion you approved. How was the access decided, and who could explain today why that person has each permission?

## Identification

This is a pattern of undesigned role access. The visible symptom is new starters and promoted staff waiting for access, followed by people holding more access than their job needs. The common assumption is that access is an IT task handled on request. The structural cause is that roles are not defined in terms of the systems, data and permissions they require, so every new role becomes an improvised negotiation and every change accumulates access.

A related pattern sits close to this one. [Why permissions managed by hand stop working as the team grows](/patterns/why-permissions-managed-by-hand-stop-working-as-the-team-grows/) covers the general difficulty of manual permission management. This article is narrower: it looks at what happens at the moment a role is created or changed, and why that moment exposes the missing design.

## Diagnosis

- **Roles are described in job terms only.** The job description lists duties but not the systems, folders and approval rights the duties require.
- **Access is granted by example.** "Give her what he has" becomes the default for any role nobody has defined.
- **Moves add but never remove.** A promotion triggers requests for new access, but nobody asks what should be taken away.
- **Requests go to the wrong person.** IT receives the request but cannot judge whether it is appropriate; the system owner who could judge is not asked.
- **Access is never reviewed.** Once granted, permissions stay until someone leaves.

## Commercial impact

The commercial value at stake is productive time for new and promoted staff, data protection risk, client trust and the cost of audits and incidents.

Lost time comes first. A skilled hire who cannot reach the tools for a role is paid to wait, and the manager spends time chasing access instead of training.

Risk follows. The principle of least privilege, as [defined in NIST's glossary](https://csrc.nist.gov/glossary/term/least_privilege), restricts users' access privileges to the minimum necessary for their assigned tasks. Copied and accumulated access is the opposite: people can see and change data unrelated to their work, which widens the impact of a mistake, a compromised account or a dispute.

Client confidence is affected. Larger clients increasingly ask suppliers who can access their information. A business that cannot answer quickly looks less trustworthy.

Audits take longer. Explaining access that was never designed means reconstructing decisions from memory and old emails.

## Common misidentification

The usual misreading is that IT is slow. IT is often waiting for a decision only the business can make.

Another is that tighter access will slow people down. Well-designed role access tends to speed up starts and promotions, because the decision has been made before the person arrives.

A third is to treat this as a once-off clean-up. Without role design, a clean-up drifts back within a year.

## Possibility

The possibility is a business where each role has a defined access bundle: the groups, applications, folders and approval rights it needs. A new hire in that role receives the bundle on day one. A move to a different role swaps one bundle for another, removing what is no longer needed. Unusual requests go to the owner of the resource, are time-limited where appropriate and are reviewed periodically.

This is how identity platforms approach the problem. [Microsoft's entitlement management overview](https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-overview) describes access packages that bundle the resources a person needs for a task or role, with policies that define who may request them, who approves, when access expires and how access is reviewed. It also notes that access can be assigned automatically from properties such as department and removed when those properties change. Smaller businesses can apply the same thinking with a spreadsheet of roles and resources before they choose a tool.

## Intervention

Begin with the roles that change most often or carry the most sensitive access: finance, payroll, project controls, sales management and administrators.

For each, list the systems, folders, data and approval rights it needs. Ask the owner of each system to confirm the list, rather than relying on IT to guess.

Agree a rule for moves: when someone changes role, the old bundle is removed unless a named owner asks for something to be kept for a fixed period.

Route unusual requests to the resource owner with a reason and an end date. Review the access held by sensitive roles every quarter or half-year.

Finally, stop granting access by copying another person's account. Make the role bundle the only starting point.

## Practical next actions

1. Pick five sensitive or frequently filled roles and write down the access each needs.
2. Have each system owner confirm the access list for their system.
3. Ban copying another user's access as the method for setting up a new or changed role.
4. Make every promotion and transfer trigger a removal check as well as new access.
5. Set an expiry date on any access granted outside a role bundle.
6. Review sensitive role access on a fixed schedule and record the outcome.

## Common questions

### Why is copying a colleague's access a problem?

The colleague's access reflects their history, not the new role. Copying it passes on permissions the new person does not need and makes it hard to explain later why they have them.

### Who should decide what access a role needs?

The manager defines the work and the owner of each system confirms what access that work requires. IT then applies the decision rather than making it.

### Is role-based access only for large companies?

No. A small business with ten roles can define access bundles in a simple table. The benefit is faster starts and fewer questions when a client or auditor asks who can see what.

## Diagnostic questions

- How long did the last new or promoted employee wait for the access their job needed?
- For your most sensitive system, can you explain why each current user has access?
- What access did your last promoted employee lose when they changed role?
- Who approves unusual access requests, and do those approvals expire?

## Bottom line

New roles and promotions expose a gap that existing staff hide: the business has not defined what access each job requires. Copying and accumulating access is quick but costly in risk and trust. Designing role access bundles turns a negotiation into a routine step and keeps access aligned with the work.

## Article summary

If each new role or promotion starts with a scramble for logins and ends with someone holding more access than they need, the issue is undesigned role access rather than slow IT. Defining access by role protects productive time, client trust and data security. [Explore our solutions](/solutions/), or [start a conversation](/contact/) so we can examine how access is decided in your business. For related reading, visit the [security, access and compliance topic page](/topics/security-access-and-compliance/) or learn about our [digital systems audit](/services/digital-systems-audit/).
