---
hub: impact
record_id: CPS-297
slug: ai-generated-code-deployed-without-review-security-defect-cost
title: Shipping AI-Generated Code Without Review: The Cost of Unverified Machine Output
description: AI coding assistants and automation builders produce working-looking scripts in minutes. When those scripts go live without testing and review, the business inherits bugs and security holes that nobody wrote and nobody understands.
lead: AI coding assistants and automation builders produce working-looking scripts in minutes. When those scripts go live without testing and review, the business inherits bugs and security holes that nobody wrote and nobody understands.
category: Security and Risk
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Security and Risk
commercial_domain: Security and Risk
primary_pain: Scripts, integrations and automations written with AI assistance go into live use without testing, code review or security checks, often by people who cannot fully explain how they work
primary_cost_mechanism: Data corruption and incorrect transactions from untested logic, security breaches from vulnerabilities in generated code, emergency developer time to diagnose code nobody understands, and regulatory and customer costs when personal information is exposed
sources:
  - Application card: GitHub Copilot inline suggestions - GitHub Docs | https://docs.github.com/en/copilot/responsible-use/copilot-code-completion
  - LLM05:2025 Improper Output Handling | https://genai.owasp.org/llmrisk/llm052025-improper-output-handling/
  - SP 800-218, Secure Software Development Framework (SSDF) Version 1.1: Recommendations for Mitigating the Risk of Software Vulnerabilities | https://csrc.nist.gov/pubs/sp/800/218/final
  - https://inforegulator.org.za/popia/ | https://inforegulator.org.za/popia/
related:
  - Using AI on an Undocumented Process: The Cost of Automating Ambiguity | /impact/ai-replacing-undocumented-process-automating-ambiguity-cost/
  - The automation only one person understands: The hidden cost of dependency | /impact/automation-understood-by-one-employee-continuity-maintenance-cost/
  - Not knowing who still has access to your systems | /impact/uncontrolled-system-access-financial-risk/
summary: AI coding assistants and automation builders produce working-looking scripts in minutes. When those scripts go live without testing and review, the business inherits bugs and security holes that nobody wrote and nobody understands.
layout: plain
---
## The script that deleted the wrong customers

An online homeware store in Durban wants to clean up duplicate customer records before a marketing campaign. The operations manager, who is comfortable with spreadsheets but not a developer, asks an AI assistant to write a script that merges duplicates in the online store's database. It looks tidy and runs in seconds. It also treats customers with the same surname and suburb as duplicates. Two weeks later the store discovers that order histories for several hundred customers have been merged into the wrong accounts, loyalty points have been moved between strangers, and some customers can see other people's addresses in their order history.

The AI did not act maliciously. It produced plausible code from an imprecise request. The failure was that nobody tested it on a copy of the data or had a second person read it before it touched live records.

## Why machine-written code needs more checking, not less

AI coding tools are useful and are now part of normal development. Their own vendors are clear about the limits. GitHub's [responsible-use guidance for Copilot](https://docs.github.com/en/copilot/responsible-use/copilot-code-completion) says suggestions can appear valid without being correct, may not reflect the developer's intent, and may expose sensitive information or vulnerabilities if used carelessly. It tells users to review and test every suggestion, apply normal secure coding and code review practices, and watch for overreliance, and states that users take on the risks of generated code, including security vulnerabilities and bugs.

