---
hub: patterns
record_id: PAT-371
slug: when-temporary-convenience-becomes-permanent-risk
title: When Convenience Creates Persistent Risk
description: Open links, switched-off sign-in checks and supplier firewall rules outlive the job they were made for. Why temporary security exceptions linger, and how to give each one an owner and an end date.
lead: Open links, switched-off sign-in checks and supplier firewall rules outlive the job they were made for. Why temporary security exceptions linger, and how to give each one an owner and an end date.
category: Security, Access & Operational Risk
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Security, Access & Operational Risk
pattern_family: Security, Access & Operational Risk
observable_condition: Sharing links, disabled sign-in checks, supplier firewall rules and spare accounts created as temporary fixes are still in place months or years later, and nobody can say who asked for them or whether they are still needed.
primary_identification: Unreversed temporary exceptions: shortcuts are created through informal routes with no owner, record or end date, so removing them depends on memory and rarely happens.
commercial_value_dimensions: Resilience, financial and fraud risk, reputational risk and accuracy of assurance given to clients and insurers
sources:
  - Manage sharing settings for SharePoint and OneDrive in Microsoft 365 - SharePoint in Microsoft 365 | https://learn.microsoft.com/en-us/sharepoint/turn-external-sharing-on-or-off
  - Identity and access management | https://www.ncsc.gov.uk/collection/10-steps/identity-and-access-management
related:
  - When Nobody Owns Third-Party Access | /patterns/when-nobody-owns-third-party-access/
  - When everyone has more system access than their job needs | /patterns/when-everyone-has-more-system-access-than-their-job-needs/
  - Why Offboarding Is a Security Workflow, Not an HR Checklist | /patterns/why-offboarding-is-a-security-workflow-not-an-hr-checklist/
summary: Open links, switched-off sign-in checks and supplier firewall rules outlive the job they were made for. Why temporary security exceptions linger, and how to give each one an owner and an end date.
layout: plain
---
## Observable condition

A Pretoria engineering consultancy is racing to submit a tender. To save time, a project lead creates an "anyone with the link" folder so the client's quantity surveyor can download drawings without signing in. In the same month, the outsourced IT technician switches off the sign-in prompt on a director's account because the director's new phone has not been set up yet, and opens a remote-desktop rule on the office firewall so the accounting software vendor can fix a problem on the server. A spare administrator account is created to speed up a laptop rollout.

Each of these made sense that week. Each was described, at the time, as temporary.

Eighteen months later, the folder link still works and has been forwarded to people nobody at the consultancy knows. The director never re-enrolled for the extra sign-in check. The firewall rule is still open. The spare administrator account still has the password written on the rollout checklist. Nobody decided to keep any of these. Nobody decided to remove them either, and when a new client asks in a security questionnaire whether every account uses multi-factor sign-in, the answer given is yes.

## Realisation

The problem is not that someone took a shortcut. Shortcuts are sometimes the right call when a deadline, a client or a broken system demands it. The problem is that the decision to undo the shortcut was never part of the decision to make it. "Temporary" described an intention in someone's head, not a mechanism that would end the exception.

Because the reversal depends on memory, it competes with every other job the person has. The urgent task gets done, the reason for the exception disappears, and the exception stays behind as a permanent part of how the business is set up. Over a few years these leftovers add up to a configuration that nobody designed and nobody can fully describe.

**Realisation prompt:** list three things in your business that were set up "just for now" in the past year. For each one, who will undo it, and what will tell them that it is time?

## Identification

This is a pattern of unreversed temporary exceptions. The visible symptom is a collection of open links, disabled checks, spare accounts and network openings that surface during an audit, a client review or an incident, and that nobody can explain. The common assumption is that staff were careless or that security is weak in general. The structural cause is narrower: exceptions are created through quick, informal routes that carry no end date, no owner and no record, while removing them relies entirely on someone remembering.

It sits next to the pattern on [why security problems often begin with operational convenience](/patterns/why-security-problems-often-begin-with-operational-convenience/), which looks at why shortcuts get chosen in the first place. This pattern looks at what happens afterwards: the missing way back. It is also wider than the specific case of [temporary elevated access that quietly becomes permanent](/discovery/temporary-elevated-access-that-quietly-becomes-permanent/), because the same mechanism applies to sharing links, security settings, network rules and test accounts, not only to administrator rights.

## Diagnosis

- **Exceptions are created without an end date.** Many tools can enforce one. Microsoft's guidance on [managing sharing settings for SharePoint and OneDrive](https://learn.microsoft.com/en-us/sharepoint/turn-external-sharing-on-or-off) explains that administrators can require all "Anyone" links to expire within a maximum number of days, and can set guest access to expire automatically. When those settings are not used, the quick option is also the permanent one.
- **The person who made the change is not the person who would notice it.** A technician opens a rule on a Tuesday and is working on another client on Wednesday. The business owner never knew the rule existed.
- **Undoing feels riskier than leaving.** Nobody wants to break something that works. Removing an old firewall rule might stop the vendor's next support visit, so it is left alone just in case.
- **There is no list to review.** Exceptions made by phone call, chat message or a quick change in an admin screen leave no shared record, so there is nothing to look at when someone does want to tidy up.
- **Finishing the task removes the reminder.** Once the tender is submitted or the server is fixed, nothing in the work itself prompts a return to the exception.

