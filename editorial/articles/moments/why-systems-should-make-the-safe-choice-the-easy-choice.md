---
hub: moments
record_id: STORY-ANGLE-000248
slug: why-systems-should-make-the-safe-choice-the-easy-choice
title: Why Systems Should Make the Safe Choice the Easy Choice
description: Rules on paper lose to shortcuts on busy days. Designing finance controls as the default route protects people from carrying risk alone and makes work calmer.
lead: Rules on paper lose to shortcuts on busy days. Designing finance controls as the default route protects people from carrying risk alone and makes work calmer.
category: Health, Safety and Wellbeing
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Health, Safety and Wellbeing
thematic_domain: health_safety_and_wellbeing
human_situation: An accounts clerk at a small logistics firm captures new supplier banking details from an urgent email because the written call-back and approval rule is slower than the shortcut, then worries about it overnight.
human_dividend: Predictability: when banking changes always follow one form, a call-back to a verified number and a second approval, staff no longer have to decide under pressure whether to bend the rule, and the background worry of being the last line of defence eases.
trade_off: Call-backs and holding periods slow payments and irritate some suppliers; separation of duties needs two available people; over-engineered controls create new friction that people route around.
epistemic_state: HYPOTHESISED: reasoned from HSE human factors guidance on errors and violations, the NCSC secure by default principles and FBI IC3 business email compromise data, not from measured control failures in South African businesses; the worked example is illustrative.
sources:
  - Managing human failures: Overview - HSE | https://www.hse.gov.uk/humanfactors/topics/humanfail.htm
  - Secure by Default | https://www.ncsc.gov.uk/information/secure-default
  - Internet Crime Complaint Center (IC3) - Business Email Compromise: The $55 Billion Scam | https://www.ic3.gov/PSA/2024/PSA240911
related:
  - Why Clear Escalation Paths Protect People | /moments/why-clear-escalation-paths-protect-people/
  - Why Lone Workers Need Systems That Notice | /moments/why-lone-workers-need-systems-that-notice/
  - Why Predictable Pay Matters to Wellbeing | /moments/why-predictable-pay-matters-to-wellbeing/
summary: Rules on paper lose to shortcuts on busy days. Designing finance controls as the default route protects people from carrying risk alone and makes work calmer.
layout: plain
---
Most people at work want to do the careful thing. They want to check the account number, wait for the second approval and keep the payroll file away from personal email. What stops them is rarely attitude. It is usually that the careful route takes four extra clicks, a phone call nobody answers and a delay the supplier is already complaining about, while the shortcut takes ten seconds. When the safe option is also the slow and awkward one, shortcuts become the normal way of working, and the people taking them carry a low hum of worry about the day one goes wrong.

This article argues that the fix belongs in the design of the work rather than in more reminders to be careful. It is a hypothesis reasoned from published guidance on human error, on building security in by default and on payment fraud. It does not describe any particular business, and the example that follows is illustrative.

## An illustrative example

An illustrative example, not a real case: a small logistics firm in Pietermaritzburg has an accounts clerk, a financial manager and an owner who travels often. The written rule says any new supplier banking details must be confirmed by phone and approved by the financial manager before the first payment. In practice, the supplier list lives in a shared spreadsheet that anyone in the office can edit, the bank portal accepts new beneficiaries from the clerk's login, and the financial manager's approval is a reply-all email saying "fine".

On a busy Thursday a familiar supplier emails new banking details with an urgent invoice. The clerk knows the rule, but the phone number on the invoice is the only one to hand, the manager is in a meeting and the driver is waiting. The clerk updates the spreadsheet, captures the beneficiary and pays. This time the change is genuine. The clerk still lies awake that night wondering, and decides to be "more careful next time", which in practice means carrying more of the risk personally rather than changing anything about the process.

## Why people take the unsafe route

The UK Health and Safety Executive's [guidance on human failure](https://www.hse.gov.uk/humanfactors/topics/humanfail.htm) separates errors, which are unintended, from violations, which are deliberate departures from a rule. It describes violations as usually well-meaning attempts to get the job done, often driven by poor task design, unworkable rules or pressure. It also notes that training alone will not remove slips and lapses, and recommends designing errors out of the task wherever possible, with workers involved in shaping the procedures they have to follow.

