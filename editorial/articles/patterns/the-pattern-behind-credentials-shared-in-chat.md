---
hub: patterns
record_id: PAT-360
slug: the-pattern-behind-credentials-shared-in-chat
title: The Pattern Behind Credentials Shared in Chat
description: Passwords for the bank portal, the supplier site and the shared mailbox are posted in WhatsApp and Teams so work can continue. Why it happens and why it lingers.
lead: Passwords for the bank portal, the supplier site and the shared mailbox are posted in WhatsApp and Teams so work can continue. Why it happens and why it lingers.
category: Security, Access & Operational Risk
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Security, Access & Operational Risk
pattern_family: Security, Access & Operational Risk
observable_condition: Usernames and passwords for bank, supplier, mailbox and hosting accounts are posted in chat groups or emails so colleagues can log in, and remain in message histories indefinitely.
primary_identification: Access workaround: the business has no fast, legitimate route to grant, share or delegate access, so sending the password is the only way to keep work moving.
commercial_value_dimensions: Fraud and payment risk, accountability, business continuity and POPIA security compliance
sources:
  - Use Strong Passwords - CISA | https://www.cisa.gov/secure-our-world/use-strong-passwords
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
related:
  - Why do former employees still have access? | /patterns/why-do-former-employees-still-have-access/
  - Why Offboarding Is a Security Workflow, Not an HR Checklist | /patterns/why-offboarding-is-a-security-workflow-not-an-hr-checklist/
  - When AI agents can act but governance cannot see them | /patterns/when-ai-agents-can-act-but-governance-cannot-see-them/
summary: Passwords for the bank portal, the supplier site and the shared mailbox are posted in WhatsApp and Teams so work can continue. Why it happens and why it lingers.
layout: plain
---
## Observable condition

Someone needs to log in to the supplier ordering portal while the buyer is on leave. A colleague posts the username and password in the team's WhatsApp group. A week later, the office manager shares the shared mailbox password in a Teams chat so a temp can check orders. The website hosting login is sent by email to the new marketing assistant. Each message solves an immediate problem, and nobody thinks about it again.

Months later, those credentials are still sitting in chat histories on a dozen phones, including those of people who have since left. Nobody changed the passwords after sharing them. Some of the same passwords are used for other accounts.

An illustrative example: a family-owned freight forwarding business in Durban with twenty-five staff. Logins for customs, shipping line and bank portals are shared in a group chat "for emergencies". A review finds more than thirty credentials in chat history, several belonging to systems that handle payments.

## Realisation

The realisation is that sharing credentials in chat is a symptom of a missing process, not just careless behaviour. People share passwords because work needs to continue when the account holder is absent, because the system only allows one login, or because nobody knows how to give a colleague proper access. Chat is simply the fastest channel available.

Once shared, a credential cannot be un-shared. Chat messages are copied to every member's device, backed up to personal cloud accounts and kept indefinitely. [CISA's guidance on strong passwords](https://www.cisa.gov/secure-our-world/use-strong-passwords) recommends using a password manager to generate, store and fill passwords so they never need to be written down or kept in a file, and warns that reusing passwords means one breach can expose every account sharing it. A chat group is the opposite of that model.

**Realisation prompt:** if you searched your team's chat history for the word "password", what would you find?

## Identification

This is an access workaround pattern. The visible symptom is credentials posted in chat and email. The common assumption is that staff need security awareness training. The structural cause is that the business has no fast, legitimate way to grant or delegate access, so sharing the password is the only way to keep work moving.

Related patterns: [the hidden risk of shared accounts](/patterns/the-hidden-risk-of-shared-accounts/), [when system access is granted through chat messages and memory](/patterns/when-system-access-is-granted-through-chat-messages-and-memory/) and [why security problems often begin with operational convenience](/patterns/why-security-problems-often-begin-with-operational-convenience/). This article focuses on credentials themselves travelling through chat.

## Diagnosis

- **Single-login systems.** Some portals allow only one user per business, so the login is shared by design.
- **No delegation route.** When someone is away, there is no way to give a colleague temporary access except their password.
- **No shared vault.** The business has no password manager, so credentials live in heads, notebooks and messages.
- **No rotation after sharing.** Passwords are rarely changed after being shared or after staff leave.
- **No inventory of accounts.** Nobody has a list of external systems, who has access and how that access is controlled.

## Commercial impact

The commercial value at stake is fraud prevention, data protection, business continuity and accountability.

Credentials in chat history can be found by anyone with access to a member's phone, including former staff and anyone who compromises a personal device. Where those credentials open banking, payment or supplier portals, the exposure is direct financial risk: altered bank details, fraudulent orders or diverted payments.

Shared logins also destroy accountability. When several people use one account, the business cannot tell who made a change, approved a payment or downloaded data. Investigating an incident becomes guesswork.

Where the systems hold personal information, [section 19 of POPIA](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/) requires a responsible party to secure the integrity and confidentiality of that information through appropriate technical and organisational measures, and to guard against unauthorised access. Passwords spread across personal chat histories make it difficult to show those measures are in place.

## Common misidentification

The common response is a warning email or a training session telling staff not to share passwords. Training matters, but if the business offers no alternative, staff will still share credentials when a supplier order must go out today. Another response is to change all passwords after an incident, which helps once but does not stop the next round of sharing.

## Possibility

In a better state, every external system the business uses is on an inventory with an owner. Where a system supports individual logins, each person has their own, with access granted and removed through a defined request. Where a shared login is unavoidable, it lives in a business password manager that lets authorised staff use it without seeing or copying it, and records who accessed it. Delegation for leave and emergencies is planned in advance. Passwords are rotated when staff leave. Chat is used for conversation, not credentials.

## Intervention

Start by finding out what has already been shared, then provide a legitimate alternative before asking staff to stop.

## Practical next actions

1. **Inventory external accounts.** List every portal and service the business logs in to, with an owner for each.
2. **Search for shared credentials.** Ask staff to check chat groups and email for posted passwords, and change any that are found.
3. **Introduce a business password manager.** Store shared credentials there with access limited to the people who need them.
4. **Use individual logins where possible.** Ask suppliers and banks whether they support multiple users and role-based access.
5. **Plan delegation.** Decide in advance who covers each critical account during leave and how they get access.
6. **Rotate on exit.** Make changing shared passwords a standard offboarding step.

## Diagnostic questions

- How many business passwords are sitting in chat or email history today?
- Which systems allow only one login for the whole business?
- How does a colleague get access to a system when its usual user is on leave?
- When staff leave, which passwords are changed?
- Could you tell who used a shared login to make a specific change?

## Article summary

Credentials shared in chat are a sign that the business has no fast, legitimate way to give or delegate access, so passwords travel through the quickest channel available. They then sit in chat histories for years. An account inventory, a password manager and planned delegation remove the need to share. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine how access to your key systems is shared today and how Mellorca may be able to help.
