---
hub: impact
record_id: CPS-293
slug: confidential-client-employee-data-public-ai-services-without-controls-risk
title: Client Data in Public AI Tools: The Privacy and Financial Risk of No Controls
description: A payslip query, a disciplinary note or a customer complaint pasted into a public chatbot leaves the business's control in seconds. Without technical safeguards, one well-meant shortcut can become a reportable privacy incident.
lead: A payslip query, a disciplinary note or a customer complaint pasted into a public chatbot leaves the business's control in seconds. Without technical safeguards, one well-meant shortcut can become a reportable privacy incident.
category: Technology Operations
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Technology Operations
commercial_domain: Technology Operations
primary_pain: Staff paste customer and employee personal information into public AI services to save time, and the business has no technical controls to warn, block or record it
primary_cost_mechanism: Potential security compromises that must be investigated and reported under POPIA, professional fees and management time for incident handling, loss of client trust and contracts, employee relations damage, and exposure to regulatory action
sources:
  - https://inforegulator.org.za/popia/ | https://inforegulator.org.za/popia/
  - Data controls in ChatGPT - OpenAI Help Center | https://help.openai.com/en/articles/7730893-data-controls-faq
  - Microsoft Purview data security and compliance protections for Microsoft 365 Copilot and other generative AI apps | https://learn.microsoft.com/en-us/purview/ai-microsoft-purview
related:
  - Shadow AI: Why Blocking or Delaying Approved Tools Pushes Staff to Personal Accounts | /impact/shadow-ai-restrictive-approved-tools-personal-accounts-cost/
  - Connected but Undocumented: The Cost of Integrations Only One Person Understands | /impact/system-connections-undocumented-maintenance-outages-individual-dependency-cost/
  - No List of Technology Suppliers: The Cost of Scattered Spend and Forgotten Obligations | /impact/no-current-list-technology-suppliers-contracts-fragmented-spend-unmanaged-obligations-cost/
summary: A payslip query, a disciplinary note or a customer complaint pasted into a public chatbot leaves the business's control in seconds. Without technical safeguards, one well-meant shortcut can become a reportable privacy incident.
layout: plain
---
## A shortcut with a long tail

An HR officer at a manufacturing firm in Pietermaritzburg needs to write a careful letter to an employee about a performance issue. To get the tone right, the officer pastes the employee's name, ID number, salary and the disciplinary history into a free AI chatbot and asks for a draft. The letter is excellent. The personal information of a named employee is now held by a third-party service under consumer terms the company never reviewed, and nobody in the business knows it happened.

Nothing malicious occurred. The officer was trying to do a good job quickly. That is exactly why the risk is widespread: it comes from helpful people taking reasonable-looking shortcuts with no control in their way.

## What kinds of information are at risk

- **Employee records:** salaries, ID numbers, medical notes, disciplinary matters and performance reviews.
- **Customer details:** names, contact details, account balances, complaints and service histories.
- **Financial information:** bank details, credit applications and debtor lists.
- **Confidential business material:** client contracts, pricing and tender documents.

Much of this is personal information under the Protection of Personal Information Act, and some of it is special personal information that carries stricter conditions.

## What the law expects

The Information Regulator's [POPIA guidance](https://inforegulator.org.za/popia/) sets out that a responsible party must secure the integrity and confidentiality of personal information through reasonable technical and organisational measures. It must identify foreseeable internal and external risks, maintain appropriate safeguards, verify that they are effectively implemented and keep them updated. The guidance lists organisational measures such as policies, procedures and awareness training, and technical measures such as access controls, encryption and endpoint security.

The same guidance explains that where there are reasonable grounds to believe personal information has been accessed or acquired by an unauthorised person, the responsible party must notify the Regulator and affected data subjects as soon as reasonably possible, and that there is no risk threshold for this. Whether a particular AI use counts as a compromise depends on the facts, but a business with no controls will struggle even to establish what was shared.

## Why account type matters

