---
hub: moments
record_id: STORY-ANGLE-000181
slug: why-older-customers-get-stuck-at-the-login-screen
title: Why Older Customers Get Stuck at the Login Screen
description: Password rules, codes that expire in seconds and puzzles that prove you are human can turn a simple account check into a call for help. How login design affects customers who would rather manage on their own.
lead: Password rules, codes that expire in seconds and puzzles that prove you are human can turn a simple account check into a call for help. How login design affects customers who would rather manage on their own.
category: Inclusion and Access
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Inclusion and Access
thematic_domain: inclusion_and_access
human_situation: A retired client is locked out of a portal after a forced password change, complex rules and a code that expires in sixty seconds, and must phone for help to see their own statement.
human_dividend: Autonomy: a simple, forgiving login lets customers manage their own accounts at their own pace without depending on staff or family.
trade_off: Relaxed authentication carries some security risk; regulated data may need stricter controls; some customers prefer personal help; vendor settings may not be changeable on cheaper plans.
epistemic_state: HYPOTHESISED: reasoned from W3C accessibility guidance and NIST authentication guidance, not from measured lockout rates among older customers in South Africa; the worked example is illustrative.
sources:
  - Understanding Success Criterion 3.3.8: Accessible Authentication (Minimum) - WAI - W3C | https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html
  - Older Users and Web Accessibility: Meeting the Needs of Ageing Web Users | https://www.w3.org/WAI/older-users/
  - NIST Special Publication 800-63B | https://pages.nist.gov/800-63-3/sp800-63b.html
  - Understanding Success Criterion 3.2.6: Consistent Help - WAI - W3C | https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html
related:
  - When a Mobile-Only Customer Meets a Desktop-Only Process | /moments/when-a-mobile-only-customer-meets-a-desktop-only-process/
  - Why Language Barriers Show Up in Software Choices | /moments/why-language-barriers-show-up-in-the-software-a-business-chooses/
  - When rural connectivity decides who can work remotely | /moments/when-a-weak-signal-decides-who-gets-flexible-work/
summary: Password rules, codes that expire in seconds and puzzles that prove you are human can turn a simple account check into a call for help. How login design affects customers who would rather manage on their own.
layout: plain
---
A retired customer wants to check a statement on a supplier's portal. The password they set last year no longer works because the site now forces a change every ninety days. The reset link arrives, but the new password must contain a symbol, a capital letter and a number, and cannot match any of the last five. A six-digit code is sent by SMS and expires before they have found their glasses. On the third attempt the account locks. They phone the business, and a staff member talks them through it. The statement takes forty minutes to see.

This piece looks at why login screens are where many older customers get stuck, and what a business can change so that people who want to manage their own accounts can do so. It is a hypothesis reasoned from web accessibility and identity guidance, not a survey of older customers. Age is not destiny: many older people use digital services with ease, and many younger people struggle with logins. The argument is about design choices that make the task harder than it needs to be for anyone with less sharp eyesight, memory or dexterity on a given day.

## The login is a test the customer did not ask to take

For most services, signing in is not the point. The customer wants to see a statement, book a slot or update a detail. Yet the login step often asks more of them than anything that follows. It may require remembering a long string, retyping a code from another device, solving a picture puzzle or navigating a reset process with its own rules.

The W3C's explanation of [accessible authentication](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html) calls these cognitive function tests: tasks that require a person to remember, manipulate or transcribe information. The guidance says such a step should have an alternative, or a mechanism to help, such as allowing password managers to fill fields and allowing copy and paste. It notes that blocking paste or forcing people to retype codes generally fails unless another route is offered.

## Why age can make the step harder

The W3C's page on [older users and web accessibility](https://www.w3.org/WAI/older-users/) describes common age-related changes that affect web use: reduced contrast sensitivity and difficulty focusing on near objects, lower dexterity and fine motor control, and changes in short-term memory and attention that make multi-step tasks harder to follow. It also notes that these needs overlap heavily with those of people with disabilities, so accessible design generally helps older users too.

