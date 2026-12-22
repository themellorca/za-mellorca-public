---
hub: discovery
record_id: DISC-021
slug: guest-accounts-pile-up-across-collaboration-platforms
title: Guest accounts piling up across Teams, Slack and shared drives
description: Inviting an outsider takes seconds; removing them is nobody's job. How to count guests across collaboration tools, give each a sponsor and clear the stale ones.
lead: Inviting an outsider takes seconds; removing them is nobody's job. How to count guests across collaboration tools, give each a sponsor and clear the stale ones.
category: Identity & Access Lifecycle
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Identity & Access Lifecycle
problem_domain: Identity & Access Lifecycle
problem_owner: Head of IT or collaboration platform owner, with staff sponsors for each guest
budget_owner: Chief information officer or chief operating officer
sources:
  - Monitor and clean up stale guest accounts - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/users/clean-up-stale-guest-accounts
  - Manage guest access with access reviews - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/manage-guest-access-with-access-reviews
  - Understand guest roles in Slack | https://slack.com/help/articles/202518103-Multi-Channel-and-Single-Channel-Guests
  - https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf | https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf
related:
  - Service accounts nobody owns: who answers for the logins your systems use? | /discovery/service-accounts-with-no-business-owner/
  - Admin rights granted over chat: why privileged access needs a request trail | /discovery/privileged-access-granted-through-informal-chat-messages/
  - Leavers keep their accounts when offboarding is a manual checklist | /discovery/leavers-keep-their-accounts-when-offboarding-is-a-manual-checklist/
summary: Inviting an outsider takes seconds; removing them is nobody's job. How to count guests across collaboration tools, give each a sponsor and clear the stale ones.
layout: plain
---
A Cape Town engineering consultancy decides to count the outsiders who can see its work. The Microsoft 365 tenant has just over six hundred guest accounts, against eighty staff. The Slack workspace has another ninety guests. The project management tool, the file-sharing service the design team prefers and the client portal each have their own lists. Many of the names are familiar: client engineers from past projects, a former auditor, freelance draughtspeople, a recruitment agency. Some have not signed in for years. A few have never signed in at all. Nobody invited most of them through IT, and nobody knows which shared channels and folders they can still open.

Guest access is one of the best features of modern collaboration tools. It lets a business work with clients, suppliers and freelancers without emailing files back and forth. Its side effect is that guest accounts are easy to create, rarely removed, and spread across every platform the business uses.

## The problem in plain language

In most collaboration platforms, any member of staff can invite an outsider into a team, channel, shared folder or project board. The invitation takes seconds. Nothing in the process asks how long the guest will need access or who will be responsible for removing it, and the guest's own organisation has no reason to tell you when the person leaves.

So guest accounts pile up. Each platform has its own list, its own settings and its own administrator. IT may manage the main tenant but have no view of the guest lists in tools that departments bought themselves. The business cannot answer simple questions: how many outsiders can see our files, which clients' former staff still have access, and who invited them.

A related article covers [supplier access that survives after engagements end](/discovery/why-supplier-access-survives-after-engagements-end/), which is about removing access at the end of a specific contract. This article is about the overall accumulation of guests across collaboration tools, where most invitations are informal and not tied to any contract at all.

## What the business is actually trying to solve

IT leads and operations managers usually describe this as "we have hundreds of guests and no idea who they are", "a client asked us to confirm their former employees cannot see their documents" or "the auditor asked for a list of external users". The need underneath is a single view of guests across platforms, an owner for each guest, an end date by default and a regular clean-up that does not depend on someone remembering.

## Evidence and system mechanism

Microsoft's guidance on [monitoring and cleaning up stale guest accounts](https://learn.microsoft.com/en-us/entra/identity/users/clean-up-stale-guest-accounts) states the mechanism plainly: as users collaborate with external partners, many guest accounts can be created over time, and when collaboration ends and the users no longer access the tenant, the accounts can become stale. It describes an inactive guest report, based on 90 days of inactivity by default with a configurable threshold, that calculates inactivity from the last sign-in or, for guests who have never signed in, from the date the account was created. It recommends reviews in which guests confirm whether they still need access and a second reviewer makes the final decision, and reviews that disable and later delete guests who have not signed in within a set period.

Microsoft's page on [managing guest access with access reviews](https://learn.microsoft.com/en-us/entra/id-governance/manage-guest-access-with-access-reviews) adds that guests can be asked to review their own access, or that an authorised user such as the group or application owner can review it. It notes that guests who do not respond can also be removed, since they may no longer receive email, and that a review can be set to block a denied guest from signing in for 30 days and then remove the account from the tenant.

