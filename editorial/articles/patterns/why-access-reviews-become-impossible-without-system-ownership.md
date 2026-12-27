---
hub: patterns
record_id: PAT-373
slug: why-access-reviews-become-impossible-without-system-ownership
title: Why Access Reviews Become Impossible Without System Ownership
description: When every system has an administrator but nobody owns it, quarterly access checks get rubber-stamped or abandoned. Why ownership has to come before the review, and how to set it up.
lead: When every system has an administrator but nobody owns it, quarterly access checks get rubber-stamped or abandoned. Why ownership has to come before the review, and how to set it up.
category: Security, Access & Operational Risk
published_date: 2026-12-27
updated_date: 2026-12-27
eyebrow: Security, Access & Operational Risk
pattern_family: Security, Access & Operational Risk
observable_condition: Quarterly access reviews produce exported user lists that nobody can confirm, so spreadsheets come back fully approved or blank and the review is recorded as complete without any access changing.
primary_identification: Ownerless access reviews: systems have technical administrators but no accountable business owner and no description of which roles need which access, so there is nobody able to make review decisions.
commercial_value_dimensions: Governance accuracy, client and partner assurance, fraud and data risk, and administrative time
sources:
  - Plan a Microsoft Entra access reviews deployment - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/deploy-access-reviews
  - What are access reviews? - Microsoft Entra - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview
related:
  - When Operational Workarounds Create Security Exposure | /patterns/when-operational-workarounds-create-security-exposure/
  - The Risk of Automating a Process With Excessive Permissions | /patterns/the-risk-of-automating-a-process-with-excessive-permissions/
  - Why Sensitive Data Travels Through Unnecessary Channels | /patterns/why-sensitive-data-travels-through-unnecessary-channels/
summary: When every system has an administrator but nobody owns it, quarterly access checks get rubber-stamped or abandoned. Why ownership has to come before the review, and how to set it up.
layout: plain
---
## Observable condition

A Durban insurance brokerage has promised a key underwriting partner that it reviews system access every quarter. When the quarter ends, the office manager asks the outsourced IT provider for user lists. Lists arrive from fourteen systems: email, the policy administration platform, the accounting package, two insurer portals, the document store, a quoting tool and several smaller services.

Then the real question arrives. Who confirms that the thirty-seven people with access to the policy platform should all have it? The IT provider can see who has an account but does not know what each person's job requires. The department heads reply that "IT manages access". The quoting tool was set up by a partner who retired two years ago, and nobody claims it. One insurer portal is administered by a broker who is on leave.

A spreadsheet goes round. Half the tabs come back with "all approved". Three come back blank. The office manager records the review as complete. No access has changed.

## Realisation

An access review is a decision: this person should keep this access, that person should lose it. A decision needs someone who is entitled to make it and who knows enough to make it well. Without a named owner for each system who understands what correct access looks like, the review has nobody to answer to, and it collapses into paperwork.

The difficulty is not the spreadsheet, the frequency or the tool. It is that the business has administrators for its systems but not owners.

**Realisation prompt:** for your five most important systems, write down the person who would sign that the current list of users is correct, then ask yourself whether that person would actually know.

## Identification

This is a pattern of ownerless access reviews. The visible symptom is reviews that are late, rubber-stamped or never finished. The common assumption is that the review method is wrong and needs better software or more discipline. The structural cause is that systems have technical administrators but no business owner who is accountable for who should have access, and no definition of which roles need which permissions.

The mechanics of the review itself are covered in the discovery note on [access reviews run on spreadsheets and email attestations](/discovery/access-reviews-run-on-spreadsheets-and-email-attestations/). This pattern sits one step earlier. Even a well-run review method cannot work if nobody owns the system being reviewed. The broader case for named owners is set out in the Insight on [why software ownership needs to be explicit](/insights/why-software-ownership-needs-to-be-explicit/); here the focus is on what that absence does to access control specifically.

## Diagnosis

- **Administration is mistaken for ownership.** The IT provider can add and remove accounts, so it is assumed to be responsible for them. But it cannot judge whether a claims assistant still needs the accounting package.
- **Owners exist for contracts, not for access.** Someone signed the subscription and approves the invoice. That person is rarely asked, and rarely sees themselves as responsible for who logs in.
- **Nobody has defined what correct looks like.** Without a simple description of which roles need which access, a reviewer has nothing to compare the list against and defaults to approving everything.
- **Ownership leaves with people.** When the person who set up a system leaves or retires, the system stays and the knowledge of who should use it goes.
- **Tools assume an owner already exists.** Review features route decisions to owners. If none is recorded, the review either has no reviewer or falls back to IT.