Put those changes next to a typical login flow and the friction becomes clear. Small text fields, a code that must be copied quickly from a phone to a laptop, a password that must be recalled exactly, and a lockout after three tries all press on exactly the abilities that may have changed.

## Some of the hardest rules are not required

Many small businesses adopt strict password rules because they look secure. Current identity guidance is more nuanced. The US National Institute of Standards and Technology's [digital identity guidelines on authentication](https://pages.nist.gov/800-63-3/sp800-63b.html) say verifiers should allow paste into password fields to support password managers, should not impose composition rules such as mixtures of character types, and should not require passwords to be changed periodically without evidence of compromise. In other words, some of the rules that lock customers out add frustration without adding much protection.

That does not mean security can be relaxed. It means a business can often choose controls that protect accounts without making the customer pass a memory test every time. The related story [the relief of a password you don't have to reset](/moments/the-relief-of-a-password-you-dont-have-to-reset/) looks at the same issue from the staff side.

## An illustrative example

An illustrative example, not a real case: a medical aid broker in Bloemfontein offers clients an online portal for claims statements. A large share of its clients are retired. The portal requires password changes every three months and a one-time code that expires in sixty seconds. The broker's two administrators spend much of each Monday on the phone helping clients get back into their accounts. Some clients have given up and simply ask for statements by post, which costs the business more and leaves the client waiting.

## The human tax: access and dignity

The first cost is access. A customer who cannot get past the login cannot use the service, however well the rest of it is designed. The second is dignity. Having to phone for help to see one's own information, or asking a grandchild to log in, can feel like a small loss of independence. It is a different kind of cost from [the friction of proving who you are again and again](/moments/the-friction-of-proving-who-you-are-again-and-again/): here the problem is not repetition but a test that is harder for some people to pass.

## The human dividend: autonomy

The dividend is autonomy. When a login is simple and forgiving, customers can manage their own accounts at their own pace, without depending on staff or family. That is the sense in which [self-service can feel like respect](/moments/why-self-service-can-feel-like-respect/). It also matters that help is easy to find when it is needed. The W3C guidance on [consistent help](https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html) asks that contact details or support options appear in the same place across pages, because people who get stuck may otherwise give up or seek help from less secure sources.

## What could realistically change

Several changes are within reach of a small business or its software supplier. Allow paste and password managers. Drop forced periodic password changes and complex composition rules where your platform allows, while keeping checks against known-compromised passwords. Give one-time codes a reasonable lifetime. Offer an alternative sign-in, such as a link sent by email, where the risk level allows. Make fields and text large enough to read on a phone. Put a phone number or help link in the same place on every page, including the login screen.

It is also worth asking whether some tasks need a login at all. A statement request or appointment booking may be possible through a verified email link or a phone call, without a full account.

## Practical next actions

1. **Test the login on a bad day.** Ask someone unfamiliar with your portal to sign in on a phone, with screen zoom on, and note every point where they hesitate.
2. **Check the password rules.** Ask your software supplier whether paste is allowed, whether periodic changes are forced and whether composition rules can be relaxed in line with current guidance.
3. **Lengthen code lifetimes.** Make sure one-time codes last long enough to be found and typed without a rush.
4. **Show help on the login page.** Put a phone number or help link in a consistent place, visible before the customer is locked out.
5. **Track lockout calls.** Count how many support calls each week are about getting into accounts, and review the figure after each change.

## The business outcome

Fewer lockouts mean fewer support calls, fewer requests for paper alternatives and more customers using the self-service options the business has paid for. Staff time spent on resets can move to work that needs a person. The scale of the benefit depends on how many customers use the portal and how often.

## The trade-off

Every change to authentication has a security dimension. Longer code lifetimes and email links carry some risk, and businesses handling health or financial information may have regulatory reasons to keep stricter controls, including obligations under the Protection of Personal Information Act. Some customers prefer to be helped by a person and should keep that option. Changing a vendor's login settings may not be possible on cheaper plans. The aim is to remove tests that do not add protection, not to remove protection.

## Why it matters

A login screen is a small thing, but it decides who gets to use a service on their own terms. Designing it so that people with changing eyesight, memory or dexterity can still get through is part of treating customers as capable adults.