Security practice points the same way. The UK National Cyber Security Centre describes [secure by default](https://www.ncsc.gov.uk/information/secure-default) as building protection in from the start, fixing root causes rather than symptoms, and keeping the burden on users low so that staying safe does not need specialist knowledge or unusual behaviour. Applied to a finance office, that means the controlled route should be the one the system offers first, not an optional extra people have to remember.

The stakes are real. The FBI's Internet Crime Complaint Center reported in a [2024 announcement on business email compromise](https://www.ic3.gov/PSA/2024/PSA240911) 305,033 incidents and about US$55.5 billion in exposed losses between October 2013 and December 2023. Its first protective recommendation is to verify any request to change account information through a secondary channel, such as a call to a number already known, which is exactly the step that tends to get skipped when it is inconvenient.

## The human tax: safety and wellbeing

When the safe route is hard, the cost lands on individuals. People absorb the risk in their heads, re-checking at night, dreading an audit and quietly blaming themselves for every near miss. If something does go wrong, the record often shows a person who "did not follow the procedure" rather than a procedure that could not be followed under pressure, the pattern described in [why errors caused by systems get logged as human error](/moments/why-system-caused-errors-end-up-logged-as-human-error/). Over time, that combination of constant vigilance and personal blame wears down even conscientious staff.

## The root operational cause

The underlying problem is that controls were added as rules on paper rather than as features of the workflow. The spreadsheet does not distinguish between reading supplier details and changing them. The bank portal lets one person both add and pay a beneficiary. Approval lives in email, so there is no record linking the approval to the change. Each shortcut is small, but together they mean safety depends entirely on willpower at the busiest moment of the day. A related pattern, where risky workarounds become part of how money moves, is explored in [when unsafe shortcuts are built into the finance workflow](/moments/when-unsafe-shortcuts-are-built-into-the-finance-workflow/).

## What could realistically change

- **Make the controlled route the default route.** Supplier and employee banking changes come in through one form, not through email, and the form triggers the call-back step automatically.
- **Use the separation your tools already offer.** Many business banking portals and accounting packages allow one user to capture and another to release. Switching that on is cheaper than any new system.
- **Keep a verified contact list.** Hold supplier phone numbers in a protected record that only the financial manager can change, so the call-back never relies on a number printed on the suspicious document.
- **Remove unworkable rules.** If a rule is routinely broken, ask the people breaking it why. A rule nobody can follow on a Thursday afternoon is a design flaw, not a discipline problem.
- **Allow recovery.** Build in a short holding period before new beneficiaries are paid, so a mistake can be caught, in the spirit of [why people need to be able to undo mistakes](/moments/why-people-need-to-be-able-to-undo-mistakes/).

Questions about who may change what, and how controls are evidenced, sit on the [security, access and compliance topic page](/topics/security-access-and-compliance/). Turning a paper rule into a form, an approval step and a log is the kind of work covered by [business automation](/services/business-automation/), although several of the steps above need nothing more than a settings change and a team conversation.

## The human dividend: predictability

The dividend is predictability. When the safe path is the obvious one, staff know what will happen each time a change arrives: the form, the call, the second approval, the payment. They no longer have to decide, under pressure, whether this is the day to bend the rule. That reduces the background worry that comes with being the last line of defence, and it makes the working day calmer in a way that does not depend on anyone being heroic.

## The business outcome

Fewer unverified changes mean lower exposure to payment fraud and fewer costly recoveries. Clear records of who approved what make audits shorter and disputes easier to settle. New staff learn the right way because it is the only obvious way. And the business stops relying on the private anxiety of one clerk as its main control.

## The trade-off

Making the safe route easy is not the same as making it instant. Call-backs and holding periods add time, and some suppliers will be irritated. Separating capture and release needs two available people, which is hard in very small teams and during leave. Over-engineering controls can create new friction that people route around. The aim is a proportionate set of defaults, reviewed with the people who use them, not a fortress.

## Practical next actions

1. **List the shortcuts.** Ask the finance team, without blame, which rules they skip and when.
2. **Pick the riskiest one.** For most small businesses this is changing banking details.
3. **Check existing settings.** Look at your bank portal and accounting system for dual authorisation and user roles you are not using.
4. **Create one intake route.** Replace email changes with a single form and a call-back to a verified number.
5. **Review after a month.** Ask whether the new route is actually being used, and adjust it where it is still awkward.

## Common questions

### Isn't this just a training problem?

Training helps people understand why a control exists, but human factors guidance is clear that it does not remove slips and lapses. Redesigning the task so the safe route is the easy one tends to last longer than reminders.

### Do we need new software to do this?

Often not at first. Many banking portals and accounting packages already support separate capture and release roles, and a verified contact list and a single change form can be set up with tools most offices already have.

### What if our team is too small to separate duties?

Use what separation you can, such as the owner releasing payments from a phone after a clerk captures them. Where two people are not available, a holding period and a call-back still add a meaningful check.
