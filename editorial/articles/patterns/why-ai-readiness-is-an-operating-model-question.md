---
hub: patterns
record_id: PAT-394
slug: why-ai-readiness-is-an-operating-model-question
title: Why AI Readiness Is an Operating Model Question
description: Licences, data and permissions show whether AI can be used. Decision rights, ownership of AI-assisted output, measures and where saved time goes decide whether it changes anything.
lead: Licences, data and permissions show whether AI can be used. Decision rights, ownership of AI-assisted output, measures and where saved time goes decide whether it changes anything.
category: AI Readiness, Agents & Intelligent Operations
published_date: 2026-12-29
updated_date: 2026-12-29
eyebrow: AI Readiness, Agents & Intelligent Operations
pattern_family: AI Readiness, Agents & Intelligent Operations
observable_condition: The business completes an AI readiness assessment and buys tools, but adoption is uneven, benefits cannot be shown, saved time disappears and nobody is clearly responsible when AI-assisted work is wrong.
primary_identification: Technology-first AI readiness: readiness was defined as a technical state, so decision rights over AI use, ownership of AI-assisted output, changed measures and the destination of freed capacity were never decided by management.
commercial_value_dimensions: Productivity, margin, operational and data risk, and return on AI spending
sources:
  - Introduction to the Agentic AI adoption maturity model | https://learn.microsoft.com/en-us/agents/adoption-maturity-model/
  - Plan for AI adoption - Cloud Adoption Framework | https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/plan
  - Accountability (OECD AI Principle) - OECD.AI | https://oecd.ai/en/dashboards/ai-principles/P9
related:
  - Why Every AI Workflow Needs an Escalation Design | /patterns/why-every-ai-workflow-needs-an-escalation-design/
  - Why buying AI does not automatically create business value | /patterns/why-buying-ai-does-not-automatically-create-business-value/
  - When your business wants agents but has no defined workflow | /patterns/when-your-business-wants-agents-but-has-no-defined-workflow/
summary: Licences, data and permissions show whether AI can be used. Decision rights, ownership of AI-assisted output, measures and where saved time goes decide whether it changes anything.
layout: plain
---
## Observable condition

A Pretoria engineering consultancy asks its IT provider for an AI readiness assessment. The report arrives a month later. It covers licences, data storage, Microsoft 365 permissions, a shortlist of tools and a training plan. The directors approve it, the licences are bought and the training sessions are well attended.

Six months on, the picture is mixed. Some engineers use AI daily to draft reports and summarise specifications. Others do not use it at all. The project managers say proposals go out a little faster, but nobody can show it. Nobody has decided whether the time saved on report writing should go to more billable work, better quality checks or fewer late nights. The quality reviewer still reads every report line by line as before, now with an extra worry about which paragraphs were generated. When a client queries a figure in an AI-assisted report, it takes a week of emails to work out who was responsible for checking it.

The technology is in place. The way the business decides, assigns work, measures results and holds people accountable has not changed at all.

## Realisation

The realisation is that AI readiness is mostly a question about how the business runs, not about which tools it owns. Licences, data and security settings are necessary, but they only answer whether AI *can* be used. They do not answer who decides where it is used, who owns the outcome when it is used, how roles change, how the saved time is redirected, or how anyone will know whether it worked.

Those are operating model questions: decision rights, roles, accountability, measures, funding and the rhythm of review. A business can pass every technical readiness check and still be unready, because nobody has the authority or the information to turn individual use into a changed way of working.

**Realisation prompt:** if your business stopped all AI use tomorrow, which decision, role, target or report would have to change back? If the answer is "none", the AI has not yet touched the operating model.

## Identification

This is a pattern of technology-first AI readiness. The visible symptom is uneven adoption, benefits nobody can measure and confusion about responsibility when AI-assisted work goes wrong. The common assumption is that more training or a better tool will close the gap. The structural cause is that readiness was defined as a technical state, so the questions that only management can answer were never asked.

It sits close to the pattern of [employees using AI while the operating model stays the same](/patterns/when-employees-use-ai-but-the-operating-model-stays-the-same/), which describes staff adopting tools on their own. This pattern starts one step earlier: the business deliberately prepares for AI, but frames that preparation in a way that leaves the operating model out of scope.

## Diagnosis

- **Readiness is scoped as an IT project.** The assessment is commissioned from, and answered by, people who control systems but not budgets, roles or targets.
- **Decision rights over AI use are undefined.** Nobody is named to decide which processes AI may change, so each person decides for themselves and adoption follows enthusiasm rather than value.
- **Accountability for AI-assisted output is assumed, not assigned.** When a document or decision is partly generated, it is unclear whether the author, the reviewer or the person who chose the tool owns its accuracy.
- **Freed capacity has no destination.** Time saved is absorbed quietly because no manager has decided what it should be spent on.
- **Measures did not change.** Targets, reports and reviews still track the old work, so there is no baseline and no way to see whether AI made any difference.