Other platforms offer similar controls, but they must be used one by one. Slack's help article on [multi-channel and single-channel guests](https://slack.com/help/articles/202518103-Multi-Channel-and-Single-Channel-Guests) explains that owners and admins can give a guest access for a fixed period or set a specific end date, and that the guest and the person who set the date receive a reminder five days before deactivation. The feature helps only if someone sets the date when inviting the guest.

In South Africa, section 19 of the [Protection of Personal Information Act](https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf) requires reasonable measures to prevent unlawful access to personal information and regular verification that safeguards are effective. Guests who can still open folders containing client or employee information long after the work ended are a foreseeable risk.

## Who owns the problem, and why it becomes urgent

The head of IT or collaboration platform owner usually carries the problem, but the people who invite guests are spread across the business. Budget typically sits with the CIO or COO.

Triggers include a client security questionnaire asking how their staff's access is removed, an auditor's request for a list of external users, a data incident involving a shared folder, and a licensing review when guests start to count towards costs. Adding new collaboration tools makes it worse each time, as described in [when new software creates new access blind spots](/patterns/when-new-software-creates-new-access-blind-spots/).

## Economic consequence

- **Data exposure.** Former client staff, freelancers and suppliers can keep seeing documents, channels and project boards long after the work ends.
- **Client trust.** Being unable to confirm that a client's former employees have lost access can damage the relationship or a tender response.
- **Licence and billing cost.** On some platforms guests are billed, so inactive guests become direct spend.
- **Clean-up effort.** A one-off clean-up across several tools takes days, and without a routine it has to be repeated.

## Root cause

The root cause is that inviting a guest is easy and owned by individuals, while removing one is nobody's job. A second cause is that each platform keeps its own guest list, so no single person sees the total. A third is that invitations rarely carry an end date or a named sponsor, so there is nothing to trigger removal.

## Practical intervention

Start with an inventory. List the collaboration platforms the business uses, including those bought by departments, and export each guest list with the inviter, last sign-in and what the guest can reach.

Next, set rules for new guests. Decide who may invite guests on each platform, require a sponsor for every guest, and set a default end date or review period wherever the platform supports it.

Then put a recurring review in place. On platforms with built-in access reviews, use them, with inactive guests disabled and later removed. On the others, send each sponsor a quarterly list of their guests and remove those not confirmed.

Finally, clean up the backlog, starting with guests who have never signed in or have been inactive the longest, and guests with access to folders containing personal information. Related material sits on our [security, access and compliance topic page](/topics/security-access-and-compliance/).

## What good looks like

The business can say, for each collaboration platform, how many guests it has, who sponsors them and when each was last reviewed. New guests arrive with an end date. Inactive guests are disabled automatically and removed after a grace period. When a client asks whether their former staff can still see shared work, the answer is quick and certain.

## Where Mellorca fits

Through [managed digital operations](/services/managed-digital-operations/), Mellorca can run the recurring guest review across your collaboration platforms, maintain the guest inventory, apply the invitation rules and report on what was removed each quarter.

## Practical next actions

1. List every collaboration tool in use and export its guest accounts with inviter and last sign-in date.
2. Remove or disable guests who have never signed in or have been inactive for more than 90 days, after a short notice to sponsors.
3. Decide who may invite guests on each platform and require a named sponsor for each guest.
4. Set default end dates or review periods for guests wherever the platform supports them.
5. Schedule a quarterly guest review, using built-in access reviews where available and sponsor confirmations elsewhere.
6. Check folders and channels that hold personal information for guest access first.

## Common questions

### Will removing inactive guests disrupt client work?

Rarely, if sponsors are warned and guests are disabled before they are deleted. A guest who still needs access can be restored or re-invited, which is a small cost compared with leaving hundreds of stale accounts open.

### Who should sponsor a guest?

The member of staff who works with that person and knows when the collaboration ends. Sponsors confirm continued need at each review, and their own departure should trigger a hand-over of their guests.

### How often should guest access be reviewed?

Quarterly suits most businesses, with more frequent checks for guests who can see personal or confidential client information. Automated inactivity rules between reviews catch most of the stale accounts.

*Method note: the scenario and numbers are illustrative. Vendor documentation is cited to show common controls, not as a recommendation. This article is not legal advice on POPIA.*
