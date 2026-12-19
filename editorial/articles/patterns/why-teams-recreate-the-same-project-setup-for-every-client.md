---
hub: patterns
record_id: PAT-139
slug: why-teams-recreate-the-same-project-setup-for-every-client
title: Why Teams Recreate the Same Project Setup for Every Client
description: Every new client project gets built from a blank sheet or a copied old one. Why the setup is rebuilt each time, what it costs, and how a maintained template changes it.
lead: Every new client project gets built from a blank sheet or a copied old one. Why the setup is rebuilt each time, what it costs, and how a maintained template changes it.
category: Client Onboarding & Service Delivery
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Client Onboarding & Service Delivery
pattern_family: Client Onboarding & Service Delivery
observable_condition: Each new client project is set up by hand, from a blank sheet or a copy of an old project, so task lists, folders and trackers differ by whoever builds them and standard steps are regularly missed.
primary_identification: Missing reusable structure: the standard skeleton of the work has never been separated from client-specific detail, so it lives in people's heads and old files rather than in maintained templates.
commercial_value_dimensions: Time-to-revenue, delivery capacity, service quality, margin and management reporting
sources:
  - Standardized Work - Lean Enterprise Institute | https://www.lean.org/lexicon-terms/standardized-work/
  - Project templates | https://learn.microsoft.com/en-us/dynamics365/project-operations/psa/project-templates
related:
  - Why Client Setup Requires Multiple Departments to Re-Key Data | /patterns/why-client-setup-requires-multiple-departments-to-re-key-data/
  - When Client Information Is Collected but Not Reused | /patterns/when-client-information-is-collected-but-not-reused/
  - The Cost of Manual Welcome Packs, Forms and Follow-Ups | /patterns/the-cost-of-manual-welcome-packs-forms-and-follow-ups/
summary: Every new client project gets built from a blank sheet or a copied old one. Why the setup is rebuilt each time, what it costs, and how a maintained template changes it.
layout: plain
---
## Observable condition

A Cape Town marketing and events agency wins a new retainer. The account lead opens a blank spreadsheet and starts listing tasks from memory. A coordinator creates a new shared folder and copies sub-folders from a client they liked the look of last year, then deletes half of them. Someone builds a fresh budget tracker because the old one had formulas nobody trusted. A WhatsApp group is created, renamed and populated by hand. Two days later the agency realises the brand-approval step, which every client needs, is missing from the plan.

The next client goes through the same ritual, set up by a different person, in a slightly different way. Six months on, no two client projects are organised alike. Finding the latest brief means knowing who set the project up and how they think.

Nobody would describe this as a problem. Setting up a project feels like part of the job, and each person is proud of their own way of doing it.

## Realisation

The realisation is that most of what goes into a new client project is not new. The phases, the standard deliverables, the review points, the roles, the folder structure and the reporting rhythm are nearly identical from one client to the next. Only a small part, such as names, dates, scope and contacts, actually differs.

When the shared part is rebuilt from scratch every time, the business pays for the same design work again and again. Worse, it gets a slightly different result each time, so the lessons learned on one project rarely reach the next.

**Realisation prompt:** pick your last three client projects. How much of the task list, folder structure and tracker would have been identical if they had been built from one starting point?

## Identification

This is a pattern of missing reusable structure. The visible symptom is time spent setting up and inconsistent projects. The common assumption is that every client is different, so every setup must be bespoke. The structural cause is that the business has never separated the standard skeleton of its work from the client-specific detail, so the skeleton lives only in people's heads and old files.

It is related to [why onboarding quality changes depending on who runs it](/patterns/why-onboarding-quality-changes-depending-on-who-runs-it/), which looks at the client experience of inconsistency. This pattern looks at the internal workspace: the plan, the files and the tracking that every project needs before real work can start.

## Diagnosis

- **The best setup is a person, not an asset.** One senior person sets projects up well. Their method has never been written down, so it cannot be reused when they are busy or leave.
- **Old projects are used as templates.** People copy the last project and delete what does not apply. Client names, outdated dates and broken links travel with the copy.
- **Setup happens in several tools at once.** The task list, the folder, the budget sheet and the chat group are each created separately, by hand, with no single trigger.
- **Lessons do not flow back.** When a project reveals a missing step, it is fixed in that project only. Nothing updates the starting point for the next one.
- **Variation is not designed.** Real differences between service types, such as a once-off event and a monthly retainer, are handled by improvisation rather than by a small number of defined variants.

