---
hub: patterns
record_id: PAT-387
slug: when-nobody-knows-who-is-accountable-for-ai-executed-work
title: When Nobody Knows Who Is Accountable for AI-Executed Work
description: An agent refunds the wrong orders and every team can explain its own part, but nobody owns the result. Why delegating work to AI needs a delegation record that names who answers for each outcome.
lead: An agent refunds the wrong orders and every team can explain its own part, but nobody owns the result. Why delegating work to AI needs a delegation record that names who answers for each outcome.
category: AI Readiness, Agents & Intelligent Operations
published_date: 2026-12-27
updated_date: 2026-12-27
eyebrow: AI Readiness, Agents & Intelligent Operations
pattern_family: AI Readiness, Agents & Intelligent Operations
observable_condition: An AI agent makes a mistake such as wrong refunds or unsupported service promises, and every team can explain its own part of the setup, but nobody owns the outcome, the customer remedy or the rule change.
primary_identification: Unassigned outcome accountability: work was delegated to an agent without mapping each type of action to the business role that owns it, so limits, authority records and remedy routes are missing.
commercial_value_dimensions: Customer experience, financial loss, operational risk and return on AI investment
sources:
  - AI RMF Core - AIRC | https://airc.nist.gov/airmf-resources/airmf/5-sec-core/
  - Accountability (OECD AI Principle) - OECD.AI | https://oecd.ai/en/dashboards/ai-principles/P9
related:
  - Why buying AI does not automatically create business value | /patterns/why-buying-ai-does-not-automatically-create-business-value/
  - When your business wants agents but has no defined workflow | /patterns/when-your-business-wants-agents-but-has-no-defined-workflow/
  - When an AI Assistant Saves Time but the Process Still Bottlenecks | /patterns/when-an-ai-assistant-saves-time-but-the-process-still-bottlenecks/
summary: An agent refunds the wrong orders and every team can explain its own part, but nobody owns the result. Why delegating work to AI needs a delegation record that names who answers for each outcome.
layout: plain
---
## Observable condition

A Johannesburg online homeware retailer has an AI agent handling returns. It reads each request, checks the order, issues refunds below a set value and emails the customer. For months it saves the customer service team hours every day.

Then, over one weekend, the agent refunds a batch of orders that were actually exchanges, and tells several customers that a courier will collect the goods free of charge, which the courier contract does not cover. By Monday morning, money has left the account and customers are waiting for collections that will not happen.

The meeting that follows goes in circles. Customer service says the agent belongs to the e-commerce manager, who chose it. The e-commerce manager says the refund rules came from finance's returns policy. Finance says it never approved the agent's thresholds. The freelancer who configured the agent is on another project. The vendor says the system did what it was set up to do. Each person can explain their part. Nobody owns the outcome, and while they discuss it, customers get different answers depending on who picks up the phone.

## Realisation

When a person issues a refund, accountability is obvious. The person acted, their manager supervises them, and the policy sets the limits. When an agent issues the same refund, the work still belongs to the business, but the chain from the action to a responsible person no longer forms by itself. It has to be designed.

Handing work to software is still delegation. A business would not let a new employee issue refunds without saying who they report to and who sets their limits. Agents are often given that authority with no equivalent arrangement.

**Realisation prompt:** for one action an AI system takes on your behalf, who would phone the affected customer, who would decide whether to reverse the action, and who would change the rule so it does not happen again?

## Identification

This is a pattern of unassigned accountability for AI-executed work. The visible symptom is that mistakes made by agents lead to finger-pointing and slow correction. The common assumption is that the fault lies with the technology or the vendor. The structural cause is that the business delegated work to an agent without delegating accountability: no named person is answerable for each type of action the agent takes, and the roles that would own those actions in a manual process were never mapped onto it.

Two related topics sit close by. The pattern on [when AI agents can act but governance cannot see them](/patterns/when-ai-agents-can-act-but-governance-cannot-see-them/) is about visibility of what agents do. The Insight on [why AI projects need operational owners](/insights/why-ai-projects-need-operational-owners/) is about one person owning the system once it is live. This pattern is about something narrower and more practical: who answers for each outcome the agent produces, and who puts it right when it goes wrong.

## Diagnosis

- **One agent crosses several role boundaries.** A single returns process can touch finance (refunds), customer service (messages) and logistics (collections). In manual work each step has a different owner. The agent bundles them, and the owners stay unaware.
- **Configuration and policy are owned by different people.** The person who sets the thresholds is often not the person whose policy those thresholds express, so nobody checks that one matches the other.
- **Approving the tool is mistaken for approving its decisions.** Leadership agreed to buy the agent. That is not the same as agreeing to each limit it works within.
- **Records show what happened, not on whose authority.** Logs list the refunds, but not which role authorised refunds of that kind and value.
- **Nobody owns the remedy.** There is no agreed route for contacting affected customers, reversing actions and recording what changed.

