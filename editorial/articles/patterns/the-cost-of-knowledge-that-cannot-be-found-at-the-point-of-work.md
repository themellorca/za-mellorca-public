---
hub: patterns
record_id: PAT-216
slug: the-cost-of-knowledge-that-cannot-be-found-at-the-point-of-work
title: The Cost of Knowledge That Cannot Be Found at the Point of Work
description: The answer is written down somewhere, but not on the screen where the work happens. So staff ask the expert, customers wait and the same questions repeat every day.
lead: The answer is written down somewhere, but not on the screen where the work happens. So staff ask the expert, customers wait and the same questions repeat every day.
category: Knowledge, Documents & Information Retrieval
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Knowledge, Documents & Information Retrieval
pattern_family: Knowledge, Documents & Information Retrieval
observable_condition: Staff handling a task ask a senior colleague for answers that exist in a wiki, manual or past record, because finding them means leaving the job they are working on.
primary_identification: Knowledge not retrievable at the point of work: answers live in separate destinations rather than linked to the records, tasks and screens where they are used.
commercial_value_dimensions: Resolution speed, expert capacity, service consistency and key-person dependency
sources:
  - Search knowledge articles | https://learn.microsoft.com/en-us/dynamics365/customer-service/use/search-knowledge-articles-csh
  - Create and use modern pages on a SharePoint site - Microsoft Support | https://support.microsoft.com/en-us/office/create-and-use-modern-pages-on-a-sharepoint-site-b3d46deb-27a6-4b1e-87b8-df851e503dec
related:
  - Why can nobody find the document they know exists? | /patterns/why-can-nobody-find-the-document-they-know-exists/
  - The Pattern Behind Duplicate Documents | /patterns/the-pattern-behind-duplicate-documents/
  - Why looking for information has quietly become part of everyone's job | /patterns/why-looking-for-information-has-become-part-of-everyones-job/
summary: The answer is written down somewhere, but not on the screen where the work happens. So staff ask the expert, customers wait and the same questions repeat every day.
layout: plain
---
## Observable condition

An office equipment and IT support company in Midrand runs a service desk of eight agents. Customers log calls about printers that will not scan to email, laptops that cannot reach the VPN and copiers showing error codes. The business has plenty of knowledge about these problems. There is a wiki started three years ago, a folder of manufacturer manuals, a spreadsheet of customer site details, and a long history of resolved tickets.

Yet when a call comes in, agents rarely use any of it. The ticket screen shows the customer and the problem, but not the article that explains the fix, the notes about that customer's network, or the last three times the same error was solved. Searching the wiki means leaving the ticket, guessing the right words and scanning old pages. It is faster to shout across the room to the senior technician, who usually knows.

So the senior technician is interrupted all day, junior agents escalate calls they could have solved, and customers wait.

## Realisation

The realisation is that knowledge only creates value at the moment someone needs it. A correct answer stored in the wrong place is, in practice, almost the same as no answer. The question is not whether the business knows something, but whether that knowledge appears where the work is being done, in the few seconds a person is willing to spend looking.

This shifts attention from writing more documentation to connecting the documentation that exists to the screens, forms and tasks people already use.

**Realisation prompt:** watch one employee handle a common task. At the moment they need information, how many clicks, screens or people stand between them and the answer?

## Identification

This is a pattern of knowledge that is stored but not retrievable at the point of work. The visible symptom is staff asking colleagues for answers that are written down somewhere. The common assumption is that people do not bother to read the documentation. The structural cause is that knowledge lives in a separate destination, organised by whoever wrote it, rather than being linked to the records, tasks and questions where it is used.

It is related to [why service teams spend their day chasing internal answers](/patterns/why-service-teams-spend-their-day-chasing-internal-answers/). That pattern describes the chasing. This one examines the distance between where knowledge is kept and where work happens.

## Diagnosis

- **Knowledge is a separate destination.** Staff must leave the job they are doing to look for information in another system or folder.
- **Articles are not linked to work.** Nothing connects a fix to the type of problem, product or customer it applies to, so nothing can be suggested automatically.
- **Resolved work is not turned into reusable knowledge.** Solutions sit in closed tickets, emails and notebooks rather than in a shared article.
- **Search depends on guessing words.** The writer's terms and the searcher's terms rarely match.
- **Nobody owns usefulness.** Content is written once and not reviewed, so staff learn not to trust it and stop looking.

## Commercial impact

