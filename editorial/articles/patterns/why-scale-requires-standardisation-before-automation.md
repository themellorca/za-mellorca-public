---
hub: patterns
record_id: PAT-289
slug: why-scale-requires-standardisation-before-automation
title: Why Scale Requires Standardisation Before Automation
description: Three branches handle the same task three different ways, so an automation project keeps finding special cases. Agreeing one tested standard first makes automation cheaper and easier to scale.
lead: Three branches handle the same task three different ways, so an automation project keeps finding special cases. Agreeing one tested standard first makes automation cheaper and easier to scale.
category: Growth, Scale & Headcount Efficiency
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Growth, Scale & Headcount Efficiency
pattern_family: Growth, Scale & Headcount Efficiency
observable_condition: An automation project keeps uncovering special cases because each branch or team performs the same process in its own way.
primary_identification: Unstandardised process variation: no agreed baseline way of doing common work, so there is nothing stable for automation or shared systems to support.
commercial_value_dimensions: Scalability, cost of systems change, speed and consistent customer experience
sources:
  - Visualize and gain insights from processes - Power Automate | https://learn.microsoft.com/en-us/power-automate/process-mining-visualize
  - Business process flows overview - Power Automate | https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview
related:
  - Why Capacity Constraints Often Appear Before Revenue Constraints | /patterns/why-capacity-constraints-appear-before-revenue-constraints/
  - Why Digital Operations Determine How Far Headcount Can Stretch | /patterns/why-digital-operations-determine-how-far-headcount-can-stretch/
  - When Growth Makes Reporting Slower Instead of Better | /patterns/when-growth-makes-reporting-slower-instead-of-better/
summary: Three branches handle the same task three different ways, so an automation project keeps finding special cases. Agreeing one tested standard first makes automation cheaper and easier to scale.
layout: plain
---
## Observable condition

An auto parts distributor in East London runs three branches: the original one in town, a second in Mthatha and a third in Komani. Each branch processes customer returns. The owners want to automate returns so that credit notes are issued faster and stock goes back on the shelf without paperwork sitting in a tray. A developer is asked to build the automation, and starts by asking a simple question: how does a return work?

The answer depends on who is asked. In town, the counter checks the invoice, inspects the part and issues a credit the same day. In Mthatha, returns over a certain value wait for the branch manager, who checks them on Fridays. In Komani, the counter issues a handwritten slip and head office raises the credit later. Each branch has its own reasons, and each version works well enough locally. But there is no single process to automate. There are three, plus the exceptions each branch handles in its own way.

## Realisation

The realisation is that automation copies a process; it does not choose one. When the same task is done several different ways, an automation project must either pick one version and break the others, build every variant and multiply its complexity, or stall while people argue about which way is right.

Growth makes this worse. Every new branch, team or product line tends to develop its own way of doing common tasks. The variation is invisible while each unit runs independently. It only becomes a problem when the business tries to run them as one, through shared systems, shared reporting or shared automation.

**Realisation prompt:** ask two branches or teams to write down, step by step, how they handle the same everyday task. Compare the lists before you discuss automating it.

## Identification

This is a pattern of unstandardised variation blocking scale. The visible symptom is an automation or systems project that drags on, keeps finding special cases, or delivers something one team uses and others work around. The common assumption is that the technology is too rigid or the developer did not understand the business. The structural cause is that the business never agreed one standard way of doing the work, so there is nothing stable for technology to support.

It is related to [the hidden cost of automating a bad process with AI](/patterns/the-hidden-cost-of-automating-a-bad-process-with-ai/), which looks at automating a process that is confused or broken. This pattern is narrower and earlier: each version of the process may work, but there are too many versions to automate as one.

## Diagnosis

- **Local adaptation without a shared baseline.** Each branch or team adjusted the process to suit itself, and no-one owned the overall standard.
- **Rules live in people, not in the process.** Thresholds, approvals and checks differ because they were set by individual managers rather than agreed for the business.
- **Variants are invisible from the top.** Head office sees the result (a credit note) but not the different paths taken to reach it.
- **Exceptions are treated as normal.** Special handling for particular customers or products has become part of the everyday route in some places but not others.
- **Automation is scoped before the process is agreed.** The project begins with the tool rather than with a decision about how the work should be done.

## Commercial impact