Recognised frameworks describe accountability as something that has to be set up deliberately. The [core of the NIST AI Risk Management Framework](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/) calls for accountability structures so that appropriate teams and individuals are empowered and responsible, for roles and lines of communication to be documented, and for policies that define and differentiate roles in human and AI configurations. The [OECD principle on accountability](https://oecd.ai/en/dashboards/ai-principles/P9) says those involved with AI systems should be accountable for their proper functioning and should ensure traceability of datasets, processes and decisions. Neither assumes accountability appears by itself when a system is switched on.

## Commercial impact

The commercial value at stake is customer experience, financial loss, operational risk and the return on the money spent on AI.

Customer experience suffers first. When nobody owns the outcome, customers affected by an agent's mistake receive slow, inconsistent answers, and the business appears not to know what its own systems did.

Financial loss grows with the time it takes to act. Every hour spent deciding whose problem it is gives an incorrect rule more time to repeat itself, and makes reversals harder.

Operational risk increases because agents act at a speed and volume people do not. A mistake a person might make once can be repeated across many cases before anyone notices.

The return on AI also depends on trust. After one unowned incident, staff and managers often respond by switching the agent off or adding manual checks to everything, which removes the time savings that justified it.

## Common misidentification

The usual response is to blame the model or the vendor. Better configuration may well be needed, but the customer relationship belongs to the business, and so does the obligation to put things right.

Another response is to make IT or the person who configured the agent accountable for everything it does. They can own how it works, but they cannot own finance's refund policy or operations' courier commitments.

A third is to require a person to approve every action. That restores control but removes most of the benefit, and approvals soon become automatic.

## Possibility

In a better state, every agent has a short delegation record, much like the authority given to a new employee. It lists each type of action the agent may take, the business role accountable for that type of action, the limits that role has set and who handles remedies when something goes wrong. Each action the agent takes is recorded with the authority it acted under. When an incident happens, the business already knows who contacts customers, who decides on reversals and who changes the rule.

## Intervention

Start with one agent that already acts on the business's behalf. Treat it as a member of staff whose authority has to be written down, then map each of its actions to the role that would own that action if a person did it.

## Practical next actions

1. **List what the agent does.** Write down every action it can take, such as issuing refunds, sending messages, updating records or promising services.
2. **Assign an accountable role per action.** For each action, name the business role that would own it in a manual process, and confirm that person accepts it.
3. **Have that role set the limits.** Ask the accountable owner to approve the thresholds and wording the agent uses for their area, not only the person who configures it.
4. **Record authority with each action.** Make sure logs show which rule and which owner's limits each action relied on.
5. **Agree the remedy route.** Decide in advance who contacts affected customers, who may reverse actions and how fast, and who updates the rules afterwards.
6. **Review incidents together.** After any agent mistake, bring the accountable owners and the configurer together to fix the rule and record what changed.

## Common questions

### Can the AI vendor be held accountable for an agent's mistakes?

Your customers deal with your business, not with your vendor, so the responsibility to put things right sits with you first. What a vendor owes you depends on your contract, which is worth reading with this question in mind.

### Does accountability mean a person must approve every action?

No. Accountability means a named role owns each type of action and its limits, and answers for the outcome. Within those limits the agent can act on its own, with people stepping in for exceptions and incidents.

### Who should be accountable in a small business with no AI team?

The same people who own the work today. If finance owns refunds and operations owns deliveries, they should own the agent's refunds and delivery promises, with one person responsible for how the agent is set up and maintained.

## Diagnostic questions

- For each action your AI systems take, which business role is accountable for the outcome?
- Did the owners of those areas approve the limits the agent works within?
- Can your records show on whose authority a particular automated action was taken?
- If an agent made a mistake this weekend, who would contact the affected customers on Monday?
- After the last automated mistake, who changed the rule, and was that recorded?

## Article summary

When AI agents act on a business's behalf, the work still belongs to the business, but accountability for each outcome has to be designed. Without named owners for each type of action, limits set by those owners and an agreed remedy route, agent mistakes lead to finger-pointing while customers wait. Writing a delegation record for each agent, as you would for a new employee, keeps the speed of automation and the clarity of human responsibility. Designing that structure into automated work is part of [business automation and AI workflows](/services/business-automation-ai-workflows/), and further reading is gathered under [AI and automation](/topics/ai-and-automation/). If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine who answers for the work your AI systems carry out and how Mellorca may be able to help.
