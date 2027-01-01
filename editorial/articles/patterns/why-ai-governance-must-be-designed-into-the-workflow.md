---
hub: patterns
record_id: PAT-399
slug: why-ai-governance-must-be-designed-into-the-workflow
title: Why AI Governance Must Be Designed Into the Workflow
description: An AI policy governs only what screens, steps, permissions and automatic records put into practice. Matching each written rule to a workflow control closes the gap between policy and daily work.
lead: An AI policy governs only what screens, steps, permissions and automatic records put into practice. Matching each written rule to a workflow control closes the gap between policy and daily work.
category: AI Readiness, Agents & Intelligent Operations
published_date: 2026-12-30
updated_date: 2026-12-30
eyebrow: AI Readiness, Agents & Intelligent Operations
pattern_family: AI Readiness, Agents & Intelligent Operations
observable_condition: A signed AI policy requires human decisions, explanation, data protection and checks, but staff follow a workflow where accepting the AI is quickest, reasons are hidden, access is broad and decisions are not recorded.
primary_identification: Governance held outside the workflow: policy rules were written separately from the workflow design and never translated into steps, screens, permissions, automatic records and aligned targets.
commercial_value_dimensions: Regulatory risk, customer trust, decision quality and resilience
sources:
  - Govern AI - Guidance to set up your organization's AI governance process - Cloud Adoption Framework | https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/govern
  - Playbook - AIRC | https://airc.nist.gov/airmf-resources/playbook/
  - Section 71 Automated decision making - POPIA | https://popia.co.za/section-71-automated-decision-making/
related:
  - The Signs That Your Business Is Ready for Agentic Operations | /patterns/the-signs-that-your-business-is-ready-for-agentic-operations/
  - When Automation and AI Are Confused With Each Other | /patterns/when-automation-and-ai-are-confused-with-each-other/
  - Why AI Should Change the Workflow, Not Just Speed Up a Task | /patterns/why-ai-should-change-the-workflow-not-just-speed-up-a-task/
summary: An AI policy governs only what screens, steps, permissions and automatic records put into practice. Matching each written rule to a workflow control closes the gap between policy and daily work.
layout: plain
---
## Observable condition

A Bloemfontein short-term lending and retail credit business adopts an AI tool that scores new account applications and recommends approve, decline or refer. Before launch, the compliance officer writes an AI policy. It says AI must not make final decisions on applications, personal information must be protected, outputs must be checked and every decision must be explainable. The policy is signed by the directors and circulated to staff.

A year later, an internal review finds a different reality. Branch staff, measured on turnaround, approve or decline according to the recommendation in almost every case. Declined applicants who ask why are told the system said no, because the screen shows a score but not the reasons. The tool was connected to the customer database with full access rather than only the fields it needed. Nobody can say which version of the scoring rules was in use on a given date. The policy is clear and sensible. None of it appears in the screens, steps, permissions or records that staff actually use.

## Realisation

The realisation is that AI governance that lives in a policy document does not govern anything. Staff follow the workflow they are given, under the targets they are measured against. If the workflow makes it fastest to accept the AI's recommendation, does not show reasons, grants broad access and keeps no record, then that is the governance the business really has, whatever the policy says.

Governance has to be built into the workflow itself: in which steps exist, what each screen shows, who can do what, what is recorded automatically and what the system will not allow. A policy can describe the intent. Only the design of the work can make it happen consistently.

**Realisation prompt:** take one rule from your AI policy and find the exact step, screen, permission or record in the workflow that enforces it. If you cannot point to one, the rule depends on memory and goodwill.

## Identification

This is a pattern of governance held outside the workflow. The visible symptom is a gap between a reasonable written policy and everyday practice, usually discovered by an audit, a complaint or an incident. The common assumption is that staff need reminding of the policy. The structural cause is that the policy was written separately from the workflow design, so its rules were never translated into controls, defaults and records.

It is related to the pattern on [AI agents that can act while governance cannot see them](/patterns/when-ai-agents-can-act-but-governance-cannot-see-them/), which is about visibility of what AI systems do. This pattern is about the step before visibility: whether the rules are built into the work at all.

## Diagnosis

- **Policy and workflow have different authors.** Compliance writes the rules, and the tool is configured by IT or a vendor, so the two are never reconciled step by step.
- **The easiest path contradicts the policy.** Accepting the AI's recommendation takes one click, while overriding it takes several, and targets reward speed.
- **Reasons are not surfaced.** The screen shows the output but not the factors behind it, so staff cannot explain or challenge it.
- **Access is broader than the task.** The AI is connected with wide permissions because that was quicker to set up.
- **Records are incidental.** Versions of rules, inputs used and human decisions are not captured as the work happens, so they cannot be reconstructed later.

