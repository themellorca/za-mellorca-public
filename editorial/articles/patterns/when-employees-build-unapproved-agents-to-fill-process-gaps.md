---
hub: patterns
record_id: PAT-390
slug: when-employees-build-unapproved-agents-to-fill-process-gaps
title: When Employees Build Unapproved Agents to Fill Process Gaps
description: A weekend-built flow or chat agent quietly becomes the way a process runs, until its builder goes on leave. Why staff-built automation needs an inventory and a route to adoption.
lead: A weekend-built flow or chat agent quietly becomes the way a process runs, until its builder goes on leave. Why staff-built automation needs an inventory and a route to adoption.
category: AI Readiness, Agents & Intelligent Operations
published_date: 2026-12-28
updated_date: 2026-12-28
eyebrow: AI Readiness, Agents & Intelligent Operations
pattern_family: AI Readiness, Agents & Intelligent Operations
observable_condition: Employees build their own flows, bots and AI agents to cover process gaps; they run on personal sign-ins and unreviewed connectors, and processes stop when the builder is away or leaves.
primary_identification: Shadow process automation: useful staff builds become process infrastructure with no inventory, owner, service identity, data review or route to official adoption.
commercial_value_dimensions: Resilience, data protection risk, customer experience and retained improvement value
sources:
  - Data policies - Power Platform | https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention
  - Microsoft Power Platform Center of Excellence (CoE) Starter Kit transition to Power Platform admin center - Power Platform | https://learn.microsoft.com/en-us/power-platform/guidance/coe/starter-kit
related:
  - When an AI Assistant Saves Time but the Process Still Bottlenecks | /patterns/when-an-ai-assistant-saves-time-but-the-process-still-bottlenecks/
  - When Nobody Knows Who Is Accountable for AI-Executed Work | /patterns/when-nobody-knows-who-is-accountable-for-ai-executed-work/
  - Why AI Cannot Fix Fragmented Systems by Itself | /patterns/why-ai-cannot-fix-fragmented-systems-by-itself/
summary: A weekend-built flow or chat agent quietly becomes the way a process runs, until its builder goes on leave. Why staff-built automation needs an inventory and a route to adoption.
layout: plain
---
## Observable condition

A Durban property management company has a maintenance coordinator who was tired of copying tenant repair requests from email into the job spreadsheet. Over a few weekends she built a small automation on her own work account. It reads the maintenance mailbox, asks an AI model to classify each request by urgency and trade, adds a row to the spreadsheet and sends the tenant an acknowledgement. Later she added a chat agent on the company intranet that answers tenants' common questions about lease rules.

It works well, and her manager is pleased. Nobody in IT knows it exists. The flow runs under her personal sign-in, uses a connector to an AI service the business has no agreement with and sends tenant names and unit numbers to it. The chat agent answers from a copy of the lease template she uploaded last year.

When she goes on leave for three weeks, her password expires. Repair requests stop reaching the spreadsheet, tenants receive no acknowledgement and nobody understands why until a burst geyser has waited four days.

## Realisation

The realisation is that staff-built agents and automations are not the same as staff using an unapproved app. When an employee builds something that performs a step in a process, the business starts to depend on it. It becomes process infrastructure, but without an owner, documentation, support, a data agreement or a way to see that it has stopped.

These builds are also evidence. People rarely spend weekends automating work that is running smoothly. Each staff-built agent marks a place where the official process left a gap: re-keying between systems, a question asked fifty times a week, a hand-off nobody designed.

**Realisation prompt:** if you asked your team to list every flow, bot, agent or scheduled script they have set up for their own work, how many would you already know about, and which of them would stop a process if they failed?

## Identification

This is a pattern of shadow process automation: staff-built agents and automations filling process gaps outside any design, support or governance. The visible symptom is a process that works well until someone is away, changes role or leaves. The common assumption is that this is a discipline issue and that staff should stop building things. The structural cause is that low-code and AI tools now make it easy for anyone to automate, while the business has no route for turning a useful personal build into a supported part of the process, and no inventory of what has already been built.

It differs from the broader pattern of [every team picking its own AI tool with nobody setting the rules](/patterns/when-every-team-picks-its-own-ai-tool-and-nobody-sets-the-rules/), which is about tool choice and usage policy. This pattern is about what staff build with those tools, and the moment a personal convenience becomes something the business depends on.

## Diagnosis

- **Builds run on personal identities.** Flows and agents use the builder's own sign-in and connections, so they fail when that person's password, licence or role changes.
- **Data leaves through connectors nobody reviewed.** A builder can link business data to an outside AI service in a few clicks, without anyone checking where it goes or under what terms.
- **Agents answer from private copies.** A chat agent built from an uploaded document keeps answering from that version after the official one changes.
- **There is no inventory.** Nobody can list what has been built, by whom, on which data, so nobody knows what a departure or a password reset will break.
- **There is no path to adoption.** A good build has nowhere to go: no review, no handover to a support owner and no way to make it official, so it stays personal and fragile.