The commercial value at stake is resolution speed, expert capacity, service consistency and dependency risk.

Resolution speed suffers first. Each time an agent searches, guesses or waits for a colleague, the customer waits too. Calls that could be resolved on first contact are escalated or called back.

Expert capacity is consumed. The most knowledgeable people spend much of their day answering questions they have answered before, which limits the complex work only they can do.

Consistency drops. Two agents facing the same problem may give different answers depending on whom they asked.

Dependency risk grows. When the answer is reliably available only from one or two people, their leave, illness or resignation directly affects service levels.

## Common misidentification

The usual misreading is that staff need training to use the knowledge base. Training does not fix a tool that sits a few screens away from the work.

A second is to write more documentation. Adding pages to a destination nobody visits during work adds little.

A third is to assume an AI assistant will solve retrieval on its own. AI tools still depend on content that is current, trusted and connected to the right context.

## Possibility

The possibility is a working screen that brings relevant knowledge to the person doing the job. When a ticket is opened, related articles appear beside it. When a fix works, the agent links the article to the ticket or creates a new one. Articles are rated, reviewed and retired, so staff trust what they see.

Service platforms already support this. [Microsoft's guidance on searching knowledge articles in Dynamics 365 Customer Service](https://learn.microsoft.com/en-us/dynamics365/customer-service/use/search-knowledge-articles-csh) describes a knowledge pane inside the case or conversation that uses the case title as the default search term, suggests articles during conversations and lets agents link an article to the case and rate how helpful it was. The same principle applies beyond service desks: [SharePoint modern pages](https://support.microsoft.com/en-us/office/create-and-use-modern-pages-on-a-sharepoint-site-b3d46deb-27a6-4b1e-87b8-df851e503dec) display across devices, so a procedure page can be opened from a link placed in the form or checklist where it is needed. The design question comes first: which knowledge does each task need, and where should it appear?

## Intervention

Start with the most frequent tasks, not the whole library. For a service desk, that might be the twenty most common call types. For a warehouse, the most common exceptions. For finance, the most common queries.

For each task, identify the knowledge someone needs to complete it well, and check whether it exists, is current and has an owner.

Then connect it. Link articles to categories, products or forms so they can be surfaced in context. Add a step to the close of each job that asks whether the answer was found, and if not, prompts someone to write it.

Measure how often people find what they need without asking. That figure, rather than the number of pages written, shows whether knowledge is reaching the point of work.

## Practical next actions

1. List the twenty most frequent tasks or queries in one team and the knowledge each one requires.
2. Check whether that knowledge exists in writing, is current, and has a named owner.
3. Tag each article with the task, product or category it serves so it can be surfaced automatically.
4. Place links to the right knowledge inside the screens, forms or checklists where the task happens.
5. Add a step at the end of each job to link the article used or flag a missing one.
6. Review the least useful and most used articles every quarter and retire or update them.

## Common questions

### Do we need a dedicated knowledge management system?

Not always. Many businesses can start by linking existing documents into the forms, tickets or checklists staff already use. A dedicated tool becomes worthwhile when volume and the need to suggest articles automatically grow.

### Who should write and maintain the knowledge?

The people who do the work are best placed to write it, with a named owner reviewing each area. Capturing answers as part of closing a job keeps the effort small.

### How do we know if it is working?

Track how often staff resolve a task without asking a colleague or escalating. Rising first-time resolution and fewer interruptions of senior staff are better signs than page counts.

## Diagnostic questions

- When staff need information mid-task, do they search a system or ask a person first?
- How many screens stand between your working tool and your knowledge base?
- Which person is interrupted most often for answers, and how many times a day?
- When a new solution is found, where does it end up?
- Who decides when a written procedure is out of date?

## Bottom line

Knowledge has value only when it reaches the person doing the work at the moment they need it. Businesses that store answers in separate destinations pay in slower resolution, interrupted experts and inconsistent service. Connecting knowledge to tasks, and capturing new answers as work closes, turns stored information into usable capacity.

## Article summary

If your staff keep asking colleagues for answers that are written down somewhere, the issue is probably where knowledge sits, not whether it exists. Bringing knowledge into the screens and tasks where work happens speeds up resolution, frees experts and reduces dependency. Our pages on [manual work and operational friction](/topics/manual-work-and-admin/) and our [systems implementation and integration](/services/systems-implementation-integration/) service explain how we approach this. If it sounds familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) about where knowledge gets stuck in your business.
