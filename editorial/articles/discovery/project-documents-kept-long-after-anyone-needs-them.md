---
hub: discovery
record_id: DISC-432
slug: project-documents-kept-long-after-anyone-needs-them
title: Project documents that are kept long after anyone needs them
description: Closed projects leave folders, chat channels and personal data behind for years. How to set a retention clock that starts when a project ends, not when a file was created.
lead: Closed projects leave folders, chat channels and personal data behind for years. How to set a retention clock that starts when a project ends, not when a file was created.
category: Knowledge & Document Operations
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Knowledge & Document Operations
problem_domain: Knowledge & Document Operations
problem_owner: Operations manager or information management lead
budget_owner: COO or CIO
sources:
  - Start retention when an event occurs | https://learn.microsoft.com/en-us/purview/event-driven-retention
  - Learn about retention policies & labels to retain or delete | https://learn.microsoft.com/en-us/purview/retention
  - https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013popi.pdf | https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013popi.pdf
related:
  - Operational knowledge kept in personal folders | /discovery/operational-knowledge-kept-in-personal-folders/
  - Shared drives still mirror the organisation chart from years ago | /discovery/shared-drives-still-mirror-the-old-organisation-chart/
  - Why teams recreate documents that already exist somewhere in the business | /discovery/why-teams-recreate-documents-that-already-exist-somewhere-in-the-business/
summary: Closed projects leave folders, chat channels and personal data behind for years. How to set a retention clock that starts when a project ends, not when a file was created.
layout: plain
---
An engineering consultancy in Cape Town runs about forty client projects a year. Each one gets a Teams channel, a SharePoint folder and a set of shared links to subcontractors. When a project ends, the team moves on to the next one. The old channel stays. The folder stays, with drawings, site photographs, staff CVs submitted with the tender and the personal details of people who attended community meetings. Eight years on, the firm holds hundreds of these folders. Nobody deletes them because nobody is sure what must be kept, and nobody wants to be the person who deleted something important.

Now the firm is about to switch on an AI assistant that searches everything staff can access. The question that nobody had to answer for eight years has suddenly become urgent.

## The problem in plain language

Project documents have no end date. They are created quickly, shared widely and then left in place when the project closes. Some must be kept for years, such as contracts, final designs and records needed for warranty or professional liability. Much of the rest, such as drafts, working files, meeting attendance lists and copies of personal documents, could have been deleted soon after closure. Because there is no rule that starts at closure, both kinds are kept forever by default.

## What operations and project leads are actually trying to solve

People describe this as "we never clean up old projects" or "we keep everything just in case". What they want is a rule that is easy to apply: when a project closes, the important records are kept for the right period and then reviewed, and the rest is removed without anyone having to remember to do it.

## How retention can start when the project ends