Vendor guidance is explicit about this dependency. Microsoft's [planning guide for access reviews](https://learn.microsoft.com/en-us/entra/id-governance/deploy-access-reviews) says group owners review membership because they are best qualified to know who needs access, notes that applications do not necessarily have an owner, and recommends business policies that ensure clear ownership and accountability for regular review. Its [overview of access reviews](https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview) adds that organisations have to proactively engage resource owners to make sure they regularly review who has access. The technology can send the review; it cannot supply the person who knows the answer.

## Commercial impact

The commercial value at stake is governance accuracy, client and partner assurance, fraud and data risk, and the staff time spent on reviews that change nothing.

Assurance is the most immediate exposure. A review recorded as complete when nobody actually checked anything is a statement the business cannot stand behind if a partner, auditor or insurer asks for evidence. Discovering that during a dispute or an incident is far more damaging than discovering it in a planning meeting.

The risk is also concrete. Access that nobody reviews tends to accumulate: people who changed roles keep old permissions, former staff and contractors keep accounts in systems outside the main directory, and shared portal logins persist. Each of these is a route to client data or to payment fraud.

Finally, there is the hidden labour. Every quarter, someone spends days exporting lists, chasing replies and filing spreadsheets, and the business gets almost nothing in return.

## Common misidentification

The usual response is to buy a review tool. Automated reviews are useful, but they route decisions to owners, so they expose the ownership gap rather than solving it.

Another response is to ask IT to do the review more carefully. IT can check for obvious problems, such as accounts that have not signed in for months, but it cannot decide what each role needs.

A third is to review more often. More frequent reviews with no owners simply produce more rubber stamps.

## Possibility

In a better state, every system that holds client, financial or operational data has a named business owner, a backup and a technical administrator, recorded in one place. Each owner has a short description of which roles need which level of access. Reviews go to owners with useful facts, such as last sign-in dates, and their decisions are applied. High-risk systems are reviewed more often than low-risk ones. When an owner leaves, ownership is reassigned as part of the handover, in the same way that their equipment is returned.

## Intervention

Do not start with the review. Start with the ownership register, because once owners exist and know what correct looks like, the review becomes a short, meaningful exercise.

## Practical next actions

1. **List the systems that matter.** Include portals and cloud services outside the main directory, not just the ones IT administers centrally.
2. **Name a business owner and a backup for each.** Choose the person who depends on the system's output and can judge who needs it, not the person who can technically change accounts.
3. **Write a one-page access description per system.** Record which roles need access and at what level, so reviewers have something to compare against.
4. **Rank systems by sensitivity.** Review those holding client or payment data more often than low-risk tools.
5. **Run the next review through owners.** Give each owner the list with last sign-in dates, ask for keep or remove decisions, and make sure removals are actually carried out.
6. **Tie ownership to staff changes.** Add system ownership to the leaver and role-change checklists so it never lapses silently.

## Common questions

### Can our IT provider be the owner of a system?

Your IT provider can be the technical administrator, and that role matters. But the owner should be someone inside the business who understands the work and can say who needs access and why, because that judgement depends on knowing people's jobs.

### What should a system owner actually check during a review?

Whether each person on the list still needs access, whether their level of access matches their role, and whether any shared, external or inactive accounts remain. Each decision should end in keep or remove, not a blanket approval.

### What happens to ownership when the owner leaves?

It should be handed to the named backup or a new owner as part of the leaving process. If ownership is not reassigned deliberately, the system quietly becomes ownerless again and the next review stalls.

## Diagnostic questions

- For each important system, who is the business owner, and does that person know they are?
- Could each owner explain which roles need access to their system and why?
- How many access reviews in the past year resulted in access actually being removed?
- Which systems were set up by someone who has since left the business?
- Do your reviews include portals and services outside your main sign-in directory?

## Article summary

Access reviews become impossible when systems have administrators but no business owners. Without someone who is accountable for a system and knows which roles need which access, reviews are rubber-stamped or abandoned, and access quietly accumulates. Building an ownership register with access descriptions first turns the review into a short exercise that actually changes access. An independent [digital systems audit](/services/digital-systems-audit/) is one way to establish who owns what, and further reading is gathered under [security, access and compliance](/topics/security-access-and-compliance/). If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine who owns your systems and how access is reviewed and how Mellorca may be able to help.
