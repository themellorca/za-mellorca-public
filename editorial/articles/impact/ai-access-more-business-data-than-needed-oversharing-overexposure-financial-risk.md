---
hub: impact
record_id: CPS-287
slug: ai-access-more-business-data-than-needed-oversharing-overexposure-financial-risk
title: When the AI Assistant Can See Everything: The Cost of Overshared Business Data
description: AI assistants that search company files, mail and chats inherit every loose permission in the business. Folders shared with everyone years ago become answers anyone can get in seconds, including salaries, disputes and client data.
lead: AI assistants that search company files, mail and chats inherit every loose permission in the business. Folders shared with everyone years ago become answers anyone can get in seconds, including salaries, disputes and client data.
category: AI Governance
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: AI Governance
commercial_domain: AI Governance
primary_pain: AI assistants are connected to more business data than their users or purposes require, inheriting years of overshared folders, sites and mailboxes
primary_cost_mechanism: Exposure of salaries, HR matters, client and financial data to staff who should not see it, privacy and contractual breach costs, internal disputes and resignations, and slowed or abandoned AI rollouts after an embarrassing disclosure
sources:
  - Data, Privacy, and Security for Microsoft Copilot | https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy
related:
  - Every Department Buying Its Own AI: Duplication, Gaps and Data Risk | /impact/ai-tools-bought-separately-by-each-department-duplication-fragmented-governance-data-handling-cost/
  - Fluent, confident and wrong: The cost of sending AI output to customers unchecked | /impact/ai-drafted-customer-messages-sent-without-review-correction-and-trust-cost/
  - Buying AI because competitors are: The cost of spending without a business case | /impact/buying-ai-without-defined-business-problem-cost/
summary: AI assistants that search company files, mail and chats inherit every loose permission in the business. Folders shared with everyone years ago become answers anyone can get in seconds, including salaries, disputes and client data.
layout: plain
---
## The question anyone could ask

An engineering services firm in Centurion switched on an AI assistant for its staff. Within a week, a junior technician asked it to summarise "anything about bonuses this year" and received a tidy summary drawn from a spreadsheet in a finance folder. Nobody had hacked anything. The folder had been shared with "everyone in the organisation" four years earlier so that a temporary bookkeeper could reach it, and the setting was never changed. Before the assistant existed, finding that spreadsheet required knowing where to look. Now it required one sentence.

The AI did not create the exposure. It made an old exposure instantly searchable.

## AI inherits your permissions, good and bad

Workplace AI assistants generally respect existing access controls. Microsoft's documentation on [data, privacy and security for Microsoft Copilot](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy) states that it only surfaces organisational data to which individual users have at least view permissions, and stresses the importance of using the permission models in services such as SharePoint to make sure the right people have the right access. That is the correct design. It also means that every folder shared too widely, every guest who still has access and every mailbox delegation nobody removed is now part of what the assistant can draw on for that user.

The same applies to tools that connect AI to other systems. When a business links an AI tool to its CRM, accounting package or file storage with a broad service account, the AI may be able to reach far more than any individual user should. The OWASP guidance on [sensitive information disclosure in AI applications](https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/) warns that AI systems can expose sensitive data through their output, notes that instructions to the model about what not to reveal may be bypassed, and recommends strict access controls on the principle of least privilege and limiting the data sources the model can reach.

## Where overexposure usually hides

- **Folders and sites shared with everyone**, often for convenience during a project or a staff change.
- **Old sharing links** that were meant to be temporary.
- **HR and finance documents** stored in general team areas rather than restricted locations.
- **Guest and former-supplier accounts** that still have access.
- **Broad integration accounts** used to connect AI tools to business systems.
- **Meeting recordings and transcripts** stored with wide access by default.

The general problem of excess access is covered in [employees with more system access than their job requires](/impact/employees-more-system-access-than-job-requires-excess-permissions-cost/). AI turns it from a theoretical risk into a practical one.

## How overexposure becomes cost

The examples below are illustrative.

### Internal disclosure

Salary, disciplinary and performance information reaching the wrong staff can damage trust quickly. If one disclosure leads to the resignation of a key employee, replacement costs alone can exceed several months of salary.

### Client and personal information

Client contracts, medical or financial details and identity documents surfaced to staff who have no business need may breach confidentiality agreements and the security safeguards required of a business handling personal information. Investigation, legal advice and client communication all cost time and money.

### A stalled AI investment

The most common commercial consequence is less dramatic. After an embarrassing disclosure, the business switches the assistant off or restricts it heavily. Licences already paid for sit unused while the permission clean-up that should have come first is done in a hurry. This links to the broader concerns in [uncontrolled AI use of company data](/impact/uncontrolled-ai-company-data-financial-risk/).

## Why businesses skip the clean-up

Permission reviews are tedious, and the problems they find are invisible in normal work. AI tools are sold on productivity, and switching them on is quick. Nobody owns the question of what the AI should be allowed to see, because it feels like an IT setting rather than a business decision. Agents that take actions as well as read data raise the stakes further, as described in [AI agents acting without permission controls](/impact/ai-agents-acting-without-permission-controls-excessive-machine-access-cost/).

## The commercial trigger point

The right moment to act is before AI is rolled out widely, or immediately after a pilot reveals something it should not have. A second trigger is connecting AI to a new data source, such as a CRM or finance system, which should always prompt the question of what the connection can reach.

## A simple exposure estimate

Before the clean-up, it helps to size the problem. Count the folders, sites and shared drives that are open to the whole organisation, and note which contain anything personal, financial or contractual. Multiply the number of sensitive locations by the number of staff who can reach them but have no need to. A business with 60 staff and ten sensitive locations open to everyone has 600 unnecessary access paths, each of which an AI assistant can now follow in seconds. The figure is rough, but it turns a vague concern into a number that can be reduced and tracked.

## What better looks like

A business that handles this well starts with its most sensitive data: HR, payroll, finance, legal and client records. It confirms those are in restricted locations with named access. It removes organisation-wide sharing from everything else unless there is a clear reason. It labels sensitive documents so that tools can respect the label. AI integrations use accounts scoped to the minimum data needed for the task. A small pilot group tests the assistant with deliberately probing questions before wider rollout, and findings lead to permission fixes. Access is reviewed periodically, not once. Rules about what staff may paste into external AI tools are also needed, a separate issue covered in [no rules for company information entered into AI tools](/impact/no-rules-for-company-information-entered-into-ai-tools-compliance-cost/).

## Practical next actions

1. **List your most sensitive data locations.** Start with HR, payroll, finance, legal and key client folders.
2. **Check who can reach each one.** Look for organisation-wide access, old sharing links and guest accounts.
3. **Restrict before you roll out.** Fix the sensitive locations first, then remove broad sharing elsewhere.
4. **Scope AI integrations narrowly.** Give each connection only the data and actions its purpose requires.
5. **Run a probing pilot.** Ask a small group to try to find information they should not see, and fix what they find.
6. **Schedule regular access reviews.** Make permission hygiene a recurring task, owned by a named person.

AI assistants are only as discreet as the permissions beneath them. Cleaning up access is less exciting than switching on new tools, but it decides whether the tools create value or create incidents.
