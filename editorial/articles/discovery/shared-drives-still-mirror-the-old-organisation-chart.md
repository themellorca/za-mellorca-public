---
hub: discovery
record_id: DISC-429
slug: shared-drives-still-mirror-the-old-organisation-chart
title: Shared drives still mirror the organisation chart from years ago
description: Folder trees built around departments and managers stop making sense after every restructure. How to reorganise around stable information types, role owners and group access.
lead: Folder trees built around departments and managers stop making sense after every restructure. How to reorganise around stable information types, role owners and group access.
category: Knowledge & Document Operations
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Knowledge & Document Operations
problem_domain: Knowledge & Document Operations
problem_owner: Operations manager or information management lead
budget_owner: Chief operating officer or managing director
sources:
  - Introduction to SharePoint information architecture - SharePoint in Microsoft 365 | https://learn.microsoft.com/en-us/sharepoint/information-architecture-modern-experience
  - What are shared drives? - Google Workspace Learning Center | https://support.google.com/a/answer/7212025
related:
  - Project documents that are kept long after anyone needs them | /discovery/project-documents-kept-long-after-anyone-needs-them/
  - Staff cannot tell which version of a procedure is current | /discovery/employees-cannot-tell-which-version-of-a-procedure-is-current/
  - Customer documents stored in one place, customer records in another | /discovery/customer-documents-stored-apart-from-the-customer-record/
summary: Folder trees built around departments and managers stop making sense after every restructure. How to reorganise around stable information types, role owners and group access.
layout: plain
---
A new finance manager joins a Cape Town engineering firm and is given access to the shared drive. The top-level folders are named after departments: Admin, Projects, Sales, Technical, and one called Estimating, a team that was merged into Projects three years ago. Under Projects there are folders for each of the old regional managers, two of whom have left. Supplier contracts are in Admin, in Projects under individual job numbers, and in a folder called Procurement Old. When she asks where the current rates agreement with the main steel supplier is, three people give three different answers.

## The problem in plain language

Most shared drives are built once, usually to match the organisation chart at the time, and then never redesigned. The business restructures, teams merge, managers leave, new services start, and the folder tree stays where it was. New folders are bolted on wherever someone has access. After a few years the structure describes the company as it used to be, and finding anything depends on knowing its history.

## What the business is actually trying to solve

People rarely search for help with folder structure. They complain that nobody can find anything, that new staff take months to learn where things are, that the same document exists in four places, or that access permissions are a mess. Team growth is the usual trigger, because each new joiner has to learn the old map. The underlying need is a structure organised around the work and the information itself, so that it survives the next restructure.

## What the platform vendors recommend

Microsoft's [introduction to SharePoint information architecture](https://learn.microsoft.com/en-us/sharepoint/information-architecture-modern-experience) addresses the problem directly. It describes classic hierarchical structures, built from nested sites with inherited navigation and permissions, as inflexible and difficult to maintain once built. Its guiding principle for modern SharePoint is a flat structure: create one site for each discrete topic, task or unit of work, so that management is distributed, sites can be moved around in navigation without breaking links, and a site can be archived when its topic is no longer needed. It recognises that organisations, people and projects change over time and that information architecture must be revisited. It also warns that folder structures nested more than one or two levels deep create a significant discoverability burden, and recommends topic-specific libraries with metadata columns instead.

Google takes a similar line on ownership. Its explanation of [what shared drives are](https://support.google.com/a/answer/7212025) notes that files in a shared drive belong to the team rather than an individual, and that when someone leaves and their account is deleted, the files they added remain. It also describes adding groups as members, so that people joining a group automatically gain access to every shared drive that includes it. Both points push towards structures defined by the work and the team responsible for it, not by named individuals.

## Why this becomes urgent

Team growth exposes the problem quickest, but other triggers are common in South African firms: a merger or acquisition that combines two drives, a move from an on-premises file server to Microsoft 365 or Google Workspace, a key person leaving with knowledge of where things are, and a POPIA or client audit asking who can see personal information. A migration is a particularly good moment to fix the structure, and a particularly expensive moment to copy the old one across unchanged.

## The economic consequence

The cost is spread thin across everyone, which is why it is tolerated. Time is lost searching and asking colleagues. Documents are recreated because the original cannot be found, then two versions drift apart. Contracts, policies and client files end up in folders whose permissions were set for a team that no longer exists, so either too many people can see sensitive material or the right people cannot reach it. New staff take longer to become productive. And migrations cost more when nobody can say which old folders still matter.

## The root cause

The underlying cause is that the folder tree is doing several jobs at once: navigation, ownership, permissions and classification. Because the organisation chart was the simplest way to organise all four, the drive became a copy of it. When the chart changes, all four break together. A second cause is that nobody owns the structure as a whole; each department manages its own corner, so there is no one with the authority to redesign it.

## A practical intervention

Separate the jobs. Organise top-level areas around stable kinds of work and information, such as clients, projects, suppliers, policies, finance records and company administration, rather than around departments or people. These categories change far less often than reporting lines.

Assign an owner to each area by role, not by name, and grant access through groups, so that a restructure means changing group membership rather than moving folders.

Keep depth shallow. Two levels of folders is usually enough; use names, document types and, where the platform allows, metadata fields such as client, year and status to do the rest of the sorting.

Treat old structures as archives. Do not try to reorganise years of historic files. Freeze the old tree as read-only, start the new structure for current work, and move active material across as it is needed.

Write the structure down on a single page and review it once a year, and whenever the organisation changes.

Related reading: [operational knowledge kept in personal folders](/discovery/operational-knowledge-kept-in-personal-folders/) covers what happens when the shared structure is so hard to use that people stop using it, [why teams recreate documents that already exist](/discovery/why-teams-recreate-documents-that-already-exist-somewhere-in-the-business/) covers the duplication that follows, and [the cost of employees searching for files](/impact/employees-searching-for-files-lost-productivity-cost/) sets out the time involved. A similar history-versus-ownership problem appears in cloud environments, described in [cloud accounts structured by history, not ownership](/discovery/cloud-accounts-structured-by-history-not-ownership/).

## Diagnostic questions

- How many top-level folders are named after a team, region or person that no longer exists in that form?
- Could a new employee find the current version of a key supplier contract without asking anyone?
- Are permissions granted to groups that reflect current roles, or to individuals one by one?
- How many levels deep do you have to go to reach a typical working document?
- Who has the authority to change the overall structure, rather than just one department's corner?

## What good looks like

The top level of the shared drive describes the business's information, not its org chart. Each area has a role-based owner and group-based access. Folders are shallow and consistently named. Old trees are archived read-only rather than endlessly reorganised. When the business restructures, access changes in an afternoon and nobody has to move files.

## Where Mellorca fits

Mellorca helps businesses design shared drive and SharePoint structures around stable information categories, set up group-based access, and plan migrations so that old structures are archived rather than copied. We can also review who has access to sensitive folders as part of a broader systems audit.

## Practical next actions

1. List your top-level shared folders and mark each one that is named after a team, region or person that has changed.
2. Draft a one-page target structure organised by information type, with no more than two folder levels.
3. Name a role-based owner for each top-level area and create groups to manage access.
4. Set the old structure to read-only on a chosen date and start all new work in the target structure.
5. Move active documents, such as current contracts and live projects, across first, and leave historic material archived.
6. Schedule a yearly review of the structure, and a review whenever teams are merged, split or renamed.

*Method note: this article draws on Microsoft and Google documentation for their file-sharing platforms; the principles apply to file servers and other cloud storage as well. Effort and savings depend on the size and age of the existing drive.*
