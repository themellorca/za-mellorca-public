---
hub: discovery
record_id: DISC-437
slug: workplace-search-returns-too-many-irrelevant-documents
title: Why workplace search returns too many irrelevant documents
description: Staff search for one template and get thousands of hits, and the new AI assistant quotes old files. Why search drowns in history and how to clean up before connecting AI.
lead: Staff search for one template and get thousands of hits, and the new AI assistant quotes old files. Why search drowns in history and how to clean up before connecting AI.
category: Knowledge & Document Operations
published_date: 2027-01-02
updated_date: 2027-01-02
eyebrow: Knowledge & Document Operations
problem_domain: Knowledge & Document Operations
problem_owner: Operations manager or knowledge management lead
budget_owner: COO or CIO
sources:
  - https://learn.microsoft.com/en-us/sharepoint/manage-search-schema | https://learn.microsoft.com/en-us/sharepoint/manage-search-schema
  - https://learn.microsoft.com/en-us/sharepoint/restricted-content-discovery | https://learn.microsoft.com/en-us/sharepoint/restricted-content-discovery
summary: Staff search for one template and get thousands of hits, and the new AI assistant quotes old files. Why search drowns in history and how to clean up before connecting AI.
layout: plain
---
An engineering consultancy in Cape Town has fifteen years of project work on its company file platform. A project manager types "fee proposal template" into the search box and gets several thousand results: old proposals for long-finished jobs, three folders called Templates, drafts with "FINAL v2" in the name and a scanned letter from 2014. The template she needs is somewhere on page four. The business has just started a pilot of an AI assistant that answers questions from the same files, and its first answers quote a fee schedule that was replaced two years ago.

The search tool is not broken. It is doing exactly what it was set up to do, with the material it was given.

## The problem in plain language

Staff search for a document and get too many results, most of them irrelevant: superseded versions, personal drafts, copies of the same file in different places and records from projects that ended years ago. People give up and ask a colleague, or they keep their own private folder of "the good versions". When an AI assistant is added on top, it draws on the same pile and repeats the same confusion in confident sentences.

## What the buyer is actually trying to solve

Operations managers and IT leads describe this as "search is useless" or "nobody can find anything in SharePoint". What they actually want is for the current, approved version of a document to come first, for old and draft material to stay out of the way, and for the AI tools they are paying for to answer from content the business stands behind.

## How search decides what to show

Workplace search engines can only work with what is in their index and with the information attached to each item. Microsoft's documentation on [managing the search schema in SharePoint](https://learn.microsoft.com/en-us/sharepoint/manage-search-schema) explains that search only finds what is in the search index, and only shows results that the user has permission to see. It also explains that the index holds content and metadata from managed properties, such as a document's author and title, and that when a library has its own columns, search automatically creates matching properties for them. Those properties can be made queryable, so a user can search within a specific field, or used as refiners that let people narrow results.

The practical point is simple. If documents carry no reliable status, document type, owner or review date, the engine has nothing to rank or filter on except the words inside the file and its name. Fifteen years of near-identical proposals will all match "fee proposal", and the engine has no way to know which one is current.