The commercial value at stake is scalability, cost and speed. Variation makes every systems change more expensive, because each variant must be understood, built, tested and maintained. Automation projects take longer, cost more and deliver less than planned.

Scalability suffers directly. A fourth branch has no clear model to copy, so it invents a fourth version. Training is harder, because staff moving between branches must relearn the work. Reporting is harder, because similar figures mean different things in different places.

Customer experience varies too. A customer returning a part in one town gets a credit the same day; in another they wait a week. Customers notice these differences, particularly when they deal with more than one branch.

## Common misidentification

The first misreading is to blame the automation tool and look for a more flexible one. A more flexible tool can encode more variation, but that makes the variation permanent and costly to maintain.

The second is to impose the head office version on every branch without asking why the others differ. Some local differences exist for good reasons, such as fraud controls or supplier terms, and should shape the standard.

The third is to treat standardisation as rigidity. A good standard defines the steps that must be the same and leaves room for judgement where it adds value.

## Possibility

The possibility is to standardise first, then automate the standard. Standardised work is a well-established discipline in operations. The [Lean Enterprise Institute's definition of standardized work](https://www.lean.org/lexicon-terms/standardized-work/) describes precise procedures for the work and treats the standard as a baseline for continuous improvement rather than a fixed rule.

Where the work already runs through systems, variants can be measured rather than guessed. Microsoft's [process mining documentation](https://learn.microsoft.com/en-us/power-automate/process-mining-visualize) defines a process variant as a unique sequence from start to finish, differing from others by at least one activity, and shows variants by frequency. Seeing how many variants exist, and which are most common, tells you where to start.

Once a standard is agreed, systems can help hold it in place. Microsoft explains that [business process flows](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview) help ensure that people enter data consistently and follow the same steps every time, with stages and required steps. That kind of guidance is far easier to build when the steps have been agreed.

## Intervention

Choose one process that you intend to automate. Map how each branch or team actually does it today, including exceptions, approvals and thresholds. Lay the versions side by side and mark every difference.

For each difference, decide whether it is necessary (a real control or customer need), useful but optional, or simply habit. Agree one standard that keeps the necessary differences as explicit rules and removes the rest.

Run the standard manually for a few weeks. Fix the steps that do not work in practice. Only then scope the automation, using the agreed standard as the specification.

Give the standard an owner who approves changes, so that variation does not creep back as new branches open.

## Practical next actions

1. Pick the process you most want to automate and list every team or branch that performs it.
2. Ask each to document its current steps, approvals and thresholds on one page.
3. Compare the versions and classify each difference as necessary, optional or habit.
4. Agree a single standard with the people who do the work, and run it manually for a month.
5. Assign an owner for the standard who must approve any local change.
6. Scope automation only after the standard has been tested and adjusted.

## Common questions

### Does standardising mean every branch must work identically?

No. A standard fixes the steps that must be consistent, such as checks and approvals, and leaves room for local judgement elsewhere. Necessary differences become explicit rules rather than habits.

### How long should we run a standard before automating it?

Long enough to see the normal range of cases, including the awkward ones. For most everyday processes a few weeks to a month of manual running shows where the standard needs adjusting.

### What if a branch refuses to change its way of working?

Ask what the difference protects. If it protects something real, build it into the standard as a rule. If it is habit, the business needs to decide, with the owner of the standard making the final call.

## Diagnostic questions

- How many different ways is your most common process performed across teams or branches?
- Who owns the standard for that process, and who approves changes to it?
- Has an automation project stalled because it kept finding special cases?
- Could a new branch copy your process from a written standard tomorrow?
- Do customers get different outcomes for the same request depending on where they deal with you?

## Bottom line

Automation scales a process; it cannot decide which process to scale. When each branch or team does the same work its own way, automating it either breaks something or multiplies complexity. Agree the standard first, test it in practice, and automation becomes simpler, cheaper and easier to extend as the business grows.

## Article summary

If automation projects keep stalling on special cases, the issue is often that the same work is done several different ways. Agreeing one tested standard before automating reduces cost, speeds delivery and gives new branches something to copy. Read more on [automation and AI in operations](/topics/ai-and-automation/), or see how our [business automation](/services/business-automation/) service starts with the process before the tool. If this sounds familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) about the processes you want to scale.
