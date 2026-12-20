---
hub: insights
record_id: INS-197
slug: how-to-design-ai-workflows-around-business-outcomes
title: How to Design AI Workflows Around Business Outcomes
description: AI workflows are often designed around what the technology can do rather than what the business needs. How to start from the outcome, define measures that matter to customers and the business, and build only the AI steps that move them.
lead: AI workflows are often designed around what the technology can do rather than what the business needs. How to start from the outcome, define measures that matter to customers and the business, and build only the AI steps that move them.
category: AI and Automation
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: AI and Automation
sources:
  - AI strategy - Guidance to set your organization's AI strategy - Cloud Adoption Framework | https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/strategy
  - Google SRE - Defining slo: service level objective meaning | https://sre.google/sre-book/service-level-objectives/
related:
  - How to Give AI the Context It Needs Without Giving It Everything | /insights/how-to-give-ai-the-context-it-needs-without-giving-it-everything/
  - How to Decide Between Rules-Based Automation and AI | /insights/how-to-decide-between-rules-based-automation-and-ai/
  - How to Avoid Automating Bad Decisions With AI | /insights/how-to-avoid-automating-bad-decisions-with-ai/
summary: AI workflows are often designed around what the technology can do rather than what the business needs. How to start from the outcome, define measures that matter to customers and the business, and build only the AI steps that move them.
layout: plain
---
Many AI initiatives start with a demonstration. Someone sees a model summarise a contract, draft a reply or extract data from an invoice, and the question becomes where to use it. The workflow is then designed around the capability: here is what the AI can do, so let us find a place to put it.

The trouble is that a capability is not an outcome. A summarised contract is only valuable if it helps the business sign faster, reduce risk or avoid errors. Designing from the outcome backwards produces workflows that are smaller, cheaper and easier to justify.

## Why capability-first design struggles

Microsoft's Cloud Adoption Framework guidance on [AI adoption](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/strategy) observes that without a clear strategy, teams can experiment without producing enough value and AI investment can become fragmented. It recommends that leaders define the business outcomes AI is expected to support and define how the organisation measures the value of AI investments. Capability-first projects often skip that step, which is why they end with a working system and an argument about whether it was worth it.

## Step one: state the outcome in business terms

Write one sentence that describes what will be different for a customer, an employee or the business. Good examples are specific:

- Customers receive an accurate quote within two working hours instead of two days.
- Supplier invoices are captured correctly the day they arrive, so month-end closes three days earlier.
- Support staff spend less than a quarter of their time on routine status questions.

Weak examples describe the technology: "use AI to process emails" or "deploy a chatbot". If the sentence still makes sense with the AI removed, it is an outcome.

## Step two: choose a handful of measures

Google's Site Reliability Engineering book, in its chapter on [service level objectives](https://sre.google/sre-book/service-level-objectives/), offers advice that transfers well to business workflows. It recommends starting from what users care about rather than what is easy to measure, warns that tracking too many indicators makes it hard to focus, and suggests that a handful of representative indicators are usually enough. It also points out that averages can hide poor experiences in the tail, which is why percentiles are often more useful.

For an AI-assisted quoting workflow, that might mean three measures: the time by which ninety percent of quotes are sent, the percentage of quotes needing correction after sending, and the conversion rate. Note that none of these measures the AI directly. They measure the outcome the AI is meant to improve.

## Step three: map the current workflow against the outcome

Walk through how the work happens today and mark where time is lost, where errors arise and where staff do work that does not move the outcome. In the quoting example, the delay might not be writing the quote at all. It might be waiting for stock confirmation from the warehouse, or for a manager's approval on discounts. If so, AI drafting will not help much, and a rule or an integration will.

## Step four: design only the AI steps that move the measures

With the constraint identified, ask whether AI is the best way to relieve it. AI is strongest at reading and interpreting unstructured input, drafting text, classifying and summarising. It is weaker where precision, consistency and explainability are critical. Place AI where it removes a genuine constraint, put rules and people around it, and leave the rest of the workflow alone.

## Step five: measure before and after

Record the chosen measures for a few weeks before launch, then continue after. Without a baseline, the business cannot tell whether the AI improved the outcome or whether something else changed. Review monthly, and be willing to remove an AI step that does not move the numbers. Also watch for side effects: a faster quote that needs correcting more often, or a shorter support queue that produces more complaints, means the outcome has not really improved. Pairing a speed measure with a quality measure guards against this.

## An illustration

Consider a hypothetical Bloemfontein agricultural supplier whose farmers complained about slow quotes. The first proposal was an AI that would write quotes from farmers' WhatsApp messages. Mapping the workflow showed that drafting took fifteen minutes, but waiting for branch stock checks took most of a day. The supplier connected branch stock levels to its quoting system, used AI only to turn voice notes and messages into a structured request, and set a target that ninety percent of quotes go out within three working hours. The AI step was small, but because it sat inside a redesigned workflow, the outcome improved sharply.

## Keep the outcome visible

Put the outcome sentence and the measures at the top of the workflow's documentation and in the operational owner's monthly review. When someone proposes adding a new AI capability, ask which measure it will move. Our article on [designing workflows around outcomes instead of departments](/insights/how-to-design-a-workflow-around-outcomes-instead-of-departments/) covers the broader design principle, and the [AI workflow readiness checklist](/insights/how-to-move-an-ai-workflow-from-experiment-to-production-a-readiness-checklist/) helps once the design is settled.

More reading is gathered under our [AI and automation topic](/topics/ai-and-automation/). If you want help turning an AI idea into an outcome-led design, our [AI workflow service](/services/business-automation-ai-workflows/) starts from the outcome and works back.

## Practical next actions

1. Write one sentence describing the business outcome for each AI idea, with the AI removed.
2. Choose two to four measures that reflect what customers and the business care about, using percentiles where timing matters.
3. Record a baseline for those measures before changing anything.
4. Map the current workflow and identify the real constraint before deciding where AI fits.
5. Review the measures monthly and remove AI steps that do not improve them.

## Common questions

### What if we cannot measure the outcome easily?

Start with a manual sample. Check twenty cases a month by hand for time, accuracy or customer response. Rough measures are far better than none, and they show whether better tracking is worth building.

### Should we measure the AI's accuracy as well?

Yes, as a supporting measure. Accuracy explains why the outcome is or is not improving, but it should not replace the outcome measure itself.

### How long before an AI workflow should show results?

For most operational workflows, a clear trend should appear within two or three months. If the measures have not moved by then, revisit whether the AI is addressing the real constraint.