The platforms anticipate this. [Microsoft's documentation on Power Platform data policies](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention) describes them as guardrails that help reduce the risk of users unintentionally exposing organisational data, by controlling which connectors makers can use in apps, flows and agents. It also explains that when a policy blocks a connector, existing flows that use it can be suspended, which is why a business needs to know what has been built before it changes the rules.

## Commercial impact

The commercial value at stake is resilience, risk, customer experience and the improvement value already sitting in these builds.

Resilience suffers because critical steps depend on one person's account. A leave period, resignation or licence change can halt a process silently, and the business finds out from customers.

Risk grows when personal information moves to services the business has not assessed. Tenant, customer or employee details sent to an outside AI service through an unreviewed connector are processed without the checks the business would normally apply.

Customer experience is affected twice: first when the automation fails without warning, and again when an agent gives answers from an out-of-date document.

There is also value on the positive side. These builds often solve real problems cheaply. Banning them outright throws away working improvements and the knowledge of where the process needed them.

## Common misidentification

The usual response is to block the tools. That stops new builds, but existing ones break without warning, and the gaps that caused them remain, so staff move to tools that are harder to see.

A second response is to ignore the builds because they work. They work until the builder is unavailable, and by then the business depends on them.

A third is to hand every build to IT to rebuild properly. That can be right for critical ones, but it is slow, and it treats a sign of process need as a technical clean-up task.

## Possibility

In a better state, the business has a simple, known way for staff to declare what they have built. Each build is listed with its owner, the data it touches and the process step it performs. Builds that matter are reviewed, moved onto a service account rather than a personal sign-in, documented and given a support owner. Connectors to outside AI services are allowed only where the data terms have been checked. Builds that duplicate or contradict the official process are retired, and the gaps they revealed are fed into process improvement.

Platforms increasingly support this. Microsoft's note on the [Power Platform Center of Excellence Starter Kit transition](https://learn.microsoft.com/en-us/power-platform/guidance/coe/starter-kit) points administrators to an inventory experience for viewing and governing apps, flows and agents created across the tenant, together with usage views that identify top resources and their owners. The discovery note on [why automations should not run on personal credentials](/discovery/why-automations-should-not-run-on-personal-credentials/) covers the identity side in more detail.

## Intervention

Start by finding out what exists, without blame. The aim is to learn where the process needed help and which builds now carry real work. This sits within the wider [AI and automation](/topics/ai-and-automation/) topic, and builds that become business-critical are a natural fit for [managed digital operations](/services/managed-digital-operations/), where someone other than the original builder monitors and supports them.

## Practical next actions

1. **Run an amnesty inventory.** Ask every team to list the flows, bots, agents and scheduled scripts they have built, with no penalty for declaring them.
2. **Record four facts for each.** Note the owner, the process step it performs, the data it touches and the account it runs under.
3. **Rank by dependence.** Mark which builds would stop a customer-facing or financial process if they failed tomorrow.
4. **Move critical builds off personal accounts.** Run them under a service identity, document them and assign a support owner and backup.
5. **Review outside connectors.** Check where each one sends business or personal data, and allow only those with acceptable terms.
6. **Create an adoption route.** Give staff a short, known process for proposing a build to become an official part of the workflow.

## Common questions

### Should we stop employees from building their own automations?

Blocking everything tends to break builds people already rely on and pushes new ones out of sight. A better approach is to inventory what exists, protect the critical ones and give staff a route to make good builds official.

### How is this different from staff using unapproved apps?

An unapproved app is used by a person. A staff-built agent or flow performs a process step on its own, so the business comes to depend on it without knowing.

### What is the first sign that a staff-built automation has become critical?

Usually it is a process that stops when one person is away or changes role. If a step only works while a particular employee is signed in, it needs an owner and a supported setup.

## Diagnostic questions

- Could you list every automation, bot or agent that staff have built for their own work?
- Which processes would stop if one particular employee's account were disabled today?
- Do any staff-built tools send customer, tenant or employee data to an outside AI service?
- When an agent answers from a document, does it use the current official version?
- Is there a known way for an employee to turn a useful personal build into a supported process step?

## Article summary

When employees build their own agents and automations to fill process gaps, they often solve real problems, but the business starts to depend on work that runs on personal accounts, uses unreviewed data connections and has no owner. The risk shows up when someone is away or leaves. Inventorying what exists, protecting the builds that matter and creating a route to make them official keeps the value and removes the fragility. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine which staff-built tools now carry your processes and how Mellorca may be able to help.
