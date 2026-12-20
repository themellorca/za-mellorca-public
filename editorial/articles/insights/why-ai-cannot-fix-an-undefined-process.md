---
hub: insights
record_id: INS-192
slug: why-ai-cannot-fix-an-undefined-process
title: Why AI Cannot Fix an Undefined Process
description: When nobody has agreed the outcome, inputs, rules or owner of a process, an AI tool fills the gaps with guesses. What an undefined process looks like, why AI hides the problem, and the minimum definition to agree first.
lead: When nobody has agreed the outcome, inputs, rules or owner of a process, an AI tool fills the gaps with guesses. What an undefined process looks like, why AI hides the problem, and the minimum definition to agree first.
category: AI and Automation
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: AI and Automation
sources:
  - Artificial Intelligence Playbook for the UK Government (HTML) | https://www.gov.uk/government/publications/ai-playbook-for-the-uk-government/artificial-intelligence-playbook-for-the-uk-government-html
  - Map and understand a user's whole problem | https://www.gov.uk/service-manual/design/map-a-users-whole-problem
  - Standardized Work - Lean Enterprise Institute | https://www.lean.org/lexicon-terms/standardized-work/
related:
  - What a Business Should Fix Before Spending More on AI | /insights/what-a-business-should-fix-before-spending-more-on-ai/
  - How to design alerts for automation failures | /insights/how-to-design-alerts-for-automation-failures/
  - How to Decide Between Rules-Based Automation and AI | /insights/how-to-decide-between-rules-based-automation-and-ai/
summary: When nobody has agreed the outcome, inputs, rules or owner of a process, an AI tool fills the gaps with guesses. What an undefined process looks like, why AI hides the problem, and the minimum definition to agree first.
layout: plain
---
A familiar request reaches technology advisers every week: "We want AI to handle our customer queries," or "Can AI sort out our quoting?" Asked how the work is done today, the answer is often a pause, followed by "it depends who's on". That answer is the real problem. The business does not have a process for handling queries or preparing quotes; it has a set of people who each handle them their own way. An AI tool placed on top of that will not create the missing process. It will produce confident output based on whatever it can infer, and the gaps will be harder to see than before.

This is different from automating a broken process, which our article on [why automating a broken process makes the problem worse](/insights/why-automating-a-broken-process-makes-the-problem-worse/) covers. A broken process is defined but flawed. An undefined process has never been agreed at all.

## What makes a process undefined

A process is undefined when the people involved could not, if asked separately, give the same answer to some basic questions:

- **What is the outcome?** What does a finished, correct result look like, and how would you know it was good?
- **What starts it?** Which event or request begins the work, and through which channel?
- **What inputs are needed?** What information must be present before work can begin, and where does it come from?
- **What are the rules?** Which decisions are made along the way, and on what basis?
- **Who owns it?** Who is accountable for the result, and who decides when the rules change?
- **What happens when it goes wrong?** Who handles cases that do not fit?

If the answers differ by person or "depend on the situation" without anyone being able to describe the situations, the process is undefined. This is common, and not a sign of a badly run business. Many small and mid-sized businesses grow on the skill of experienced people, and that works until the business tries to scale or hand the work to a system.

## Why AI makes the gap harder to see

Traditional automation fails loudly on an undefined process. To build a workflow, someone has to write down the trigger, the steps and the rules, and the gaps become obvious during the build. AI tools behave differently. They will produce a plausible answer to almost any request, filling missing rules with patterns from their training or from whatever examples they were given. The output looks finished even when the process behind it was never agreed.

That creates three problems. First, the AI's choices become the de facto process, without anyone deciding that they should. Second, different staff prompt the tool in different ways, so the inconsistency that existed between people now exists between prompts. Third, when something goes wrong, there is no agreed standard against which to judge whether the AI was wrong or simply did what it was asked.

## Start from the need, not the tool

The UK Government's [AI Playbook](https://www.gov.uk/government/publications/ai-playbook-for-the-uk-government/artificial-intelligence-playbook-for-the-uk-government-html), written for public bodies but useful well beyond them, says that use cases must be led by business and user needs, pain points and inefficiencies, not by what the technology can do. It also notes that AI is sometimes not the best solution, and that established technologies may solve a problem more easily. Applied to an undefined process, this means the first task is to understand and agree the work, then decide whether AI, conventional automation, a template or simply a clear rule is the right tool.

The GOV.UK Service Manual's guidance on [mapping a user's whole problem](https://www.gov.uk/service-manual/design/map-a-users-whole-problem) offers a practical method. It recommends mapping the journey collaboratively with everyone involved, so that people share the same understanding of what needs fixing, then looking for dead ends, unclear choices and duplicated steps before deciding what to change. A business can apply the same approach to a single internal process in an afternoon.

## The minimum definition before AI

You do not need a thick procedure manual. You need enough definition for the AI to have a target and for people to judge its output. A one-page process card is usually enough:

- the purpose and outcome, with two or three examples of good results;
- the trigger and the channel through which work arrives;
- the required inputs and their sources;
- the decision rules, written as plainly as possible, including the limits beyond which a person must decide;
- the owner, and who reviews output;
- the known exceptions and where they go.

Manufacturing has long treated this kind of agreed standard as the starting point for any improvement. The Lean Enterprise Institute describes [standardized work](https://www.lean.org/lexicon-terms/standardized-work/) as reducing variability and providing a baseline for improvement. The same logic applies to AI: without a baseline, you cannot tell whether the AI improved the work or just changed it.

## AI can help define the process, but cannot decide it

There is a useful role for AI earlier in this work. Given a set of past emails, quotes or tickets, an AI tool can draft a summary of how the work has been done, highlight differences between people and propose candidate rules. That can shorten the definition effort considerably. But the draft is only a starting point. People who own the outcome must decide which rules are right, because the choice involves commercial judgement, customer commitments and sometimes legal obligations that the tool cannot weigh.

## An illustrative example

Consider a hypothetical engineering services firm that wants AI to draft quotes from customer enquiries. Three estimators each price work differently: one adds travel as a fixed fee, another by distance, the third not at all. Margins vary by estimator, and so do warranty terms. An AI tool trained on past quotes would reproduce all three approaches at random.

Instead, the firm spends two sessions agreeing one pricing method, a standard set of terms and a rule that quotes above a set value go to a director. The process card is written up. Only then is an AI tool introduced to draft quotes from enquiries, with estimators reviewing each draft against the card. Disagreements between the AI's draft and an estimator's judgement are reviewed weekly and either fix the card or the prompt.

For choosing which process to start with, see [how to choose a business process for an AI agent](/insights/how-to-choose-a-business-process-for-an-ai-agent/); for identifying where documentation is most urgent, [which business processes need documentation first](/insights/what-business-processes-need-documentation-first/); and for the gap between written and actual practice, [why the official process is often not the real process](/insights/why-the-official-process-is-often-not-the-real-process/).

## Practical next actions

1. Pick the process you most want AI to help with and ask three people involved to answer the six definition questions separately.
2. Compare the answers and list every point where they differ.
3. Hold a short session with those people and the process owner to agree one answer per question.
4. Write a one-page process card with examples of good outcomes, rules, limits and exception routes.
5. Only then decide whether AI, conventional automation, a template or a simple rule is the right tool.
6. If you introduce AI, review its output against the card and use disagreements to update either the card or the AI configuration.
