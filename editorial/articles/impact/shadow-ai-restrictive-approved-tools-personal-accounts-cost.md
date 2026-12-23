---
hub: impact
record_id: CPS-292
slug: shadow-ai-restrictive-approved-tools-personal-accounts-cost
title: Shadow AI: Why Blocking or Delaying Approved Tools Pushes Staff to Personal Accounts
description: When the official AI option is missing, slow to approve or locked down, people do not stop using AI. They switch to free personal accounts, and the business loses visibility of where its customer and pricing data goes.
lead: When the official AI option is missing, slow to approve or locked down, people do not stop using AI. They switch to free personal accounts, and the business loses visibility of where its customer and pricing data goes.
category: Technology Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Technology Operations
commercial_domain: Technology Operations
primary_pain: Employees use personal or free AI accounts for work because the business offers no approved AI tool, or the approved one is too restricted or slow to obtain, so AI use moves out of sight
primary_cost_mechanism: Business data processed under consumer terms the company never agreed to, privacy and confidentiality exposure that may require breach handling, duplicated personal subscriptions and expense claims, lost knowledge in personal accounts when staff leave, and no ability to measure or improve AI use
sources:
  - How do I discover AI apps and the sensitive data these use in my organization? | https://learn.microsoft.com/en-us/security/security-for-ai/discover
  - Data controls in ChatGPT - OpenAI Help Center | https://help.openai.com/en/articles/7730893-data-controls-faq
  - https://inforegulator.org.za/popia/ | https://inforegulator.org.za/popia/
related:
  - AI on Disconnected Systems: The Cost of Skipping Integration First | /impact/ai-before-system-integration-fragmented-operations-cost/
  - Local Administrator Rights Nobody Reviewed: The Cost of Unmanaged Devices | /impact/local-administrator-rights-unneeded-unmanaged-device-changes-support-security-cost/
  - Days Before a New Laptop Is Ready: The Cost of Slow Device Provisioning | /impact/new-computers-slow-provisioning-zero-touch-onboarding-it-labour-cost/
summary: When the official AI option is missing, slow to approve or locked down, people do not stop using AI. They switch to free personal accounts, and the business loses visibility of where its customer and pricing data goes.
layout: plain
---
## The ban that changed nothing

A financial advisory practice in Pretoria decides that AI tools are too risky and tells staff not to use them. Six months later, a new employee mentions, quite casually, using a free chatbot on a personal phone to tidy up client letters, just like everyone else in the office. The ban did not stop AI use. It moved it onto personal accounts and personal devices, where the practice has no record of what was shared, under which terms, or what happens to it when the employee leaves.

This is shadow AI: AI tools used for work outside the business's knowledge or control. Its most common cause is not rebellion. It is that the approved option is missing, too limited, or too slow to obtain, while the free alternative is one tap away.

## Why staff turn to unofficial AI

- **No approved option exists.** The business has not decided, so people decide for themselves.
- **The approved option is too restricted.** Features people need, such as summarising documents or drafting emails, are switched off.
- **Approval takes too long.** A request for a licence sits for weeks while deadlines do not.
- **Personal tools feel better.** A consumer app on a phone may simply be easier to use than a locked-down corporate version.

The same pattern has long driven unapproved software purchases, described in [software bought without approval](/impact/software-bought-without-approval-shadow-it-cost/). AI makes it faster and less visible, because no purchase or installation is needed.

## The terms change when the account changes

The most important difference between a personal and a business AI account is often the terms under which data is handled. OpenAI's [data controls FAQ](https://help.openai.com/en/articles/7730893-data-controls-faq) states that on personal Free, Plus and Pro accounts, data sharing to improve models is enabled by default unless the user turns it off, while content in Business, Enterprise and Edu workspaces is not used for training by default. Other providers have their own terms. The point for an employer is simple: when work moves to personal accounts, the business has no say over those settings.

For South African businesses handling personal information, this has legal weight. The Information Regulator's [POPIA guidance](https://inforegulator.org.za/popia/) explains that responsible parties must secure personal information with reasonable technical and organisational measures, identify foreseeable risks and keep safeguards updated. It also sets out that security compromises must be reported to the Regulator and affected data subjects as soon as reasonably possible, with no minimum risk threshold.

## How the cost builds up

The figures below are illustrative.

### Exposure you cannot assess

If client information has been pasted into personal AI accounts, the business may not know what was shared or where. Investigating a suspected compromise, notifying clients and handling the reputational damage could cost a small practice tens or hundreds of thousands of rands in professional fees and lost business.

### Duplicated spending

Staff paying for personal AI subscriptions and claiming them as expenses, or absorbing the cost themselves, means the business spends money without any of the controls a business plan would provide. Ten staff on personal plans at around R400 a month is close to R50,000 a year.

### Knowledge walking out

Prompts, templates and conversation history built up in personal accounts leave with the employee.

### No basis for improvement

Because use is hidden, the business cannot learn which AI uses are valuable, train people properly or measure results.

## Discover first, then provide

A practical response has two halves. The first is visibility. Microsoft's guidance on [discovering AI apps and data in use](https://learn.microsoft.com/en-us/security/security-for-ai/discover) describes a Generative AI category in the Defender for Cloud Apps catalogue with more than a thousand AI-related apps, and the ability to see which are used, review risk assessments and sanction or block specific apps. Comparable discovery exists in other security tools, and a simple staff survey, framed without blame, also works for a small team.

The second half is a usable approved option. Blocking without providing an alternative usually fails. Offer a business-grade AI tool with clear terms, enable the features people actually need, and make the request process quick. Pair it with short, practical rules on what may and may not be shared, building on the guidance in [having no rules for company information in AI tools](/impact/no-rules-for-company-information-entered-into-ai-tools-compliance-cost/).

## What better looks like

The Pretoria practice replaces its ban with a business AI subscription under a workspace it controls, with a one-page usage guide. It runs a no-blame survey and finds seven different consumer tools in use. Staff move to the approved tool within a month because it does what they need without the guilt. Unapproved AI sites are then blocked on company devices. The practice can now see how AI is used and what data is involved. Reviewing these risks across systems and suppliers is part of a [digital systems audit](/services/digital-systems-audit/), and the controls themselves sit within [security, access and compliance](/topics/security-access-and-compliance/).

## Practical next actions

1. **Run a no-blame survey.** Ask staff which AI tools they use for work, on which devices and accounts, and for what tasks.
2. **Check discovery tools you own.** Use any cloud app discovery in your current security tools to see which AI sites are being used.
3. **Provide an approved option.** Choose a business-grade AI tool with terms you have read and agreed to, and enable the features staff need.
4. **Make access quick.** Set a short approval route so people are not tempted to wait it out with personal tools.
5. **Publish simple data rules.** State plainly what client, employee and pricing information may and may not be entered into AI tools.
6. **Block only after providing.** Restrict unapproved AI sites on company devices once the approved tool is in place.

## Common questions

### Is banning AI tools a safe option for a small business?

Rarely in practice. A ban without an alternative usually pushes use onto personal accounts, where the business has less visibility and control than it would with an approved tool.

### Are free AI tools always unsafe for business use?

Not always, but their terms are set for individuals, not employers. The business cannot control settings, retention or training use on an employee's personal account.

### What if staff resist moving to the approved tool?

Ask why. Resistance usually means a needed feature is missing or access is cumbersome, and fixing that is more effective than enforcement alone.