The security community treats AI output in the same way. The [OWASP entry on improper output handling](https://genai.owasp.org/llmrisk/llm052025-improper-output-handling/) describes the risk of passing model output to other systems without validation, which can lead to injection attacks, privilege escalation and remote code execution, and recommends treating output as untrusted input.

The risk grows in small businesses because AI tools let people who are not developers produce code: spreadsheet macros, database scripts, website plugins, integration flows and automation steps that call other systems. Each one can work in a demonstration and fail on real data.

## Typical ways unreviewed output goes wrong

- Logic that works on sample data but mishandles edge cases, such as blank fields or duplicate names.
- Database or file operations that change live records without a backup or a dry run.
- Passwords and API keys written directly into scripts and then shared or stored in plain view.
- Website forms or plugins that accept input without validation, creating openings for attackers.
- Outdated or non-existent software libraries suggested by the tool and installed without checking.
- Automations given broad access because narrowing permissions takes effort.

## How unverified code becomes cost

The figures below are illustrative.

### Data repair

Fixing corrupted records means restoring from backup, if one exists, and re-entering changes made since. For the homeware store, a developer spends four days at R900 an hour restoring and reconciling data, about R29,000, before counting staff time answering customers.

### Security incidents

A vulnerability in a website plugin or exposed API key can lead to a breach. Under South Africa's Protection of Personal Information Act, as the [Information Regulator's POPIA guidance](https://inforegulator.org.za/popia/) sets out, a compromise of personal information must be reported to the Information Regulator and affected people, and the response, investigation and customer communication can cost far more than the original project.

### Diagnosis without understanding

When something breaks, code that nobody wrote is code that nobody can explain. Emergency external developer time to read, diagnose and fix it is typically billed at premium rates.

### Lost trust

Customers who see someone else's address or lose loyalty points do not care how the code was written. Some will not come back.

## Why review gets skipped

The speed is the attraction. If a script takes five minutes to produce, an hour of review feels disproportionate. Many small businesses have no developer to review code, so it goes live with whoever wrote the prompt. The output looks professional, with comments and tidy formatting, which creates false confidence. And because early attempts often work, the habit of skipping checks forms before the first serious failure. This connects to the problem of [staff trusting AI answers without checking critical facts](/impact/employees-trust-ai-answers-without-checking-critical-facts-confident-mistakes-cost/), and to [AI agents acting without permission controls](/impact/ai-agents-acting-without-permission-controls-excessive-machine-access-cost/).

## A proportionate review process

Review does not need to be heavyweight. The [NIST Secure Software Development Framework](https://csrc.nist.gov/pubs/sp/800/218/final) sets out high-level practices that can be added to whatever development process an organisation already uses, aimed at reducing vulnerabilities and addressing their root causes. For a small business, the practical version is a few rules applied according to risk: anything touching customer data, money, permissions or a public website gets a second person's review, a test on copied data and a way to undo it.

## The commercial trigger point

Act when staff outside the development team start producing scripts or automations with AI, when an external developer's delivery speed suddenly increases, before any AI-written code touches customer or financial data, or after the first incident where nobody could explain what a script did.

## What better looks like

In a business with sound practice, AI-generated code is welcome but treated as a draft. It is stored in one managed place rather than on individual laptops. Before going live, it is run against copied or test data, read by someone who understands it, checked for embedded passwords and given the narrowest access it needs. Changes to live data happen only after a backup and with a way to roll back. The author can explain what the code does in plain language. Setting up these guardrails around AI-assisted automation is part of [business automation and AI workflows](/services/business-automation-ai-workflows/), and it is a practical piece of [security, access and compliance](/topics/security-access-and-compliance/).

## Practical next actions

1. **Find AI-written code already in use.** Ask staff and suppliers which scripts, macros, plugins and automations were produced with AI help.
2. **Classify by risk.** Flag anything that touches customer data, payments, permissions or the public website.
3. **Require a second reader.** No high-risk code goes live without review by someone other than the author.
4. **Test on copies.** Run new scripts against copied or test data first, and back up before any change to live records.
5. **Remove embedded secrets.** Move passwords and keys out of scripts into a proper secrets store or password manager.
6. **Set terms with developers.** Ask external developers how they review and test AI-assisted code, and make it a contract expectation.

## Common questions

### Should we ban AI coding tools?

Banning them usually pushes use out of sight. It is more effective to allow them and require review and testing in proportion to the risk of what the code touches.

### We have no developer. Who reviews the code?

Use an external developer or IT partner for high-risk changes, even for a short review. For low-risk personal scripts, testing on copied data and keeping backups covers most of the risk.

### Is AI-generated code less secure than human code?

Not necessarily, but its vendors warn that it can contain vulnerabilities and errors. The risk is greatest when it is deployed faster than anyone checks it.
