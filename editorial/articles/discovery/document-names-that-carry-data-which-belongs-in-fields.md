---
hub: discovery
record_id: DISC-434
slug: document-names-that-carry-data-which-belongs-in-fields
title: Document names that carry data which belongs in proper fields
description: Client codes, dates, statuses and versions packed into file names break as soon as someone types them differently. How to move that information into metadata people can filter and trust.
lead: Client codes, dates, statuses and versions packed into file names break as soon as someone types them differently. How to move that information into metadata people can filter and trust.
category: Knowledge & Document Operations
published_date: 2026-12-31
updated_date: 2026-12-31
eyebrow: Knowledge & Document Operations
problem_domain: Knowledge & Document Operations
problem_owner: Operations manager or document controller
budget_owner: COO or CIO
sources:
  - Introduction to managed metadata - SharePoint in Microsoft 365 | https://learn.microsoft.com/en-us/sharepoint/managed-metadata
  - SharePoint limits - Service Descriptions | https://learn.microsoft.com/en-us/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-limits
related:
  - Project documents that are kept long after anyone needs them | /discovery/project-documents-kept-long-after-anyone-needs-them/
  - Shared drives still mirror the organisation chart from years ago | /discovery/shared-drives-still-mirror-the-old-organisation-chart/
  - Operational knowledge kept in personal folders | /discovery/operational-knowledge-kept-in-personal-folders/
summary: Client codes, dates, statuses and versions packed into file names break as soon as someone types them differently. How to move that information into metadata people can filter and trust.
layout: plain
---
A quantity surveying practice in Durban names its files carefully. A typical one reads "2024-11-03_CLT0412_Umhlanga-Retail_BOQ_Rev3_FINAL_approved-JM.xlsx". Every part means something: the date, the client code, the project, the document type, the revision, the status and the initials of the person who approved it. The convention works while the six original staff use it. Then the practice grows to twenty. New staff write dates the other way round, abbreviate project names differently, add "FINAL2" and "use this one", and forget the approver's initials. Finding all approved bills of quantities for one client now means guessing at spellings.

The convention was a sensible answer to a real need. The business needed to record facts about its documents. It used the only field every system offers, the file name.

## The problem in plain language

Information that describes a document, such as which client or project it belongs to, what type of document it is, its status, its version and who approved it, is being stored inside the document's name. File names are free text. Nothing checks them, nothing enforces a format, and nothing stops two people describing the same thing differently. So the information is only as reliable as the most careless person who saves a file.

## What operations and IT leads are actually trying to solve

People describe this as "nobody follows the naming convention" or "we can't find the latest approved version". What they want is to filter documents by client, project, type or status the way they would filter a spreadsheet, and to trust the result.

## How structured document properties work

Most document platforms allow properties, sometimes called columns, fields or metadata, to be attached to documents separately from the name. Microsoft's [introduction to managed metadata](https://learn.microsoft.com/en-us/sharepoint/managed-metadata) in SharePoint describes the building blocks. A metadata column on a library lets users pick values from a defined term set, such as a list of business units or document types. Term sets can be closed, so users cannot add new values without permission, or open, so they can. Terms can have synonyms, so "BOQ" and "bill of quantities" resolve to the same thing. The article lists the practical benefits: consistent tagging across sites, search results that can be refined by metadata, views and navigation built on metadata instead of folders, and the ability to merge or rename terms centrally with tagged content updated to match.

There is also a hard technical reason to stop packing data into names. Microsoft's published [SharePoint limits](https://learn.microsoft.com/en-us/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-limits) state that the full decoded path, including the folder path and file name, cannot exceed 400 characters in SharePoint and OneDrive. Long descriptive names inside deep folder structures run into that limit, and the failures often surface during migrations or sync, when files refuse to move.

## Why this becomes urgent

Team growth is the most common trigger. A naming convention is a social agreement, and it erodes as more people join who did not create it. Other triggers include a move from a file server to cloud storage, where long names and deep paths fail; a plan to automate document handling, where a workflow needs to know a document's type or status reliably; an AI search initiative, where answers depend on knowing which version is current; and a client or quality audit that asks for every approved document of a given type.