Public guidance points the same way. [Microsoft's agentic AI adoption maturity model](https://learn.microsoft.com/en-us/agents/adoption-maturity-model/) says agentic AI "requires a new enterprise operating model" and assesses maturity across strategy, process, governance, technology and organisation and culture, not technology alone. The [OECD principle on accountability](https://oecd.ai/en/dashboards/ai-principles/P9) holds that the people involved with AI systems should be accountable for their proper functioning, with traceability of processes and decisions. Neither can be met through a licence purchase.

## Commercial impact

The commercial value at stake is productivity, margin, risk and the return on AI spending.

Productivity gains stay private. Individuals work faster, but because nobody redirects the time, the business sees no more output, no shorter turnaround and no lower cost.

Margin is exposed when AI-assisted work goes out without clear ownership of checking. Rework, client queries and, in professional services, disputes about accuracy all land on senior people who were not involved in the original work.

Risk grows quietly. Without decided rules on where AI may be used, sensitive client material and judgement-heavy work can end up in tools nobody approved for that purpose.

The return on AI spending cannot be shown, so the next budget conversation is based on opinion. Some leaders conclude AI does not work; others want to spend more. Neither view has evidence behind it.

## Common misidentification

The usual diagnosis is a skills gap, and the usual response is more training. Training helps people use tools, but it cannot decide which processes should change or who owns the result.

A second diagnosis is the wrong tool. The business switches products or adds another, and the same questions remain unanswered with a new logo on top.

A third is to appoint an "AI champion" without authority. The champion can encourage use, but cannot change roles, targets or approval rules, so the operating model stays where it was.

## Possibility

In a better state, AI readiness is owned by the leadership team and covers both the technical foundations and the operating questions. One person is accountable for deciding where AI may change work. Each AI-supported process has a named owner who answers for its output. Roles and review steps are adjusted deliberately, the freed time has a planned destination, and a small number of measures are recorded before and after the change. [Microsoft's guidance on planning AI adoption](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/plan) separates use cases that improve individual work from those that change how the business operates; making that distinction explicit helps leaders see which uses need operating changes and which can stay personal.

The Insight on [why AI projects need operational owners](/insights/why-ai-projects-need-operational-owners/) describes the ownership role in more detail.

## Intervention

Reframe the readiness question at leadership level and answer it for one or two processes before extending it. Technology work continues, but it follows the operating decisions instead of standing in for them. Where a wider view helps, [digital operations improvement](/services/digital-operations-improvement/) work can map roles, decisions and measures alongside the systems. More reading on strategy and structure sits under [systems strategy and growth](/topics/systems-strategy-and-growth/).

## Practical next actions

1. **Name the decision owner.** Make one senior person accountable for deciding which processes AI may change, and record those decisions.
2. **Separate personal use from process change.** List current AI uses and mark which only help individuals and which alter how a process runs.
3. **Assign output ownership.** For each process AI changes, write down who answers for the accuracy of AI-assisted output and who checks it.
4. **Decide where saved time goes.** Agree in advance whether freed capacity goes to more work, better quality, faster turnaround or reduced overtime.
5. **Capture a baseline.** Record turnaround, rework or volume for the chosen process before the change, even roughly, and measure it again after three months.
6. **Review quarterly at leadership level.** Put AI use, results and incidents on the management agenda, not only the IT report.

## Common questions

### Does this mean the technical readiness work was wasted?

No. Licences, data access and security settings are still needed. The point is that they are one part of readiness, and the operating decisions about roles, ownership and measures need to be made alongside them.

### Who should own AI readiness in a small business?

Usually a member of the leadership team who can change roles, targets and budgets. IT can advise on tools and risks, but the decisions about how work changes belong with management.

### How many processes should we start with?

One or two is enough. Working through the operating questions for a single process shows leaders what needs deciding and gives a measured result before the approach is extended.

## Diagnostic questions

- Who in the business decides which processes AI may change, and is that written down?
- When AI-assisted work contains an error, who answers for it?
- What has the time saved by AI been spent on, and who decided that?
- Which targets, reports or reviews changed when AI was introduced?
- Does AI appear on the leadership agenda, or only in the IT report?

## Article summary

A business can own the right tools and still be unready for AI, because readiness depends on decisions about roles, ownership, measures and where freed time goes. When readiness is scoped as a technical project, adoption follows enthusiasm, benefits stay private and responsibility for AI-assisted work stays unclear. Treating readiness as a leadership question, answered first for one or two processes, turns tool access into a changed way of working that can be measured. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can look at how AI fits your operating model and how Mellorca may be able to help.