Guidance on AI governance increasingly assumes controls in the workflow, not only on paper. [Microsoft's Cloud Adoption Framework guidance on governing AI](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/govern) recommends enforcing AI policies automatically where possible and manually, with training and periodic audits, where automation is insufficient. The [NIST AI RMF Playbook](https://airc.nist.gov/airmf-resources/playbook/) offers voluntary suggested actions organised under govern, map, measure and manage, and says it is not a checklist to follow in full, which leaves each business to decide which actions to build into its own processes. In South Africa, [section 71 of the Protection of Personal Information Act](https://popia.co.za/section-71-automated-decision-making/) restricts decisions with legal consequences based solely on automated profiling, and where exceptions apply it requires an opportunity to make representations and sufficient information about the underlying logic. Meeting that depends on what the workflow shows and allows, not on what the policy says.

## Commercial impact

The commercial value at stake is regulatory risk, customer trust, decision quality and resilience.

Regulatory risk is direct. Where AI influences decisions about people, a business that cannot show how a decision was made, or give the person a meaningful way to respond, may be exposed under data protection law and sector rules.

Customer trust suffers when people are told only that "the system decided". A declined applicant who receives a clear reason and a route to respond is more likely to stay a customer than one who receives neither.

Decision quality falls when human checks become formalities. The business pays for a review step that no longer adds judgement.

Resilience depends on records. When something goes wrong, the ability to show which rules, data and people were involved shortens the investigation and limits the damage.

## Common misidentification

The usual response is to re-circulate the policy and run training. Training helps people understand the rules, but it cannot outweigh a workflow and targets that push the other way.

A second response is to add a sign-off form at the end of the process. That adds a step without changing how decisions are made, and it is quickly completed by habit.

A third is to treat governance as something to add after the AI is working. Retrofitting controls is harder and more disruptive than designing them in from the start.

## Possibility

In a better state, each rule in the AI policy is matched to a specific control in the workflow. Where the policy says a person makes the final decision, the screen requires a recorded human decision, shows the main factors behind the recommendation, and makes overriding as easy as accepting. Where it says personal information is protected, the AI is given access only to the fields it needs. Where it says decisions must be explainable, the workflow records the inputs, the rule version and the person who decided, automatically. Targets are adjusted so that staff are not rewarded for skipping the judgement the policy asks for.

The Insight on [what audit trails should exist for automated decisions](/insights/what-audit-trails-should-exist-for-automated-decisions/) sets out which records are worth capturing.

## Intervention

Translate the policy into the workflow one rule at a time, starting with the rules that carry the most regulatory or customer risk. This is design work that sits within [business automation and AI workflows](/services/business-automation-ai-workflows/), and related reading on controls is gathered under [security, access and compliance](/topics/security-access-and-compliance/).

## Practical next actions

1. **Map rules to steps.** List each rule in your AI policy and, beside it, the step, screen, permission or record that enforces it. Mark the gaps.
2. **Check the easiest path.** Walk through the workflow as a busy staff member and note whether the quickest route follows or bypasses the policy.
3. **Show the reasons.** Make sure the people who act on AI output can see the main factors behind it, so they can explain and challenge it.
4. **Narrow the access.** Review what data the AI can reach and reduce it to the fields the task needs.
5. **Record as you go.** Configure the workflow to capture inputs, rule versions and human decisions automatically, rather than relying on notes.
6. **Align targets.** Check whether staff measures reward speed over the judgement the policy requires, and adjust them where they do.

## Common questions

### Do we still need a written AI policy?

Yes. The policy states what the business intends and gives the workflow design something to follow. The point is that each rule then needs a matching control in the work itself.

### Does section 71 of POPIA apply to every AI tool?

It concerns decisions with legal consequences for a person that are based solely on automated processing intended to profile them. Whether a particular use falls within it is a question for your legal or compliance adviser, but designing for representations and explanation is sensible wherever AI influences decisions about people.

### Where should we start if the gap is large?

Start with the rules that carry the most risk, usually those about decisions affecting customers and access to personal information. Closing a few important gaps properly is more useful than adding light-touch checks everywhere.

## Diagnostic questions

- For each rule in your AI policy, can you point to the workflow step that enforces it?
- Is overriding an AI recommendation as easy as accepting it?
- Can staff see why the AI recommended what it did?
- Does the AI have access to more data than its task requires?
- Could you show, for a decision made six months ago, which rules, data and person were involved?

## Article summary

An AI policy only governs what the workflow puts into practice. When rules about human decisions, explanation, data access and records are not built into screens, steps, permissions and automatic records, staff follow the workflow and the targets instead, and the policy becomes a document nobody can rely on. Matching each rule to a control in the work closes that gap and makes governance something the business can show, not just state. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can look at how your AI rules are built into the work and how Mellorca may be able to help.
