---
hub: moments
record_id: STORY-ANGLE-000198
slug: the-contract-worker-without-access-to-the-systems-they-need
title: The Contract Worker Without Access to the Systems They Need
description: Borrowed passwords and idle first weeks are a poor welcome for freelancers. Why guest accounts with an end date suit both the freelancer and the firm.
lead: Borrowed passwords and idle first weeks are a poor welcome for freelancers. Why guest accounts with an end date suit both the freelancer and the firm.
category: Inclusion and Access
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Inclusion and Access
thematic_domain: inclusion_and_access
human_situation: A contract bookkeeper at a small accounting practice works for six weeks from a partner's login because creating her own account would take days, and her changes are recorded under his name.
human_dividend: Time: when contractors get scoped, time-limited access under their own identity before day one, they start producing immediately and staff stop acting as intermediaries.
trade_off: Setting up and reviewing guest access takes effort; some systems need extra licences; tight scoping can slow work; contractor devices bring risk; some work may stay restricted to permanent staff.
epistemic_state: HYPOTHESISED: reasoned from vendor identity documentation and POPIA's security safeguards, not from measured contractor idle time in South African businesses; the worked example is illustrative.
sources:
  - What is Microsoft Entra B2B collaboration? - Microsoft Entra External ID | https://learn.microsoft.com/en-us/entra/external-id/what-is-b2b
  - https://inforegulator.org.za/popia/ | https://inforegulator.org.za/popia/
  - What are lifecycle workflows? - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/what-are-lifecycle-workflows
related:
  - The Owner-Manager Who Can't Afford the Consultant Version | /moments/the-owner-manager-who-cant-afford-the-consultant-version/
  - When a Device Shortage Delays Someone's Whole Career Start | /moments/when-a-device-shortage-delays-someones-whole-career-start/
  - When Disability Accommodations Depend on Manual Workarounds | /moments/when-disability-accommodations-depend-on-manual-workarounds/
summary: Borrowed passwords and idle first weeks are a poor welcome for freelancers. Why guest accounts with an end date suit both the freelancer and the firm.
layout: plain
---
Contract workers are often hired precisely because a business needs their skills quickly, and then spend their first days unable to do anything because they have no access to the systems the work depends on. They borrow a colleague's login, wait for files to be emailed, or sit idle while someone finds the person who can create an account. Giving contractors proper, time-limited access to the right tools is both fairer to them and safer for the business than the workarounds that fill the gap.

This piece looks at why contractors so often end up locked out, what it costs them and the business, and how guest access with sensible limits can close the gap. It is a hypothesis reasoned from vendor identity documentation and the security safeguards described by South Africa's Information Regulator. It is not a study of any particular organisation, and the example below is illustrative.

## An illustrative example

An illustrative example, not a real case: a small accounting practice in East London brings in a contract bookkeeper for the busy months before the tax deadline. The practice's client files, accounting software and shared folders all sit behind staff accounts. Creating a new staff account means a licence, a call to the outside IT provider and a few days' wait.

So the bookkeeper is given a partner's login "just for now". She works from the partner's account for six weeks. Every change she makes appears under his name. When a client query arises about an adjustment, nobody can tell who made it. When the contract ends, the shared password is not changed, because changing it would disrupt the partner's own work.

## Why contractors fall between the gaps

Most small business systems are designed around two kinds of people: employees and nobody. Accounts are created through the same process as permanent staff, which assumes HR paperwork, a licence and a long tenure. Contractors, freelancers and temporary staff do not fit, so they are handled informally. The result is either no access, or too much access through someone else's identity.

Identity tools have a different model for this. Microsoft's documentation on [B2B collaboration in Microsoft Entra](https://learn.microsoft.com/en-us/entra/external-id/what-is-b2b) describes inviting guests who sign in with their own work, school or social identities, so the business does not manage their passwords, while still applying access policies such as multifactor authentication to them. It also describes letting application owners add guests to the apps they manage. Other platforms offer comparable guest or external user features.

## The human tax: access and time

The first cost is access. The contractor is paid, or expects to be paid, for their output, but cannot produce it. Idle days are frustrating for someone whose income depends on delivery, and borrowed access leaves them carrying responsibility for actions recorded under another person's name. The feeling of working in a system built for someone else is described in [the employee locked out by a system built for someone else](/moments/the-employee-locked-out-by-a-system-built-for-someone-else/).

