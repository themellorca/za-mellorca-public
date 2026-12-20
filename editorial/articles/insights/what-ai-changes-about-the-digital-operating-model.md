---
hub: insights
record_id: INS-198
slug: what-ai-changes-about-the-digital-operating-model
title: What AI Changes About the Digital Operating Model
description: AI is not just another application on the stack. It changes who does which work, how decisions are governed, what must be monitored and how quickly systems need to adapt. What shifts in a business's digital operating model, and what stays the same.
lead: AI is not just another application on the stack. It changes who does which work, how decisions are governed, what must be monitored and how quickly systems need to adapt. What shifts in a business's digital operating model, and what stays the same.
category: AI in Business Operations
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: AI in Business Operations
sources:
  - AI strategy - Guidance to set your organization's AI strategy - Cloud Adoption Framework | https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/strategy
  - MLOps: Continuous delivery and automation pipelines in machine learning - Cloud Architecture Center - Google Cloud Documentation | https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning
related:
  - What Existing Systems Need to Change Before AI Can Scale | /insights/what-existing-systems-need-to-change-before-ai-can-scale/
  - Why AI Pilots Do Not Automatically Become Business Operations | /insights/why-ai-pilots-do-not-automatically-become-business-operations/
  - Why AI Projects Need Operational Owners | /insights/why-ai-projects-need-operational-owners/
summary: AI is not just another application on the stack. It changes who does which work, how decisions are governed, what must be monitored and how quickly systems need to adapt. What shifts in a business's digital operating model, and what stays the same.
layout: plain
---
A digital operating model is the way a business organises people, processes, systems and data to get its work done. Most smaller businesses never write theirs down, but they have one: who owns which systems, how new tools are chosen, who fixes things when they break, how data moves between teams and how decisions are made about technology.

For the last two decades, adding software mostly fitted inside that model. A new accounting package or CRM changed processes, but the basic arrangement stayed the same: people did the judgement, systems stored records and ran fixed logic. AI changes that arrangement, and the operating model needs to change with it.

## Change one: some judgement moves into systems

Microsoft's Cloud Adoption Framework guidance on [AI adoption](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/strategy) distinguishes three kinds of AI: traditional AI for predictions, classification and anomaly detection; generative AI for drafting, answering and summarising; and agentic AI, which uses models with instructions and tools to pursue a goal and take actions within defined permissions. Each takes on work that used to need a person's judgement.

That means the operating model must say, for each process, which judgements remain with people, which are assisted by AI and which are delegated. It also means job descriptions change. A credit clerk who used to read every application now reviews the AI's summary and handles exceptions. A support agent who answered routine questions now deals with the cases the AI could not resolve. Those are different jobs and need different training.

## Change two: governance becomes continuous

Traditional software was governed at purchase and at change: someone approved the tool and someone approved each update. AI needs governance between changes too, because its behaviour can shift without anyone touching it. The same guidance recommends central ownership of organisation-wide AI policies and standards, with business groups pursuing opportunities within those boundaries, and says an AI strategy should document decision rights and how value is measured.

In a smaller business, "central" might simply be the managing director and one operations manager. What matters is that there is a short list of rules everyone follows: which AI tools are approved, which data may be used with them, which decisions need human approval, and who signs off a new use.

## Change three: monitoring extends to quality

Ordinary systems are monitored for availability: is it up, did the job run? AI systems also need to be monitored for quality: are the answers still right? Google Cloud's guidance on [MLOps](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning) notes that models can fail to adapt to changes in the data that describes their environment, and recommends actively monitoring quality in production. For the operating model, this adds a new routine: someone samples AI outputs regularly and compares them with what a competent person would have done.

## Change four: data becomes operational infrastructure

AI uses the business's documents, records and policies as its working material. Outdated price lists, inconsistent customer records and old procedures were inconvenient before; now they become wrong answers given at scale. Data ownership, which many smaller businesses handle informally, needs to become explicit. Someone must own each important source, keep it current and tell the AI's owner when it changes.

## Change five: access and skills spread wider

The Microsoft guidance also notes that broad access to approved AI tools helps organisations find valuable uses, because employees understand their own processes, and it pairs that access with training. In operating-model terms, technology capability is no longer concentrated in an IT person or an external supplier. Staff across the business are configuring prompts, building small automations and relying on AI outputs. The model needs a way to capture good ideas, share approved patterns and stop risky ones.

## What stays the same

Several foundations do not change, and AI makes them more important: clear process ownership, a system of record for each type of data, documented workflows, sensible integration and a habit of reviewing what the business depends on. Businesses with these in place absorb AI far more easily than those without them. Our article on [why AI readiness is really systems readiness](/insights/why-ai-readiness-is-really-systems-readiness/) makes this case in detail.

## An illustration

Consider a hypothetical East London engineering firm with ninety staff. Over a year, employees adopted AI tools for drafting tenders, summarising site reports and answering internal policy questions, each chosen individually. A short operating-model review produced five changes: an approved list of AI tools and permitted data, an operational owner for each AI use, a monthly sample of outputs, named owners for the tender library and policy documents, and a shared page of approved prompts and patterns. None of this required new software, but it turned scattered experiments into a managed part of the business.

## Writing it down

A one-page operating model is enough to start: the processes where AI is used, the decisions it supports, the owners, the rules, the data sources and the review routine. Our article on [what a CEO should understand about digital operations](/insights/what-should-a-ceo-understand-about-digital-operations/) gives the broader context. Related reading sits under our [systems strategy and growth topic](/topics/systems-strategy-and-growth/), and our [architecture and roadmap service](/services/digital-systems-architecture-roadmap/) helps businesses redesign their operating model as AI becomes part of it.

## Practical next actions

1. List where AI is already used in the business, including tools adopted by individual staff.
2. For each process, record which judgements stay with people, which are AI-assisted and which are delegated.
3. Agree a short set of AI rules covering approved tools, permitted data, human approvals and sign-off for new uses.
4. Add a quality-sampling routine for each AI use alongside normal availability monitoring.
5. Name owners for the documents and data each AI system relies on, and update job descriptions where work has shifted.

## Common questions

### Do we need a formal operating model document?

A short written page is enough for most smaller businesses. Its value is in making ownership, rules and routines explicit, not in its length or format.

### Who should own AI governance in a small business?

Usually a senior leader with authority over operations, supported by whoever manages systems. The important thing is that one person can approve or stop a new AI use.

### Will AI reduce the need for staff?

It often changes roles more than it removes them. Work shifts towards reviewing, handling exceptions and keeping data and documents current, which still needs capable people.
