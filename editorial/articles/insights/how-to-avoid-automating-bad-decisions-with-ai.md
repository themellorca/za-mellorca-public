---
hub: insights
record_id: INS-193
slug: how-to-avoid-automating-bad-decisions-with-ai
title: How to Avoid Automating Bad Decisions With AI
description: AI can make a poor decision faster, more often and with more confidence than a person ever could. How to check that a decision deserves to be automated, keep people meaningfully involved and stop errors from compounding.
lead: AI can make a poor decision faster, more often and with more confidence than a person ever could. How to check that a decision deserves to be automated, keep people meaningfully involved and stop errors from compounding.
category: AI and Automation
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: AI and Automation
sources:
  - Section 71 Automated decision making - POPIA | https://popia.co.za/section-71-automated-decision-making/
  - LLM06:2025 Excessive Agency | https://genai.owasp.org/llmrisk/llm062025-excessive-agency/
  - Article 14: Human Oversight - EU Artificial Intelligence Act | https://artificialintelligenceact.eu/article/14/
related:
  - How to Move an AI Workflow From Experiment to Production | /insights/how-to-move-an-ai-workflow-from-experiment-to-production-a-readiness-checklist/
  - How to Design AI Workflows Around Business Outcomes | /insights/how-to-design-ai-workflows-around-business-outcomes/
  - Why giving AI access to more systems is not automatically better | /insights/why-giving-ai-access-to-more-systems-is-not-automatically-better/
summary: AI can make a poor decision faster, more often and with more confidence than a person ever could. How to check that a decision deserves to be automated, keep people meaningfully involved and stop errors from compounding.
layout: plain
---
Most businesses already make thousands of small decisions a month without thinking of them as decisions: which customer gets credit, which supplier invoice is queried, which job is scheduled first, which complaint is escalated. When AI arrives, these are the obvious candidates. The model can read the application, weigh the details and recommend an answer in seconds.

The risk is that the business automates the decision it currently makes, not the decision it should be making. If today's credit decisions are inconsistent, the AI learns or reproduces inconsistency. If a rule was always a rough habit, it becomes a rough habit applied at scale. Speed and confidence make a bad decision more expensive, not less.

## Start by auditing the decision, not the model

Before any AI is involved, write down the decision as it is really made. Who makes it today? What information do they use? What are the possible outcomes? What happens to the customer, supplier or employee for each outcome? Then look at a sample of recent decisions, perhaps fifty, and ask three questions.

- **Is it consistent?** Would two experienced people reach the same answer from the same information?
- **Is it correct?** Looking back, how many decisions turned out to be wrong, and why?
- **Is it explainable?** Can the person making it say why, in terms that the affected party would accept?

If the answers are weak, fix the decision first. Clarify the criteria, remove the inconsistent ones and agree how exceptions are handled. Only then consider which parts a machine should take over.

## Know which decisions carry legal weight

South African law already sets limits. [Section 71 of the Protection of Personal Information Act](https://popia.co.za/section-71-automated-decision-making/) says a person may not be subject to a decision with legal consequences, or that affects them to a substantial degree, that is based solely on automated processing of personal information intended to profile them, for example on creditworthiness, reliability, work performance or conduct. There are exceptions, such as decisions connected with a contract where appropriate measures protect the person's interests, but those measures must give the person a chance to make representations and must provide sufficient information about the underlying logic of the automated processing.

In practice, decisions about credit, employment, pricing for individuals and access to services deserve particular care. If AI is involved, design the review, the explanation and the route for representations before the system goes live, and take legal advice where the stakes are high.

## Keep the human involvement meaningful

A person who clicks "approve" on every recommendation is not oversight. The EU's AI Act, in [Article 14 on human oversight](https://artificialintelligenceact.eu/article/14/), names the risk directly: the tendency of automatically relying or over-relying on the output, known as automation bias. It requires that people overseeing high-risk systems can understand the system's limits, can disregard, override or reverse its output, and can interrupt it through a stop button or similar procedure. South African businesses are not bound by that law for local operations, but the design principles are sound for any business decision.

Make review real by showing the reviewer the evidence, not just the recommendation; by sampling some cases for full independent review; by tracking how often reviewers disagree with the AI (a rate near zero is a warning sign, not a success); and by giving reviewers the time and authority to say no.

## Limit what the AI can do on its own

Bad decisions become damaging when they turn straight into actions. The OWASP project's guidance on [excessive agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) describes how AI systems end up with excessive functionality, excessive permissions or excessive autonomy, so that unexpected or manipulated outputs lead to damaging actions. Its mitigations translate well to business settings: give the system only the tools it needs, restrict it to the specific operations required, require a person's approval for high-impact actions, enforce authorisation in the systems it acts on rather than trusting the AI's judgement, and log and rate-limit activity so that mistakes are caught before they multiply.

A practical split is to let AI prepare and recommend, and to let people or well-tested rules commit. The AI can draft the credit note, but a person issues it. The AI can propose the schedule, but the dispatcher confirms it.

## An illustration

Consider a hypothetical Durban equipment-hire firm that wanted AI to approve new trade accounts. A review of sixty past approvals showed that two branch managers applied very different standards, and that roughly one in ten approved accounts had later gone into arrears. Rather than train AI on those decisions, the firm agreed written criteria, had the AI gather documents, check them against the criteria and summarise risks, and kept the final approval with a credit controller. Declined applicants received the reasons and a contact for queries. Approvals became faster and more consistent, and the firm could explain every decision.

## Watch for decisions drifting

Once live, track outcomes, not just throughput. Are approved accounts paying? Are prioritised jobs the urgent ones? Are customers complaining about decisions they do not understand? Review a sample every month. Our articles on [why automating a broken process makes it worse](/insights/why-automating-a-broken-process-makes-the-problem-worse/) and [why bad data becomes more dangerous when AI can act](/insights/why-bad-data-becomes-more-dangerous-when-ai-can-take-actions/) cover the upstream causes. For more on the subject, see our [AI and automation topic](/topics/ai-and-automation/), and our [AI workflow service](/services/business-automation-ai-workflows/) if you want help designing review and limits into a specific process.

## Practical next actions

1. Choose one decision you are considering for AI and write down how it is really made today.
2. Review a sample of recent decisions for consistency, correctness and explainability, and fix the criteria first.
3. Identify any decisions with legal or substantial effects on people and design review, explanation and representations in advance.
4. Restrict the AI to recommending, and require a person or tested rule to commit high-impact actions.
5. Track reviewer disagreement rates and real outcomes monthly, and treat near-total agreement as a prompt to check oversight.

## Common questions

### Can we let AI make decisions about customers at all?

Yes, for many routine decisions, provided the decision is sound, the person affected is treated fairly and the business can explain it. Decisions with legal or substantial effects on individuals need extra safeguards, including human involvement and a way for the person to respond.

### How do we know if our reviewers are just rubber-stamping?

Measure how often they change or reject the AI's recommendation and how long they spend per case. If they almost never disagree and spend only seconds, run a blind sample in which they decide without seeing the recommendation and compare results.

### Is it safer to use rules instead of AI for decisions?

Often, when the criteria are clear and stable. Rules are predictable and easy to explain. AI is more useful where the input is unstructured, such as reading documents, while the decision itself can still be governed by clear rules and human approval.
