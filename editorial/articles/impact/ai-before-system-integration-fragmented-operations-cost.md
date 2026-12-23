---
hub: impact
record_id: CPS-291
slug: ai-before-system-integration-fragmented-operations-cost
title: AI on Disconnected Systems: The Cost of Skipping Integration First
description: An assistant that can see email and documents but not the job system, stock records or accounts gives partial answers. Staff end up feeding it data by hand, and the promised savings disappear into copy-and-paste.
lead: An assistant that can see email and documents but not the job system, stock records or accounts gives partial answers. Staff end up feeding it data by hand, and the promised savings disappear into copy-and-paste.
category: Technology Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Technology Operations
commercial_domain: Technology Operations
primary_pain: AI tools are deployed while the customer, job, stock and finance data they need remain in separate systems the AI cannot reach, so answers are incomplete and staff must gather data by hand
primary_cost_mechanism: AI licences that deliver partial value, staff hours spent exporting and pasting data into AI tools, wrong decisions from answers based on incomplete information, and integration work that has to be done later anyway, often under pressure and at higher cost
sources:
  - Copilot connectors overview - Microsoft 365 Copilot connectors | https://learn.microsoft.com/en-us/microsoftsearch/connectors-overview
  - Artificial Intelligence Risk Management Framework (AI RMF 1.0) | https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10
related:
  - Thousands of Two-Minute Tasks: The Hidden Cost of Small Manual Work | /impact/high-volume-two-minute-tasks-cumulative-cost-small-manual-work/
  - Same Job, Different Setup: The Cost of Inconsistent Employee Technology | /impact/inconsistent-employee-technology-setups-same-role-productivity-support-cost/
  - Finding Out About Outages From Customers: The Cost of Reactive IT Operations | /impact/infrastructure-not-monitored-users-report-outages-reactive-operations-downtime-cost/
summary: An assistant that can see email and documents but not the job system, stock records or accounts gives partial answers. Staff end up feeding it data by hand, and the promised savings disappear into copy-and-paste.
layout: plain
---
## The assistant that only knows half the story

A building supplies merchant in Polokwane buys AI assistant licences for its branch managers. The pitch was simple: ask a question in plain language and get an answer. In practice, the assistant can read email, documents and spreadsheets in the productivity suite, but the stock system, the point-of-sale system and the accounting package are all separate. When a manager asks which customers have overdue accounts and open orders this week, the assistant has no access to either. So the manager exports two reports, pastes them in, and asks again. The AI works, but only after a person has done the integration by hand.

This is the cost of putting intelligence on top of fragmented operations. The business pays for AI, but the value is capped by whatever data someone remembers to feed it.

## Why AI depends on connected systems

AI assistants and agents can only reason over data they can reach. Vendor documentation is clear on this point. Microsoft's [Copilot connectors overview](https://learn.microsoft.com/en-us/microsoftsearch/connectors-overview) explains that Copilot reaches data beyond Microsoft 365 through connectors, either by indexing external content or by fetching it live from the source system. Prebuilt connectors exist for many popular platforms, but where none exists, a custom connector requires a developer to define a schema, register the connection and write code, and the documentation notes that custom connectors need ongoing maintenance.

For a small business running a local accounting package, an industry-specific job system and a few spreadsheets, that usually means the AI sees email and documents, but not the operational records that matter most.

## How the problem shows up

- **Partial answers.** The AI responds confidently using what it can see, which may be an outdated spreadsheet rather than the live system.
- **Manual feeding.** Staff export, copy and paste data into AI tools to get useful results, which recreates the manual work AI was meant to remove.
- **Inconsistent results.** Two managers asking the same question get different answers because they pasted different extracts.
- **Shadow spreadsheets.** People build unofficial files to bring data together for the AI, adding to the problem described in [unofficial spreadsheets bridging disconnected systems](/impact/unofficial-spreadsheets-bridging-disconnected-systems-shadow-process-cost/).

## How the cost builds up

The figures below are illustrative.

### Licences delivering partial value

Twelve AI licences at around R550 per user per month cost about R79,000 a year. If the most valuable questions cannot be answered without manual data gathering, much of that spend buys a writing assistant rather than an operational tool.

### Data gathering time

If each manager spends forty minutes a day exporting and pasting data, that is around 2,000 hours a year across twelve managers. At R300 an hour, that is about R600,000 in management time, more than the AI itself costs.

### Decisions on incomplete data

A credit decision made on an old extract, or a reorder based on yesterday's stock, can cost far more than the time saved. Data that is both disconnected and inconsistent compounds the risk, as covered in [AI on poor-quality data](/impact/ai-on-poor-quality-data-financial-cost/).

### Integration done twice

When the business eventually connects its systems, workarounds built for the AI must be unpicked. Integration done in a hurry, to rescue an AI project, tends to be more expensive than integration planned first.

## Sequencing: integration before intelligence

The better order is to map what each AI use case needs, check whether that data is reachable, and close the gaps before buying more AI. For each planned use case, ask:

- Which systems hold the data this question depends on?
- Does the AI tool have a supported connector or API route to each of them?
- Is the data in those systems current and consistent enough to rely on?
- Who is responsible for keeping the connection working when a system is updated?

Where the answer is no, the first investment should be integration, not AI. Sometimes this means replacing an isolated system with one that has a proper API. Sometimes it means a scheduled sync into a central database. The broader pattern of growth on unconnected systems is explored in [growth on systems not designed to work together](/impact/business-growth-on-systems-not-designed-to-work-together-integration-scaling-cost/).

Governance matters too. The [NIST AI Risk Management Framework](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10) is a voluntary framework meant to help organisations of any size manage how they use AI. Applying its spirit in a small business means knowing which data sources each AI use relies on and who owns them.

## What better looks like

The Polokwane merchant pauses its AI expansion and spends three months connecting the point-of-sale, stock and accounting systems to a shared reporting database. Only then does it connect the AI assistant to that database. Managers now ask about overdue accounts and open orders and get answers from current data, with no exports. The AI licences that were delivering little are now among the most used tools in the business, for the right reasons. This kind of sequencing is the focus of [systems implementation and integration](/services/systems-implementation-integration/), and it is a core theme across [integration and disconnected systems](/topics/integration-and-disconnected-systems/).

## Practical next actions

1. **List your top five AI questions.** Write down the business questions you most want AI to answer.
2. **Map each question to systems.** Identify every system holding the data each question needs.
3. **Check connectivity.** Confirm whether your AI tool has a supported connector or API route to each system.
4. **Measure manual feeding.** Ask staff how much time they spend exporting and pasting data into AI tools each week.
5. **Fund integration first.** Where key systems are unreachable, prioritise connecting them before adding more AI licences.
6. **Assign connection owners.** Make one person responsible for each integration and for checking it after system updates.

## Common questions

### Can we not just upload exports to the AI each week?

You can as a short-term measure, but it adds manual work and the data is stale as soon as it is exported. It also makes answers depend on who uploaded what, which undermines consistency.

### Do we need to replace our systems before using AI?

Not necessarily. Many systems can be connected through existing APIs or a central reporting database. Replacement is only needed when a system has no practical way to share its data.

### Is integration only a large-company concern?

No. Small businesses often feel the problem more, because a few people carry the burden of moving data between systems. Connecting even two or three core systems can change what AI can do for them.