Public AI services handle data differently depending on the type of account. OpenAI's [data controls FAQ](https://help.openai.com/en/articles/7730893-data-controls-faq) states that on personal Free, Plus and Pro accounts, data sharing to improve models is on by default unless switched off, while Business, Enterprise and Edu workspaces are not used for training by default. It also notes that temporary chats may be retained for up to 30 days for safety purposes. Every provider has its own terms, and the employer has no control over settings on an employee's personal account.

## How the cost builds up

The figures below are illustrative.

### Incident handling

Investigating what was shared, taking legal advice and preparing notifications can easily cost R50,000 to R150,000 in professional fees for a small business, before counting management time.

### Client and contract loss

A client that learns its customer data was pasted into a public chatbot may end the relationship or demand contractual assurances. Losing one key account can cost far more than the incident itself.

### Employee relations

Staff whose personal information was shared without care lose trust in the employer, which can feed into grievances and turnover.

### Regulatory exposure

A complaint to the Regulator can lead to an investigation or assessment, which demands time, documentation and evidence of safeguards the business may not have.

## Proportionate controls that work

Controls should be in proportion to the business's size and data. A sensible combination includes:

- **Business accounts only.** Provide an AI service under a business agreement and make it the only approved route for work.
- **Clear data categories.** Define what may never be entered into any AI tool, what may be entered only into the approved business tool, and what is unrestricted.
- **Redaction habits.** Train staff to replace names and ID numbers with placeholders when asking for help with drafting.
- **Technical safeguards.** Microsoft's [Purview documentation for AI apps](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview) describes endpoint data loss prevention policies that can warn or block users from pasting sensitive information, such as card numbers, into third-party generative AI sites accessed through a browser. Comparable controls exist in other security platforms.
- **Logging.** Use audit features on the approved tool so the business can see what was processed if a question ever arises.

Controls on what AI tools can see inside the business matter as well, as covered in [AI with access to more data than it needs](/impact/ai-access-more-business-data-than-needed-oversharing-overexposure-financial-risk/). The wider financial exposure of uncontrolled AI use is described in [uncontrolled AI and company data](/impact/uncontrolled-ai-company-data-financial-risk/).

## What better looks like

The Pietermaritzburg firm provides a business AI service, publishes a one-page data guide with three categories, and trains HR and finance staff to anonymise examples. Endpoint controls warn anyone who pastes ID numbers or bank details into an unapproved AI site. HR still uses AI to draft sensitive letters, but with placeholders instead of real details, and the business can show the Regulator what safeguards exist if ever asked. Running and monitoring controls like these day to day is part of [managed digital operations](/services/managed-digital-operations/), and they belong within a broader approach to [security, access and compliance](/topics/security-access-and-compliance/).

## Practical next actions

1. **Identify high-risk roles.** List the roles that handle the most personal information, such as HR, payroll, finance and customer service.
2. **Define three data categories.** Decide what is prohibited in any AI tool, allowed only in the approved business tool, and unrestricted.
3. **Provide a business AI account.** Give high-risk roles an approved tool under business terms you have reviewed.
4. **Teach redaction.** Show staff how to replace names, ID numbers and account details with placeholders before asking AI for help.
5. **Turn on technical controls.** Enable data loss prevention or browser controls that warn or block sensitive data going to unapproved AI sites.
6. **Update your incident plan.** Add AI-related disclosures to your security compromise response plan so staff know how to report them.

## Common questions

### Is pasting personal information into a chatbot automatically a POPIA breach?

Not automatically; it depends on the circumstances, the service and its terms. But without controls and records, the business may be unable to show that the information was properly protected.

### Do we need expensive software to control this?

Not necessarily. Business AI accounts, clear data categories and training go a long way. Technical controls are often included in security licences a business already holds.

### Can staff still use AI for sensitive tasks like HR letters?

Yes, with care. Using placeholders instead of real names and details lets them get the drafting help they need without exposing personal information.