The second cost is time, on both sides. The contractor waits; permanent staff spend time forwarding files, unlocking screens and answering questions the system could have answered. The waiting mirrors the experience in [why the first week of a new job is spent waiting](/moments/why-the-first-week-of-a-new-job-is-spent-waiting/), only compressed into a contract that may last a few weeks.

## The root operational cause

The cause is that access is tied to employment status rather than to the work being done. There is no simple, pre-agreed way to say: this person needs these three systems for these eight weeks, under their own name. Without that, every contractor becomes an exception, and exceptions are handled with shared passwords. Strict controls can also be experienced as suspicion, the tension explored in [when access controls feel like distrust](/moments/when-access-controls-feel-like-distrust/).

The law points in the same direction as fairness. The Information Regulator's page on [POPIA](https://inforegulator.org.za/popia/) explains that section 19 requires reasonable technical and organisational measures to protect personal information, with examples including access controls and multifactor authentication. Shared logins make it hard to show those measures are working, because nobody can tell who accessed what.

## What could realistically change

- **Create a contractor access pattern.** Decide in advance which systems contractors usually need and how they will get access, so each new contract is routine rather than an exception.
- **Use guest or external accounts.** Where the platform supports it, invite contractors as guests who sign in with their own identity, rather than creating staff accounts or sharing passwords.
- **Set an end date at the start.** Give every contractor account an expiry tied to the contract, and review it before renewal.
- **Scope access to the work.** Give access to the client folders and tools the contract needs, not the whole shared drive.
- **Prepare before day one.** Request access when the contract is signed, so it is ready when the contractor starts.
- **Automate joiners and leavers.** Identity tools can run joiner and leaver steps on schedule. Microsoft's [lifecycle workflows](https://learn.microsoft.com/en-us/entra/id-governance/what-are-lifecycle-workflows) documentation describes getting users ready on day one and revoking access in a timely way, though it needs additional licensing.

The wider subject of who can reach which systems is covered on the [security, access and compliance topic page](/topics/security-access-and-compliance/). Setting up guest access and connecting it to the tools contractors use is the kind of work covered by [systems implementation and integration](/services/systems-implementation-integration/).

## The human dividend: time

The dividend is time. The contractor starts producing on the first morning instead of the first week, under their own name, with their work properly attributed. Permanent staff stop acting as intermediaries. When the contract ends, access ends with it, and nobody has to change a password they share with a stranger.

## The business outcome

Contract spend buys more output because less of it is spent waiting. Audit trails show who did what, which helps with client queries and quality reviews. The business can demonstrate reasonable safeguards over client information. Bringing in specialist help becomes faster and less risky, which makes flexible staffing a more practical option.

## The trade-off

Guest access is not free of effort. Someone has to set up the pattern, approve each request and remember to review expiry dates. Some systems do not support guest accounts and may need extra licences. Tighter scoping can frustrate contractors who are used to broad access, and can slow work if the scope was set too narrowly. Personal devices used by contractors bring their own risks. And some businesses will still decide that certain work is too sensitive for anyone outside the permanent team.

## Practical next actions

1. **Find the shared logins.** Ask staff whether any account is currently used by more than one person, including past contractors.
2. **List contractor systems.** Write down the systems your last three contractors needed and how long it took to give them access.
3. **Check guest options.** Find out whether your email, file storage and accounting tools support guest or external accounts.
4. **Write a one-page procedure.** Cover who requests contractor access, who approves it, what is granted by default and when it expires.
5. **Close old access.** Remove or change any access still held by contractors whose work has ended.

## Common questions

### Is it really a problem to let a contractor use a staff login?

It means every action is recorded under the wrong name, so errors and client queries cannot be traced. It also makes it hard to show that personal information is protected with proper access controls.

### Do contractors need a paid licence for every system?

Not always. Some platforms allow guest users at little or no extra cost, while others require a licence, so check each system before deciding.

### How do we make sure access ends when the contract does?

Set an expiry date when access is granted and review it at renewal. Where tools support automated leaver steps, use them so removal does not depend on memory.