Most retention rules count from when a file was created or last changed. That fits email and routine records, but it fits projects badly: a drawing created in the first month of a three-year project should not start its retention clock until the project is finished. Microsoft describes an alternative in its guide to [starting retention when an event occurs](https://learn.microsoft.com/en-us/purview/event-driven-retention). A retention label is linked to a type of event, such as an employee leaving or a contract expiring. Items carry an identifier, and the guide gives project codes as an example. When the event happens, someone records it with the date and the identifier, and the retention period starts for every labelled item with that identifier. At the end of the period the content can be deleted automatically or sent for a disposition review, where a person confirms the deletion.

Microsoft's broader overview of [retention policies and retention labels](https://learn.microsoft.com/en-us/purview/retention) explains the two tools behind this. A policy applies the same settings to a whole location, such as a site, while a label applies settings to an item, folder or document. Settings can retain content, delete it, or retain and then delete. The overview also notes that removing content that no longer needs to be kept reduces risk in litigation or after a security breach. Other storage platforms offer their own retention features, with different names and limits.

## Why this becomes urgent

The current trigger for many businesses is an AI knowledge initiative. Assistants that search across files will surface whatever staff are permitted to see, including outdated drafts and personal information from projects that closed years ago. Other triggers are a storage bill that keeps rising, a client contract that requires the return or destruction of project data, a legal dispute that forces a search through years of unsorted folders, and a request from a person whose details sit in an old project file.

In South Africa there is also a legal principle at stake. Section 14 of the [Protection of Personal Information Act](https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013popi.pdf) says records of personal information must not be kept longer than necessary for the purpose they were collected for, unless an exception applies, such as a legal requirement, a contract or a lawful business need. Once the business is no longer authorised to keep the record, it must destroy, delete or de-identify it as soon as reasonably practicable. A project folder full of CVs, ID copies and attendance registers with no end date sits uneasily with that principle.

## The economic consequence

The direct costs are storage and search. Old project folders fill storage allocations and push businesses into buying more. They also clutter search results, so staff waste time on outdated versions and sometimes reuse them by mistake. The larger costs are risk-related. A breach exposes everything kept, not only what was needed. A legal discovery exercise has to search everything kept, and the cost of that search grows with every year of uncleared folders. And an AI rollout that surfaces stale or sensitive material can damage trust in the tool before it has proved its worth.

## The root cause

The root cause is that project closure is treated as a commercial event, not an information event. The final invoice goes out and the team moves on, but nobody owns the step of classifying what the project created. Retention rules, where they exist, are written per system rather than per type of record, a pattern explored in [why data retention rules differ from one system to the next](/discovery/why-data-retention-rules-differ-from-one-system-to-the-next/). And because deletion feels risky while keeping feels safe, the default is always to keep.

Shared access makes it worse. Links and guest access created during the project often survive it, as described in [external collaborators keep project access after the project ends](/discovery/external-collaborators-keep-project-access-after-the-project-ends/), so old content is not only kept but still reachable from outside.

## A practical intervention

Separate records from working files. For a typical project, agree which document types are records that must be kept (signed contracts, final deliverables, approvals, handover documents) and which are working material (drafts, working spreadsheets, meeting notes, copies of personal documents).

Set periods for each. Agree a retention period for each record type with whoever is responsible for legal and contractual obligations, counted from project closure. Set a short period for working material. Write the reasons down so the decision can be defended later.

Give every project an identifier that travels. Use a project code on the site, folder or document properties from the start, so that retention can be applied to everything that belongs to one project.

Make closure a recorded event. Add an information step to the project closure checklist: confirm final records are in the right place, remove external access, and record the closure date that starts the retention clock.

Review before deleting, at first. Use a disposition review for the first cycles so that a person confirms what is removed. As confidence grows, move low-risk working material to automatic deletion.

Tackle the backlog in stages. Start with projects closed more than a set number of years ago, check them against the record types, and apply the new rules rather than trying to sort every historical folder by hand.

## Diagnostic questions

- How many closed project folders, sites or channels do you hold, and how old is the oldest?
- Does your project closure checklist mention documents, access or retention at all?
- Could you find every document that belongs to one project using a single code or property?
- Which project documents contain personal information, and how long do you keep them?
- If an AI assistant searched all your project folders tomorrow, what would you not want it to find?

## What good looks like

Every project carries an identifier from day one. Closing a project includes an information step that records the closure date, removes outside access and confirms where the records are. Records are kept for agreed periods counted from closure and then reviewed or deleted. Working material is cleared soon after closure. Search and AI tools see current, relevant material rather than a decade of drafts.

## Where Mellorca fits

Mellorca helps businesses map their project content, agree record types and retention periods, and configure retention and closure steps in the platforms they already use, through a [digital systems audit](/services/digital-systems-audit/) followed by implementation support. Related reading sits under our [security, access and compliance](/topics/security-access-and-compliance/) topic.

## Practical next actions

1. Count your closed project folders, sites and channels and note the age of the oldest.
2. Agree which project document types are records and which are working material.
3. Set a retention period for each type, counted from project closure, and record the reason.
4. Add a project code to every new project's site, folder or document properties.
5. Add an information step to project closure: record the closure date and remove external access.
6. Run a disposition review on one batch of old projects and use what you learn to refine the rules.

## Common questions

### Is it safer to keep everything?

Not really. Keeping everything increases what a breach or legal search exposes, and it can conflict with the duty not to keep personal information longer than necessary. The safer path is to keep records for agreed periods and remove the rest.

### Who decides how long project records are kept?

The business owner of the records, usually operations or the project office, working with whoever handles legal and contractual obligations. IT configures the rules but should not decide the periods alone.

### What about projects that might restart?

Keep the final records and the closure date, and let the retention period run. If the project restarts before the period ends, the records are still there, and a disposition review gives a chance to keep them longer if needed.

*Method note: the consultancy scenario is illustrative and not drawn from a specific client. The retention mechanism comes from one vendor's documentation and other platforms differ in detail. The legal point summarises section 14 of the Protection of Personal Information Act; this article is not legal advice and retention periods should be set with qualified advice.*
