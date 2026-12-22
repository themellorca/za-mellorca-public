---
hub: discovery
record_id: DISC-016
slug: password-resets-and-lockouts-eating-it-service-desk-time
title: Password resets and lockouts are eating the IT service desk's time
description: Forgotten passwords, lockouts and lost sign-in phones fill the service desk queue as headcount grows. How self-service recovery, saner policy and caller checks cut the load safely.
lead: Forgotten passwords, lockouts and lost sign-in phones fill the service desk queue as headcount grows. How self-service recovery, saner policy and caller checks cut the load safely.
category: Identity & Access Lifecycle
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Identity & Access Lifecycle
problem_domain: Identity & Access Lifecycle
problem_owner: Head of IT or identity and access lead, with the service desk manager
budget_owner: CIO or COO
sources:
  - Deployment considerations for Microsoft Entra self-service password reset - Microsoft Entra ID | https://learn.microsoft.com/en-gb/entra/identity/authentication/concept-sspr-deploy
  - NIST Special Publication 800-63B | https://pages.nist.gov/800-63-4/sp800-63b.html
  - Password policy: updating your approach | https://www.ncsc.gov.uk/collection/passwords/updating-your-approach
  - Scattered Spider - CISA | https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a
related:
  - Service accounts nobody owns: who answers for the logins your systems use? | /discovery/service-accounts-with-no-business-owner/
  - Contractor accounts are created without a reliable end date | /discovery/contractor-accounts-created-without-a-reliable-end-date/
  - Dormant user accounts that stay active long after anyone uses them | /discovery/dormant-user-accounts-stay-active-long-after-use-stops/
summary: Forgotten passwords, lockouts and lost sign-in phones fill the service desk queue as headcount grows. How self-service recovery, saner policy and caller checks cut the load safely.
layout: plain
---
On a Monday morning at a Pretoria logistics company, the IT service desk opens with fourteen tickets waiting. Nine are password problems: two people locked out after the weekend, three who forgot passwords that expired on Friday, one new starter who never received a first password, and three who cannot sign in to the warehouse system because it has a separate password nobody remembers. By ten o'clock the two technicians have cleared them, and the project work planned for the morning has slipped to the afternoon again.

Password and account recovery is one of the most repetitive jobs an internal IT team does. Each reset is quick. Together they consume a share of support time out of all proportion to their value, and the way they are handled can open a security gap.

## The problem in plain language

People forget passwords, mistype them until they are locked out, and lose the phone that receives their sign-in codes. Each of these events stops them working until someone helps. In many growing businesses that someone is the IT service desk, reached by phone, chat or a colleague walking over.

The service desk verifies the person, usually informally, resets the password and reads or sends a temporary one. Then it happens again next month, for the same person or for someone else, across several systems that each have their own passwords. As headcount grows, the volume grows with it, and skilled staff spend more of their day on the least skilled part of their job.

## What IT leaders are actually trying to solve

Heads of IT describe this as too many password tickets, service desk overload or staff waiting to get back into systems. The underlying need has two halves: let people recover their own accounts safely without calling anyone, and make the cases that still reach the service desk hard for an impostor to exploit.

## What the guidance says

### Let people reset their own passwords

Self-service password reset is the main lever. Microsoft's guide to [planning a self-service password reset deployment](https://learn.microsoft.com/en-gb/entra/identity/authentication/concept-sspr-deploy) describes a feature that lets users reset passwords and unlock accounts without contacting IT, after verifying themselves with methods they registered earlier, and notes that it can reduce non-productive time and support costs for common password issues. Its practical advice is useful whatever product you use: measure the number and average cost of password reset calls before you start, so you can show the effect afterwards; require users to register their recovery methods when they sign in; require one more registered method than is needed for a reset; notify users when their password is reset so they can report a change they did not make; pilot with a small group first; and set the help link to a support address people already know.

### Stop creating resets you do not need