## Commercial impact

The commercial value at stake is time-to-revenue, delivery capacity, service quality and margin.

Setup time is rarely billable, and it usually falls on the most experienced people, because they know what a project needs. Every hour they spend building another task list is an hour not spent on client work or winning new business.

Delivery starts later. While the project is being assembled, the client waits for a kickoff, a plan or a first deliverable, and the first invoice that depends on them waits too.

Quality varies. Steps that are missed at setup, such as a sign-off, a legal check or a handover meeting, tend to surface late, when they are expensive to add. Reporting suffers as well: when every project is organised differently, managers cannot compare progress, hours or profitability across clients without manual rework. The Insight on [why small operational problems become expensive at scale](/insights/why-small-operational-problems-become-expensive-at-scale/) explains how a few hours repeated for every client becomes a material cost as the client base grows.

## Common misidentification

The usual response is to ask everyone to "use the same template", and to circulate a document or an old project as that template. Without an owner, a way to update it and a link to the tools where work actually happens, the template drifts and people quietly go back to their own methods.

The opposite mistake is to impose one rigid template on every type of work. When it does not fit, people abandon it, and the business concludes that its work cannot be standardised. The goal is a standard core with a small number of designed variations, not a single form for everything.

## Possibility

The possibility is a business where a new client project is created from a maintained starting point in minutes, not built in days. The standard phases, tasks, roles, folders and review points appear automatically, and the team spends its setup time only on what is genuinely specific to that client.

Lean practitioners call the underlying idea standardised work. [The Lean Enterprise Institute's definition of standardized work](https://www.lean.org/lexicon-terms/standardized-work/) describes precise procedures as the baseline for continuous improvement: once the current best method is written down, it can be improved deliberately rather than reinvented. A project template is that baseline for service work.

Software can carry the baseline. [Microsoft's documentation on project templates](https://learn.microsoft.com/en-us/dynamics365/project-operations/psa/project-templates) describes templates that hold a schedule with task hierarchy and dependencies, estimates and generic team roles, and that can be applied when a project is created, including from a quote. Similar features exist in most project and work-management tools. The value comes from deciding what the template should contain, not from the feature itself. The Moment [when standardisation frees people and when it confines them](/moments/when-standardisation-frees-people-and-when-it-confines-them/) is a useful check on getting that balance right.

## Intervention

Start by separating the skeleton from the detail. Compare three to five recent projects of the same type and list what they had in common: phases, deliverables, approvals, roles, folders and reports. That common list is the first version of the template.

Decide on a small number of variants, for example once-off project, retainer and rollout, rather than one template per client. Give each variant an owner who updates it when a project exposes a missing step, and set a regular review so lessons flow back.

Finally, make creation a single action. Whether through a project tool, a script or a simple checklist that creates every item in one sitting, the aim is that starting a project triggers all of its setup at once. The Insight on [when a checklist is better than an SOP](/insights/when-a-checklist-is-better-than-an-sop-for-routine-business-tasks/) is a practical guide to the lightest workable form.

## Practical next actions

1. **Time the next setup.** Record how many hours, and whose hours, go into setting up the next new client project from signature to first working session.
2. **Compare three recent projects.** List every phase, task, folder and tracker they share, and mark what was genuinely client-specific.
3. **Define two or three variants.** Group your work into a few project types and build one starting template for each from the shared list.
4. **Name a template owner.** Give one person responsibility for keeping each template current, and a simple way for teams to report missing steps.
5. **Remove copying from old projects.** Stop using live client projects as templates, so names, dates and broken links stop travelling between clients.
6. **Review after each project closes.** Ask one question at close-out: what should the template have contained that it did not?

## Diagnostic questions

- How long does it take to go from a signed client to a project that is ready for work?
- If two people set up the same type of project, would the result look the same?
- Where does the current best way of setting up a project live: in a maintained template or in someone's head?
- When a project reveals a missing step, how does that lesson reach the next project?
- Can you compare hours and progress across clients without rebuilding the data first?

## Article summary

Recreating the same project setup for every client is a sign that the standard shape of your work has never been captured. Building a small set of maintained templates, with an owner and a way to learn from each project, shortens the time to first delivery, frees senior people and makes quality and reporting more consistent across clients. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where the constraint sits in your own operation and how Mellorca may be able to help.