The second point is about permissions. Because search shows everything a person is allowed to open, folders shared too broadly years ago flood results with material that person never needed. The same documentation set describes [Restricted Content Discovery](https://learn.microsoft.com/en-us/sharepoint/restricted-content-discovery), a setting that limits selected sites from appearing in organisation-wide search and Copilot responses while their permissions are reviewed. Microsoft describes it as a temporary governance control: it does not change who can open the files, and it cautions that using it too widely reduces the completeness of search results and AI answers. That caution is useful in its own right. Hiding content is a holding measure, not a cure.

## Problem owner and why now

The problem usually lands with the IT manager, because search is "the system". In practice the owner should be whoever is accountable for how the business manages its knowledge: an operations manager, a knowledge or information lead, or the COO in a smaller business. The trigger is almost always an AI initiative. Once leadership sees an assistant answer from outdated or private files, poor search stops being an irritation and becomes a visible risk. Other triggers include a move from file servers to the cloud, a merger that pours a second company's files into the same platform, and new staff who have no memory of where things used to live.

## The economic consequence

The direct cost is time. Every failed search becomes an interruption to a colleague or a rebuilt document. The indirect costs are larger. Staff quote from outdated price lists, contract templates or procedures because those came up first. Teams lose trust in the platform and start keeping private copies, which makes the next search worse. And an AI assistant trained on this content gives answers that someone then has to check by hand, which removes much of the value the business expected from it.

## The root cause

Too many results is a symptom. The root causes usually sit underneath:

- Nothing is ever retired. Old versions and finished projects stay in the live area alongside current material.
- Documents carry no structured status or type, so search cannot tell an approved template from a draft.
- Permissions were set generously for convenience, so each person sees far more than their role needs.
- The same file exists in several places, so every search returns it several times.
- Nobody owns each collection of content, so nobody decides what belongs in it.

Some of these are covered in more depth in our pieces on [staff who cannot tell which version of a procedure is current](/discovery/employees-cannot-tell-which-version-of-a-procedure-is-current/) and on [what AI-ready data means for a normal business](/insights/what-ai-ready-data-actually-means-for-a-normal-business/).

## A practical intervention

Start with the searches that matter. Ask each department for the ten documents they look for most often and test how far down the results each one appears. This gives a baseline and shows where the worst noise comes from.

Separate live content from history. Move closed projects and superseded material into an archive area that sits outside everyday search, rather than deleting it. Most of the noise in a long-lived file platform is history that nobody has ever moved.

Give important libraries a few structured fields. Document type, status (draft, approved, superseded), owner and review date are usually enough. Because search creates properties from library columns, these fields become things people can filter on and that ranking can use.

Tighten permissions on the noisiest sites. Where a site has been shared with everyone, review who actually needs it. Use temporary restrictions on AI discovery only while that review runs, with a date to remove them.

Curate before you connect AI. Point the first AI use cases at a small, owned collection of approved content instead of the whole platform. The approach in [giving AI the context it needs without giving it everything](/insights/how-to-give-ai-the-context-it-needs-without-giving-it-everything/) applies directly.

## Diagnostic questions

- For your ten most-used documents, does the current version appear on the first page of search results?
- How many copies of your main contract or proposal template exist across your file platform?
- Do your key libraries record whether a document is a draft, approved or superseded?
- Which sites are shared with everyone in the company, and does anyone know why?
- Who decides what content your AI assistant is allowed to draw on?

## What good looks like

Searches for common documents return the approved version first. Old projects and superseded files sit in an archive that is still available but out of everyday results. Important libraries carry a small set of fields that people can filter on. Each collection has an owner who reviews it on a schedule. The AI assistant draws on content the business has chosen and can stand behind.

## Where Mellorca fits

Mellorca helps businesses find out why their search and AI answers are noisy, through a [digital systems audit](/services/digital-systems-audit/) that looks at content structure, permissions and duplication together, and then plans the clean-up in a sensible order. More reading sits under our [AI and automation](/topics/ai-and-automation/) topic.

## Practical next actions

1. Collect the ten most-searched documents from each department and record where each appears in search results today.
2. Pick the noisiest site and move closed projects and superseded files into an archive area outside everyday search.
3. Add document type, status, owner and review date fields to the libraries that hold templates, policies and procedures.
4. Review sites shared with the whole company and remove access that no role needs.
5. Limit your first AI assistant to a curated set of approved content, with a named owner.
6. Repeat the search test after three months and compare it with the baseline.

## Common questions

### Will buying a better search tool fix irrelevant results?

Rarely on its own. Any search engine ranks on the content and fields it is given, so old copies, missing status fields and broad permissions produce noise in every tool.

### Should we delete old documents to clean up search?

Not as a first step. Moving history into an archive area outside everyday search removes most of the noise while keeping records you may still need, and deletion can then follow your retention rules.

### Is it safe to switch on an AI assistant before the clean-up is finished?

It is safer to start it on a small, curated collection of approved content. Widening its reach as each area is cleaned up keeps answers trustworthy and limits what it can surface by accident.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. The description of how search works comes from Microsoft documentation for SharePoint in Microsoft 365; other workplace search tools behave in similar ways but differ in detail. No time or cost figures are claimed.*