Some reset volume is self-inflicted. The NIST digital identity guidelines, [SP 800-63B](https://pages.nist.gov/800-63-4/sp800-63b.html), state that verifiers and credential service providers shall not require users to change passwords periodically, but shall force a change if there is evidence of compromise. The UK National Cyber Security Centre's password guidance, [updating your approach](https://www.ncsc.gov.uk/collection/passwords/updating-your-approach), makes the same point, saying regular password changing harms rather than improves security, and recommends throttling sign-in attempts over hard lockout because lockout can leave legitimate users unable to get in. Forced expiry every 30 or 60 days and lockout after three attempts both generate service desk tickets. Removing them where policy allows reduces volume without any new tooling.

### Treat the service desk as a target

The service desk route has a security side. A joint US advisory on the Scattered Spider group, published by [CISA](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a), describes attackers posing as employees and calling IT help desks to persuade them to reset passwords or transfer multi-factor authentication to a new device. A business that resets passwords for anyone who sounds plausible on the phone has a weak point that attackers know about. Fewer service desk resets means fewer chances for this to succeed, and the ones that remain need stronger verification.

## Why this becomes urgent

Headcount growth is the usual trigger. Ten new people a month means more first-day sign-in problems, more forgotten passwords and more lockouts. Opening a new site or adding shift workers who sign in on shared devices makes it worse. Other triggers include a move to cloud applications, each with its own account, and a security review that asks how the service desk confirms a caller's identity before resetting a password.

## The economic consequence

The cost falls in three places. Service desk labour goes on repetitive resets instead of improvement work, as captured in [the technician whose expertise is spent on password resets](/moments/the-technician-whose-expertise-is-spent-on-password-resets/). Staff who are locked out lose productive time, especially early in a shift or outside office hours when nobody is available to help. And weak verification on reset calls exposes the business to account takeover, with all the recovery and disclosure costs that follow. Users who cannot cope with many passwords also fall back on risky habits, such as [reusing one password everywhere](/impact/reused-passwords-single-credential-business-risk/).

## The root cause

The root cause is that recovery depends on a person rather than on something the user registered in advance. Several contributing causes usually sit alongside it: password policies that force frequent changes or lock accounts quickly, many separate application passwords instead of single sign-on, recovery methods never registered at onboarding, and no written procedure for how the service desk verifies a caller.

## A practical intervention

Measure first. Count password and lockout tickets for a month, by system, time of day and cause, and estimate the handling time of each.

Turn on self-service recovery for your main identity platform, and make registration of at least two recovery methods part of every new starter's first sign-in. Pilot with one department, fix the issues they raise, then extend.

Review your password policy. Remove forced periodic expiry unless a specific rule requires it, and replace aggressive lockout with throttling or a higher threshold combined with monitoring for suspicious sign-ins.

Reduce the number of passwords. Bring the applications that cause the most tickets under single sign-on where they support it.

Write a service desk verification procedure for the cases that remain. For example, call the person back on a number already held in the HR record, or ask their line manager to confirm, and never reset multi-factor methods on a single unverified call. Log every reset.

## Diagnostic questions

- What share of service desk tickets last month were password resets or lockouts?
- Can staff reset their own password, out of hours, without calling anyone?
- Do new starters register recovery methods on their first day?
- Does your policy force periodic password changes, and why?
- How does the service desk confirm a caller's identity before a reset?

## What good looks like

Most people who forget a password or get locked out recover in minutes on their own, using methods they registered at onboarding. Passwords are not forced to expire on a timer. The main business applications use single sign-on. The few resets that reach the service desk follow a written verification procedure and are logged. Password tickets fall as a share of service desk work, and technicians spend that time on improvements.

## Where Mellorca fits

Mellorca's [managed digital operations](/services/managed-digital-operations/) service can run identity administration day to day, including self-service recovery, registration campaigns and service desk procedures. For related reading, see [security, access control and compliance operations](/topics/security-access-and-compliance/).

## Practical next actions

1. Tag and count all password and lockout tickets for one month, with handling time.
2. Enable self-service password reset for a pilot group and require recovery method registration at sign-in.
3. Add recovery method registration to the new starter checklist.
4. Review password expiry and lockout settings against current NIST and NCSC guidance.
5. Move the three applications that cause the most reset tickets to single sign-on where possible.
6. Write and train a caller verification procedure for service desk resets.

## Common questions

### Is self-service password reset less secure than calling the service desk?

Not when it requires methods the user registered in advance, such as an authenticator app. A service desk that resets on a convincing phone call can be the weaker route, as recent attacks on help desks show.

### Should we stop forcing staff to change passwords every few months?

Current NIST and NCSC guidance advises against periodic forced changes and recommends changing a password when compromise is known or suspected. Check any contractual or regulatory rules that apply to you first.

### What about staff who lose the phone they use to verify?

Require more than one registered recovery method so one loss does not lock them out. For those who lose everything, use a written procedure with stronger checks, such as a manager's confirmation.

*Method note: Microsoft Entra documentation is used as an example of self-service password reset; other identity platforms offer similar features. NIST, NCSC and CISA publications are cited for policy and threat context. No ticket volumes or savings are claimed.*