## The economic consequence

The daily cost is time spent searching and checking. Staff open several candidates to work out which is the approved version, and sometimes pick the wrong one. Sending a superseded document to a client or contractor causes rework and, in regulated or contractual work, can carry liability. Reporting is harder too: answering "how many proposals did we issue this quarter" means counting file names by hand. And any automation built on top of names, such as a script that moves files with "FINAL" in the name, inherits every inconsistency in how people type them.

## The root cause

The root cause is that the storage was set up with folders and nothing else, so the file name and the folder path became the only places to record facts. Defining properties takes a little upfront thought: which facts matter, what the allowed values are, and who maintains the lists. That work was never assigned. A related cause is that version and status are tracked by renaming rather than by the platform's own version history and approval features, a problem explored in [why staff cannot tell which version of a procedure is current](/discovery/employees-cannot-tell-which-version-of-a-procedure-is-current/). The same thinking that applies to business data, covered in [what a practical data dictionary looks like](/insights/what-a-practical-data-dictionary-looks-like/), applies to documents: decide what each field means and what values it may hold.

## A practical intervention

Read the names you already have. Take a sample of a few hundred file names and list the facts people are trying to record: client, project, document type, date, status, version, approver. This is your first property list.

Keep the list short. Choose three to six properties that people genuinely filter by. Client or project, document type and status are usually enough to start. Leave version and modified date to the platform, which tracks them automatically.

Define allowed values. Build a closed list for document type and status, and link client or project to an authoritative list, ideally the one in your CRM, ERP or project system, so names are spelled one way.

Set defaults by location. Configure libraries or folders so documents saved there pick up client, project or type automatically. The less people have to type, the more reliable the data.

Simplify names. Once properties carry the facts, let file names be short and readable. Replace "FINAL" and "Rev3" with the platform's version history and an approval status.

Build views people use. Create views that filter by property, such as "approved documents for this client", so the benefit is visible on day one.

## Diagnostic questions

- How many separate facts does your naming convention try to encode?
- How many ways does your client or project list appear in file names today?
- Can you list every approved document of one type for one client in under a minute?
- Have files ever failed to sync or migrate because the path was too long?
- Who decides the allowed values for document type and status?

## What good looks like

Documents carry a small set of well-defined properties with controlled values. Most properties are filled in automatically by location. File names are short and human. Version and approval are tracked by the platform, not by renaming. Staff filter by client, type and status instead of searching for spellings, and workflows and search tools rely on properties rather than on parsing names.

## Where Mellorca fits

Mellorca helps businesses design document properties and value lists, configure them in the platforms they already use, and link them to the client and project lists held in core systems, through [digital operations improvement](/services/digital-operations-improvement/). Related reading sits under our [manual work and admin](/topics/manual-work-and-admin/) topic, including [structured and unstructured data: what matters operationally](/insights/structured-vs-unstructured-data-what-matters-operationally/).

## Practical next actions

1. Sample a few hundred file names and list the facts your naming convention tries to record.
2. Choose three to six properties that staff actually filter by.
3. Define closed value lists for document type and status, and link client or project to an existing master list.
4. Configure one busy library or folder with the properties and location-based defaults.
5. Build two or three filtered views and show the team how to use them.
6. Replace "FINAL" and revision suffixes with version history and an approval status field.

## Common questions

### Should we stop using naming conventions altogether?

Not entirely. A short, readable name still helps people recognise a file. The change is to stop relying on the name for facts that need to be filtered or trusted.

### Will staff actually fill in properties?

They will if most values are filled in automatically and the remaining ones are short pick lists. Required free-text fields tend to be ignored or filled with junk.

### What about documents already named the old way?

Tag the active ones as you go, starting with current clients and projects. Older documents can often be tagged in bulk by folder, and the rest can stay as an archive.

*Method note: the quantity surveying scenario is illustrative and not drawn from a specific client. The metadata features and path limit come from one vendor's documentation; Google Drive, Dropbox and other platforms offer comparable but different features.*