The UK National Cyber Security Centre's [guidance on identity and access management](https://www.ncsc.gov.uk/collection/10-steps/identity-and-access-management) makes the same point about accounts: accounts created for short-term needs, such as testing, should be removed or suspended when no longer required, and user accounts and systems should be reviewed regularly for unnecessary privileges. The principle extends to every kind of temporary exception.

## Commercial impact

The commercial value at stake is resilience, financial and reputational risk, and the time and credibility the business needs when clients, insurers or auditors ask how it is protected.

Each leftover exception is an opening that was justified once and is now unguarded. A forwarded link exposes client drawings. An account without its second sign-in check is easier to take over, and a taken-over director's mailbox is a direct route to payment fraud. An open remote-desktop rule is an invitation to anyone scanning for one.

The exposure is also a matter of accuracy. When a business answers a client questionnaire or an insurance renewal from what it believes is true, rather than from what is actually configured, it gives commitments it cannot keep. If an incident then happens through one of those openings, the gap between the answer and the reality becomes a commercial and reputational problem of its own.

Finally, the clean-up gets more expensive the longer it waits. After an incident, time is spent working out which openings were deliberate, who asked for them and whether anything still depends on them, at exactly the moment the business can least afford slow answers.

## Common misidentification

The usual response is an annual clean-up: someone works through admin screens once a year and removes what looks stale. That helps briefly, but new exceptions keep arriving through the same informal routes, and the clean-up depends on the same memory that failed in the first place.

Another response is to blame the individuals involved. They usually acted reasonably under pressure. Blame encourages people to hide exceptions rather than record them.

A third is to ban exceptions entirely. When the business still needs to move quickly, a ban pushes the shortcut into personal accounts and unapproved tools, where it is even harder to see.

## Possibility

In a better state, a temporary exception is still possible and still quick, but it is created with three things attached: an owner, a reason and an end date. Where the tool can enforce the end date, it does. Where it cannot, the exception goes on a short shared register that someone reviews every month. Reversal becomes a routine step, not a project, and the business can answer a client questionnaire by checking the register and the settings instead of relying on recollection.

## Intervention

Start with what already exists, then change how new exceptions are made. Neither step needs new software. The first is an inventory; the second is a small change to how people ask for and grant exceptions.

## Practical next actions

1. **Find the current leftovers.** Check sharing links that work without sign-in, accounts without multi-factor sign-in, firewall and remote access rules, spare or test accounts, and any security setting switched off for one person.
2. **Decide each one.** For every item, either remove it, or record an owner, a reason and a new end date. Nothing stays without a name next to it.
3. **Turn on enforced expiry where tools allow it.** Set maximum lifetimes for public sharing links and guest access, and time limits on elevated rights.
4. **Create one place to record exceptions.** A simple shared register is enough: what was changed, by whom, for whom, why and until when.
5. **Make the end date part of the request.** When someone asks for an exception, the person granting it asks when it should end and who will confirm it is no longer needed.
6. **Review the register monthly.** Spend fifteen minutes closing expired items and challenging any that have been extended more than once.

## Common questions

### Is it not simpler to ban temporary exceptions altogether?

A ban sounds tidy, but businesses still face deadlines, broken systems and client demands that need a quick fix. A ban tends to push those fixes into places nobody can see, so it is usually safer to allow exceptions that carry an owner and an end date.

### How often should we review temporary exceptions?

Monthly works for most smaller businesses because it keeps the list short enough to finish in one sitting. Exceptions that touch money, administrator rights or client data deserve a closer eye and shorter end dates.

### What if removing an old exception breaks something?

Then the exception was not temporary and needs a proper, designed replacement. Ask the person who depends on it what they need, put a safer arrangement in place, and only then remove the old opening.

## Diagnostic questions

- How many sharing links in your business work for anyone who has them, and when were they created?
- Which accounts have had a security check switched off, and does anyone know why?
- Which network or remote access rules were opened for a supplier, and are they still needed?
- When someone grants a temporary exception, where is it recorded?
- Who would notice if a temporary exception was still in place a year later?

## Article summary

Convenience decisions become persistent risk when the shortcut is quick to create and has no built-in way back. Open links, disabled sign-in checks, supplier firewall rules and spare accounts outlive the task that justified them because nobody owns the reversal and nothing records the exception. Giving every exception an owner, a reason and an enforced end date keeps the business fast without leaving a growing trail of unguarded openings. For ongoing help keeping that kind of configuration in check, see how [managed digital operations](/services/managed-digital-operations/) works, or browse more on [security, access and compliance](/topics/security-access-and-compliance/). If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine which temporary exceptions are still open in your systems and how Mellorca may be able to help.
