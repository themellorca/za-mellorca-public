---
hub: insights
record_id: INS-194
slug: how-to-decide-between-rules-based-automation-and-ai
title: How to Decide Between Rules-Based Automation and AI
description: Not every automation needs AI, and not every AI use needs an agent. A practical test for choosing between fixed rules, AI-assisted steps and autonomous agents, based on the work, the risk and the cost of running it.
lead: Not every automation needs AI, and not every AI use needs an agent. A practical test for choosing between fixed rules, AI-assisted steps and autonomous agents, based on the work, the risk and the cost of running it.
category: AI and Automation
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: AI and Automation
sources:
  - Building Effective AI Agents | https://www.anthropic.com/engineering/building-effective-agents
  - AI strategy - Guidance to set your organization's AI strategy - Cloud Adoption Framework | https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/strategy
related:
  - How to Give AI the Context It Needs Without Giving It Everything | /insights/how-to-give-ai-the-context-it-needs-without-giving-it-everything/
  - Why giving AI access to more systems is not automatically better | /insights/why-giving-ai-access-to-more-systems-is-not-automatically-better/
  - How to Build AI Into Existing Operations Instead of Beside Them | /insights/how-to-build-ai-into-existing-operations-instead-of-beside-them/
summary: Not every automation needs AI, and not every AI use needs an agent. A practical test for choosing between fixed rules, AI-assisted steps and autonomous agents, based on the work, the risk and the cost of running it.
layout: plain
---
A few years ago, the automation question was simple: can this task be written down as rules? If yes, automate it. If no, leave it to a person. AI has added a third and fourth answer. Some steps can now be handled by a model that reads, classifies or drafts. Some whole tasks can be handed to an agent that decides its own steps. The result is a new kind of mistake: using AI where a rule would do, or forcing rules onto work that is genuinely variable.

The right choice depends on three things: the nature of the input, the cost of a wrong outcome, and what the business is prepared to run and monitor afterwards.

## Understand the options

It helps to separate four approaches.

- **Rules-based automation.** Fixed logic: if the invoice total is above R50,000, route it to the financial manager. Predictable, cheap to run, easy to test and explain.
- **Rules with an AI step.** The workflow is fixed, but one step uses AI, for example reading a supplier's PDF invoice to extract the fields, after which ordinary rules take over.
- **AI-orchestrated workflow.** A sequence of AI steps along a predefined path, such as classifying an email, drafting a reply and checking it against policy.
- **Agent.** The AI decides which steps to take and which tools to use to reach a goal.

Anthropic's engineering guide on [building effective agents](https://www.anthropic.com/engineering/building-effective-agents) makes the same distinction: workflows orchestrate models and tools through predefined code paths, while agents direct their own process. It recommends finding the simplest solution possible and adding complexity only when needed, notes that this often means not building an agent at all, and warns that the autonomy of agents brings higher costs and the potential for compounding errors.

## Test one: what does the input look like?

Rules work well on structured input: fields in a form, values in a database, a status in the CRM. They struggle with unstructured input: free-text emails, scanned documents, voice notes, photos. If the main difficulty in a task is understanding messy input, an AI step is often the right tool, but only for that step. Once the AI has turned the email into a category and the PDF into fields, rules can take over again.

## Test two: can the decision be written down?

If experienced staff can state the decision criteria clearly and agree on them, write them as rules. Rules can be reviewed, tested against past cases and explained to a customer or auditor. If the criteria cannot be written down because the work genuinely varies from case to case, AI may help, but the business should be honest about whether the variation is real or simply undocumented habit.

## Test three: what does a mistake cost?

Low-cost mistakes, such as a mis-tagged internal email, tolerate AI's occasional errors. High-cost mistakes, such as a payment to the wrong account or a wrong quote to a major client, demand predictable logic or human confirmation. A useful rule of thumb: the higher the cost of error, the more the final action should rest on rules or people, even if AI helps prepare it.

## Test four: what will it cost to run?

Microsoft's Cloud Adoption Framework guidance on [AI adoption strategy](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/strategy) distinguishes traditional, generative and agentic AI, and advises organisations to choose the solution that meets their requirements with the least operational responsibility, noting that greater customisation generally needs more specialised skills and greater operational ownership. For a smaller business, that principle matters. An agent needs monitoring, evaluation, cost tracking and someone who understands its behaviour. A rule needs a test and an owner.

## A worked example

Consider a hypothetical Pretoria property maintenance company that receives around four hundred tenant requests a month by email and WhatsApp. It first imagined an agent that would read each request, decide urgency, book a contractor and reply to the tenant. Applying the tests changed the design:

- The input was unstructured, so an AI step to classify each request by type, location and urgency made sense.
- The urgency criteria could be written down (water leaks and electrical faults within four hours, others within three working days), so urgency became a rule applied to the AI's classification.
- Booking a contractor carried cost and liability, so the system proposed a booking and a coordinator confirmed it.
- Replies to tenants used approved templates filled with the booking details.

The result used AI where it added value and rules everywhere else. It was cheaper to run, easier to test and easier to explain to landlords than the agent would have been.

## When an agent is the right answer

Agents earn their place where the number of steps cannot be predicted, the path varies widely and a person would otherwise spend time exploring: researching a complex supplier query across several systems, for example. Even then, give the agent narrow tools, clear stopping conditions and checkpoints for human approval. Our article on [choosing a business process for an AI agent](/insights/how-to-choose-a-business-process-for-an-ai-agent/) goes into that selection in more depth, and [what makes an automation worth building](/insights/what-makes-an-automation-worth-building/) covers the value question that comes before any of this.

## Revisit the choice

The decision is not permanent. A task handled by AI today may become rules-based once the business has seen enough cases to write the criteria down. A rule that keeps producing exceptions may need an AI step. Review the approach whenever error rates, volumes or costs shift. Further reading is collected under our [AI and automation topic](/topics/ai-and-automation/), and our [AI workflow design service](/services/business-automation-ai-workflows/) can help apply these tests to your own processes.

## Practical next actions

1. List the steps in one candidate process and mark each as structured or unstructured input.
2. For each decision, try to write the criteria down; where staff agree, make them rules.
3. Rate the cost of a wrong outcome for each step and keep high-cost actions with rules or people.
4. Use AI only for the steps that need it, and estimate the monitoring and running cost before building.
5. Review the chosen approach every six months against error rates, volumes and costs.

## Common questions

### Is AI always more expensive than rules?

Usually it costs more to run and monitor per transaction, but it can be cheaper overall when it replaces substantial manual reading or sorting. The comparison should include the human time saved and the oversight the AI step requires.

### Can we start with AI and replace it with rules later?

Yes, and that is often sensible. Logging the AI's inputs and outputs gives you the cases you need to write reliable rules once patterns are clear.

### What if our staff cannot agree on the rules?

That is a process problem to resolve before automating. Disagreement usually means the policy has never been set, and AI trained on inconsistent decisions will simply be inconsistent faster.
