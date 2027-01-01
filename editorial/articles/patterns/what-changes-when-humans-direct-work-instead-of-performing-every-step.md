---
hub: patterns
record_id: PAT-400
slug: what-changes-when-humans-direct-work-instead-of-performing-every-step
title: What Changes When Humans Direct Work Instead of Performing Every Step
description: Automation and AI agents turn staff from doers into directors of work. Without new roles, decision rights and measures, teams re-check everything and the promised capacity never appears.
lead: Automation and AI agents turn staff from doers into directors of work. Without new roles, decision rights and measures, teams re-check everything and the promised capacity never appears.
category: AI Readiness, Agents & Intelligent Operations
published_date: 2026-12-30
updated_date: 2026-12-30
eyebrow: AI Readiness, Agents & Intelligent Operations
pattern_family: AI Readiness, Agents & Intelligent Operations
observable_condition: After automation or an AI agent takes over routine steps, staff remain as busy as before, re-checking and redoing machine output and unsure who owns a finished result.
primary_identification: Unchanged roles around changed work: the business added a machine performer without redefining people's jobs from performing each step to directing, reviewing, deciding exceptions and owning outcomes.
commercial_value_dimensions: Productivity, quality, staff capacity and retention, operational risk and return on automation investment
sources:
  - Building Effective AI Agents | https://www.anthropic.com/engineering/building-effective-agents
  - Request information from human review in agent flows - Microsoft Copilot Studio | https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-request-for-information
  - AI Risk Management Framework | https://www.nist.gov/itl/ai-risk-management-framework
related:
  - Why AI Readiness Is an Operating Model Question | /patterns/why-ai-readiness-is-an-operating-model-question/
  - Why buying AI does not automatically create business value | /patterns/why-buying-ai-does-not-automatically-create-business-value/
  - When Human Review Becomes the New Bottleneck | /patterns/when-human-review-becomes-the-new-bottleneck/
summary: Automation and AI agents turn staff from doers into directors of work. Without new roles, decision rights and measures, teams re-check everything and the promised capacity never appears.
layout: plain
---
## Observable condition

A Durban freight-forwarding business introduces an AI agent to prepare customs documentation. The agent reads the commercial invoice and packing list, drafts the declaration, checks tariff codes against previous shipments and flags anything unusual. Within a month it is drafting most routine files before the clerks arrive in the morning.

Yet the clerks are not less busy. They now spend their day opening drafts, wondering what the agent checked and what it skipped, redoing anything that looks slightly odd and answering colleagues who ask whether a file is "done" or "done by the agent". The senior clerk, who used to run the desk by knowing every shipment, now feels she knows less about the work than before. Nobody has told the team what their job has become. They were trained to perform each step, and the steps are now partly performed by something else.

Management sees fast drafts and a team that seems as stretched as ever, and concludes that the tool is underperforming.

## Realisation

The realisation is that automation and AI agents change the shape of human work, not just its volume. When a system performs the routine steps, people move from doing the work to directing it: deciding what the system should attempt, setting the limits it works within, reviewing what it produces, handling the cases it cannot and answering for the outcome. That is a different job, with different skills, different measures and different information needs.

If the job is not redesigned, people carry on as if they still perform every step, and they check everything because nobody has told them what is safe to trust. The business pays for the automation and for the full human effort as well.

**Realisation prompt:** for the work your systems now perform, can each person involved say in one sentence what they are responsible for deciding, and what they no longer need to check?

## Identification

This is a pattern of unchanged roles around changed work. The visible symptom is a team that is as busy after automation as before, often busier, with frequent rework of machine output and confusion about who owns a result. The common assumption is that the tool is not good enough yet. The structural cause is that the business added a new performer to the process without redefining the human role from performer to director.

It is related to [what happens when employees use AI but the operating model stays the same](/patterns/when-employees-use-ai-but-the-operating-model-stays-the-same/), which looks at individual, informal AI use. This pattern looks at the moment a business deliberately hands steps to automation or an agent, and what the people around it must now do instead.

## Diagnosis

- **No defined decision rights.** Nobody has written down which decisions the agent may make alone, which need a person, and who that person is.
- **Review without criteria.** People are told to "check the output" without being told what good looks like, so every item gets a full manual redo.
- **Exceptions arrive without context.** When the system stops, the person receives the case but not what was already tried, so they start again from the beginning.
- **Measures still count activity.** Staff are still judged on how many files they personally processed, not on throughput, accuracy and the quality of their decisions.
- **Accountability is blurred.** When something goes wrong, it is unclear whether the fault lies with the instruction, the system or the reviewer, so everyone protects themselves by checking more.

