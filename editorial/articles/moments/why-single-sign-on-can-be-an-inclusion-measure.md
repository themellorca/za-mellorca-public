---
hub: moments
record_id: STORY-ANGLE-000199
slug: why-single-sign-on-can-be-an-inclusion-measure
title: Why Single Sign-On Can Be an Inclusion Measure
description: Every extra login is another memory test that some staff fail. How one well-supported sign-in, with self-service reset, widens who can do the job.
lead: Every extra login is another memory test that some staff fail. How one well-supported sign-in, with self-service reset, widens who can do the job.
category: Inclusion and Access
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Inclusion and Access
thematic_domain: inclusion_and_access
human_situation: A skilled caregiver at a home-care agency juggles five separate logins kept in a notebook, and after one lockout records visits on paper for three days until the office can reset her password.
human_dividend: Time: when staff sign in once and can reset their own password, they stop losing days to lockouts and their skills are no longer hidden behind login screens.
trade_off: SSO concentrates risk on one account; not all apps support it and some charge extra; an identity provider outage affects many systems; self-service reset needs upfront registration; passwordless methods need devices.
epistemic_state: HYPOTHESISED: reasoned from vendor SSO and password reset documentation and W3C accessible authentication guidance, not from measured lockout rates in South African businesses; the worked example is illustrative.
sources:
  - What is single sign-on in Microsoft Entra ID? - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/what-is-single-sign-on
  - Understanding Success Criterion 3.3.8: Accessible Authentication (Minimum) - WAI - W3C | https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html
  - Self-service password reset deep dive - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-howitworks
related:
  - When Information Lives Only in One Person's Language | /moments/when-key-information-exists-only-in-one-persons-language/
  - The Learner Who Can't Reach Training Outside the Office | /moments/the-learner-who-cant-reach-training-outside-the-office/
  - When Disability Accommodations Depend on Manual Workarounds | /moments/when-disability-accommodations-depend-on-manual-workarounds/
summary: Every extra login is another memory test that some staff fail. How one well-supported sign-in, with self-service reset, widens who can do the job.
layout: plain
---
Single sign-on is usually sold as a security and convenience feature, but for some people it decides whether they can do their job at all. Every separate login is another password to remember, another code to copy and another chance to be locked out. For staff with memory or learning difficulties, people working in a second language, or anyone who signs in rarely, a pile of separate logins is a real barrier. One well-supported sign-in removes much of it.

This piece looks at sign-in as an inclusion question, who bears the cost of many logins, and what changes when access runs through one identity. It is a hypothesis reasoned from vendor documentation on single sign-on and self-service password reset and from the W3C's accessibility guidance on authentication. It is not a study of any particular workplace, and the example below is illustrative.

## An illustrative example

An illustrative example, not a real case: a home-based care agency in Mbombela employs caregivers who visit clients across the region. Each caregiver uses a rostering app, a visit-notes system, an email account, a payslip portal and a training site. All five have different usernames, different password rules and different reset processes.

One experienced caregiver, very good with clients, struggles with reading long instructions and finds memorising passwords hard. She writes them in a notebook kept in her bag. When she is locked out of the notes system after a password change, she phones the office, but the person who can reset it is on leave. For three days she records visits on paper, and the office retypes them. Her skill with clients is not in question; her ability to get through five login screens is.

## Why sign-in is an inclusion issue

Accessibility standards treat login as a place where people can be excluded. The W3C's explanation of [WCAG 2.2 success criterion 3.3.8, Accessible Authentication](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html) recognises that remembering passwords, transcribing one-time codes and solving puzzles can exclude people with cognitive disabilities. It asks that such tests be avoidable, or supported by mechanisms such as password managers and copy and paste.

Every extra login multiplies those tests. A person who can manage one password reliably may not manage five, each with its own rules and expiry dates. The burden is uneven: it falls hardest on people with memory or reading difficulties, people less confident with technology, and people who use a system only occasionally. That pattern is visible in [why logging in is the hardest part of some jobs](/moments/why-logging-in-is-the-hardest-part-of-some-jobs/) and in [ten open tabs and five logins](/moments/ten-open-tabs-and-five-logins/).

## The human tax: access and time

The first cost is access. A locked-out worker cannot record their work, check their roster or read their payslip, sometimes for days. They may also feel embarrassed to ask for help again, which leads to notebooks of passwords and shared accounts.

The second cost is time, for the worker and for whoever handles resets. Each lockout pulls someone at the office away from other work, and each paper workaround creates retyping later. Small business owners often become the de facto help desk, a role described in [the relief of a password you don't have to reset](/moments/the-relief-of-a-password-you-dont-have-to-reset/).

## The root operational cause

Separate logins accumulate because each tool is bought on its own, usually to solve one problem, and comes with its own account system. Nobody decides to make sign-in hard; it simply grows with every new app. Password policies are then set per system, sometimes with frequent forced changes, which multiplies the chances of a lockout.

Single sign-on changes the model. Microsoft's documentation on [single sign-on in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/what-is-single-sign-on) describes users signing in once with one set of credentials and then opening every assigned application without signing in again. It lists fewer credentials to keep, consistent policies, access managed from one place and fewer password resets reaching the help desk. Other identity providers offer similar capabilities.

## What could realistically change

- **Count the logins.** List every system each role signs in to, and how often each one locks people out.
- **Connect what you can to one identity.** Many business apps support sign-in with an existing work account. Start with the systems people use every day.
- **Turn on self-service reset.** Microsoft describes [self-service password reset](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-howitworks) as letting users unblock themselves without an administrator or help desk. Ask users to register more than one method so a lost phone does not lock them out.
- **Allow password managers and paste.** Make sure login pages let people paste passwords and use password managers rather than retyping.
- **Prefer passwordless options where practical.** Sign-in methods that do not rely on memory, such as app approvals or security keys, help many users, though they bring their own device needs.
- **Write sign-in help in plain language.** A one-page guide with pictures, in the languages staff use, helps more than a long policy document.

Single sign-on sits within the broader subject of who can reach which systems, discussed on the [security, access and compliance topic page](/topics/security-access-and-compliance/). Setting up a central identity and connecting apps to it is part of [digital infrastructure](/services/digital-infrastructure/) work.

## The human dividend: time

The dividend is time, and with it some dignity. The caregiver signs in once in the morning and reaches her roster, notes and payslip without a notebook of passwords. When she forgets, she resets it herself in two minutes rather than waiting three days. The office stops retyping paper notes. Her competence with clients is no longer hidden behind a login screen.

## The business outcome

Fewer lockouts mean more work recorded on time and fewer interruptions for whoever handles resets. Central sign-in makes it easier to apply consistent security, such as multifactor authentication, and to remove access quickly when someone leaves. Staff who previously avoided systems start using them, which improves the quality of records the business depends on.

## The trade-off

Single sign-on concentrates risk: if one account is compromised, every connected app is exposed, so strong authentication on that account matters more. Not every app supports it, and some vendors charge more for the feature. Setting it up takes time and some technical help. If the identity provider has an outage, many systems become unavailable at once. Self-service reset depends on people registering their methods, which needs a little upfront effort and support. Passwordless methods may require phones or keys that not every worker has.

## Practical next actions

1. **Map sign-ins by role.** List each system per role and mark which ones cause the most lockouts.
2. **Check SSO support.** For the top three systems, find out whether they can use your existing work accounts for sign-in.
3. **Enable self-service reset.** Turn it on for staff accounts and help each person register two recovery methods.
4. **Test with real users.** Ask two staff members who find logins hard to try the new sign-in path and note where they get stuck.
5. **Retire the notebooks.** Once SSO and reset work, offer a password manager for remaining systems and ask staff to stop writing passwords down.

## Common questions

### Is single sign-on less secure because one password opens everything?

It concentrates risk on one account, so that account needs strong protection such as multifactor authentication. In exchange, people reuse and write down fewer passwords, and access can be removed from one place.

### Can a small business afford single sign-on?

Many business email and productivity subscriptions already include an identity service that supports it for common apps. Costs rise mainly when specific apps charge extra for the feature.

### How does this help staff with disabilities?

Fewer passwords and codes means fewer memory and transcription tests, which W3C guidance identifies as barriers for people with cognitive disabilities. It also helps anyone who signs in rarely or is less confident with technology.