Vendor and standards guidance points in the same direction. [Anthropic's engineering guidance on building effective agents](https://www.anthropic.com/engineering/building-effective-agents) distinguishes predefined workflows from agents that direct their own steps, recommends the simplest approach that works, and describes agents pausing for human feedback at checkpoints or when they meet blockers, with stopping conditions and guardrails to keep control. [Microsoft's Copilot Studio documentation on requesting information from a person in an agent flow](https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-request-for-information) shows what a designed checkpoint looks like in practice: the flow pauses, asks named reviewers for specific, typed inputs, and resumes using their answers. Both describe the human as a deliberate step in the design, not a safety net bolted on afterwards. The [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) frames the same idea at organisational level, asking businesses to build trustworthiness into how AI systems are designed, used and evaluated.

## Commercial impact

The commercial value at stake is productivity, quality, staff capacity and return on automation investment.

When roles are not redesigned, the expected capacity gain does not appear. People re-perform steps the system already performed, so the business pays twice for the same work. The investment looks poor, and promising automation is abandoned for the wrong reason.

Quality can fall rather than rise. Reviewers who check everything with equal care become fatigued and start to wave items through, which is exactly when an unusual case slips past. Reviewers who have clear criteria and a manageable volume of genuine decisions catch more.

Experienced people are affected most. Their value lay in judgement and knowledge of the work, and if the new role is not made explicit they can feel sidelined, disengage or leave, taking with them the judgement the automated process still depends on.

There is also a risk cost. Where nobody is clearly accountable for what an agent does, errors in customer communication, pricing or compliance can sit unnoticed until a customer or regulator finds them.

## Common misidentification

The usual response is to blame the tool and look for a better one. A better tool with the same undefined roles produces the same result.

A second response is to remove human review to force the saving. That trades a visible cost for an invisible risk, and usually reverses after the first serious mistake.

A third is to treat the change as training on the new software. Staff do need to know how the tool works, but the harder change is in what they are responsible for, how they will be measured and which decisions are now theirs.

## Possibility

In a better state, the business writes down the new division of work. The system performs defined steps within defined limits. People set the instructions and boundaries, review a known sample or a defined class of cases against explicit criteria, decide the exceptions the system hands over with full context, and own the outcome. Measures change from items processed to throughput, accuracy, exception turnaround and the quality of decisions. Experienced staff become the people who improve the rules and train the system, which keeps their judgement inside the process.

The insight on [designing better human-in-the-loop work](/insights/how-to-design-better-human-in-the-loop-work/) sets out how review points can be shaped so that people make real decisions rather than rubber-stamp output.

## Intervention

Start with one process that already has automation or an agent in it. Map every step, mark who or what performs it, and for each human step ask whether it is a decision, a check or a repeat of work the system has already done. The third kind is where the lost capacity sits.

The matching topic page on [AI and automation](/topics/ai-and-automation/) gathers related guidance, and our [business automation and AI workflow service](/services/business-automation-ai-workflows/) helps businesses redesign roles and checkpoints alongside the technology.

## Practical next actions

1. **Map one automated process.** List every step and record whether a person or the system performs it today.
2. **Classify human steps.** Mark each one as a decision, a quality check or a repeat of machine work, and target the repeats first.
3. **Write decision rights.** State which outcomes the system may finalise alone, which need a named person, and the limits that trigger a handover.
4. **Set review criteria.** Replace "check everything" with what to check, how much to sample and what counts as a pass.
5. **Change the measures.** Track throughput, accuracy, exception turnaround and reviewer workload instead of items personally handled.
6. **Give experienced staff the improvement role.** Make them responsible for refining rules and instructions from the exceptions they see.

## Common questions

### Does directing work mean people need technical skills?

Mostly it needs business judgement: knowing what a good result looks like, spotting the unusual case and deciding what to do about it. Some familiarity with how the tool reaches its output helps, but the core skills are the ones experienced staff already have.

### Should every automated output still be reviewed by a person?

Not necessarily. Review should match the risk: high-impact or unusual cases may need a person every time, while routine, low-risk items can be sampled against clear criteria. The point is to decide this deliberately rather than default to checking everything.

### Who is accountable when an AI agent makes a mistake?

The business remains accountable, so a named person should own each automated process and its outcomes. That owner decides the limits the system works within and how its errors are found and corrected.

## Diagnostic questions

- Since automation was introduced, has the team's workload fallen, or has it changed shape without falling?
- Can staff say which machine outputs they can trust without checking?
- When the system hands a case to a person, does it pass on what it has already done?
- Are people still measured on the number of items they personally process?
- Who is accountable for the outcome of each automated process?

## Article summary

When systems and AI agents take over routine steps, people move from performing every step to directing the work: setting limits, reviewing against criteria, deciding exceptions and owning outcomes. If roles, measures and decision rights are not redesigned, staff keep re-performing the work, the capacity gain disappears and experienced people feel sidelined. Writing down the new division of work, with clear checkpoints and accountability, lets the business collect the value it paid for. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine how work is divided between your people and your systems and how Mellorca may be able to help.
