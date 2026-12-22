---
hub: moments
record_id: STORY-ANGLE-000230
slug: why-phishing-training-isnt-enough-without-better-systems
title: Why Phishing Training Isn't Enough Without Better Systems
description: Training asks staff to spot every scam, then blames them when one gets through. How call-backs, dual approval and easy reporting share the load.
lead: Training asks staff to spot every scam, then blames them when one gets through. How call-backs, dual approval and easy reporting share the load.
category: Health, Safety and Wellbeing
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Health, Safety and Wellbeing
thematic_domain: health_safety_and_wellbeing
human_situation: A finance administrator at a small engineering consultancy, who passed every test phishing email, updates a supplier's bank details from a convincing fake email during month end and pays the next invoice to a fraudster.
human_dividend: Predictability: when payment changes always need a call-back and a second approver, and reporting is easy and blame-free, staff no longer carry the decision alone and can open their inbox without dread.
trade_off: Call-backs and dual approval slow payments; multi-factor sign-in adds steps and needs a lost-phone plan; filtering can block genuine mail; a blame-free culture can feel lax to some owners; no defence stops every attack.
epistemic_state: HYPOTHESISED: reasoned from NCSC phishing guidance, FBI IC3 business email compromise data and the POPIA security safeguards framework, not from measured phishing outcomes in South African businesses; the worked example is illustrative.
sources:
  - Phishing attacks: defending your organisation | https://www.ncsc.gov.uk/guidance/phishing
  - Internet Crime Complaint Center (IC3) - Business Email Compromise: The $55 Billion Scam | https://www.ic3.gov/PSA/2024/PSA240911
related:
  - The sleep lost over a system nobody else understands | /moments/the-sleep-lost-over-a-system-only-one-person-understands/
  - The Mental Load of Remembering Every Deadline | /moments/the-mental-load-of-remembering-every-deadline/
  - The Pharmacist Double-Checking Because the Systems Disagree | /moments/the-pharmacist-double-checking-because-the-systems-disagree/
summary: Training asks staff to spot every scam, then blames them when one gets through. How call-backs, dual approval and easy reporting share the load.
layout: plain
---
Phishing training helps, but on its own it asks people to be perfect, and nobody is. A business that relies mainly on staff spotting every suspicious email has made each person the last line of defence, then blames them when one message gets through. Security guidance increasingly points the other way: filter more before mail arrives, make the consequences of a click smaller, verify payment changes through a second channel, and make reporting easy and safe. People stay part of the defence, but no longer carry it alone.

This piece looks at why training alone falls short, what it costs the people involved, and what a small or mid-sized business can do. It is a hypothesis reasoned from published national cyber security guidance, law enforcement data on business email compromise and the South African data protection framework. It is not a study of any particular incident, and the example below is illustrative.

## An illustrative example

An illustrative example, not a real case: a small engineering consultancy in Pietermaritzburg runs an annual phishing awareness session and occasional test emails. One afternoon, the finance administrator receives an email that appears to come from a regular supplier, saying their bank details have changed. The email is well written, references a real project and arrives during a busy month end. The administrator updates the details and pays the next invoice.

A week later the real supplier calls about the missing payment. The administrator, who passed every test email that year, feels humiliated. The owner's first question is why the training did not work. The better question would have been why a single email could change where money goes.

## What the guidance says

The UK National Cyber Security Centre's guidance on [phishing attacks](https://www.ncsc.gov.uk/guidance/phishing) recommends a multi-layered defence. It describes user training as a layer that is often over-emphasised, notes that expecting staff to spot every phishing email is unrealistic, and warns that blaming or punishing users discourages them from reporting mistakes, which removes an early warning signal. Its four layers are: make it harder for attackers to reach users, help users identify and report suspected phishing, limit the impact of successful phishing, and respond quickly to incidents. Its case study describes a firm where filtering, reporting, patched devices and quick response together meant that of 1,800 malicious emails, only one device was infected.

The scale of the payment-fraud version of this problem is large. The FBI's Internet Crime Complaint Center, in a [September 2024 public service announcement](https://www.ic3.gov/PSA/2024/PSA240911) on business email compromise, recorded 305,033 incidents and about US$55.5 billion in exposed losses between October 2013 and December 2023. Its first recommended protection is to verify any request to change payment or account details through a secondary channel.

In South Africa, the Information Regulator's page on the [Protection of Personal Information Act](https://inforegulator.org.za/popia/) explains that section 19 requires reasonable technical and organisational security measures, with examples including access controls and multi-factor authentication. That places the responsibility on the organisation's systems, not only on individual vigilance.

## The human tax: safety and confidence

The first cost is confidence. People who have been caught by a convincing email often feel foolish and exposed, even when the attack was well crafted. If the culture responds with blame, they learn to hide mistakes. The emotional side of this is described in [the human cost of a security incident beyond the servers](/moments/the-human-cost-of-a-security-incident-beyond-the-servers/).

The second cost is a constant low-level vigilance. When every email might be a trap and the person alone is responsible, opening the inbox becomes a source of anxiety. That wears on wellbeing over time, especially for finance and admin staff who handle payment requests daily. Being held responsible for a weakness in the system is a pattern explored in [why being blamed for system errors wears people down](/moments/why-being-blamed-for-system-errors-wears-people-down/).

## The root operational cause

The underlying problem is a process design that lets a single email trigger a high-impact action. If bank details can be changed on the strength of one message, the business has made the inbox a control point for money. Add weak email authentication, shared passwords, no multi-factor sign-in and no simple way to report a suspicious message, and the whole defence rests on one tired person at month end.

## What could realistically change

- **Verify every payment change by phone.** Call the supplier on a number already on file, never one in the email, before changing bank details. Make this a rule, not a judgement call.
- **Require two people for bank detail changes.** One person captures, another approves, so no single email can move money.
- **Turn on multi-factor sign-in.** This limits what an attacker can do with a stolen password and is one of the layers the NCSC recommends.
- **Improve filtering and email authentication.** Ask your email provider or IT support to check spoofing protections and filtering so fewer malicious messages arrive at all.
- **Make reporting one click and blame-free.** Thank people who report, including those who clicked. Early reports are what make quick response possible.
- **Keep training, but make it practical.** Short, relevant sessions about the specific scams your team sees are more useful than trick tests.

Many of these steps are process changes that cost little. Others, such as filtering and multi-factor sign-in, are configuration work on systems the business already pays for. The wider picture of access and protection is on the [security, access and compliance topic page](/topics/security-access-and-compliance/), and setting up the technical layers is part of [digital infrastructure](/services/digital-infrastructure/) work.

## The human dividend: predictability

The dividend is predictability. When payment changes always go through a call-back and a second approval, the administrator no longer has to decide alone whether an email is genuine. The process carries the weight. People can open their inbox without treating every message as a test, and if something does slip through, they know reporting it will be welcomed. Fewer forgotten passwords and resets, the theme of [the relief of a password you don't have to reset](/moments/the-relief-of-a-password-you-dont-have-to-reset/), also come with better sign-in design.

## The business outcome

Layered defences reduce the chance that one email turns into a lost payment, a data breach or a long recovery. Faster reporting shortens the time attackers have. A clear call-back rule protects supplier relationships, and documented security measures help show that the business takes its data protection duties seriously.

## The trade-off

Call-back checks and dual approval add time to payments, which can frustrate suppliers and staff at busy periods. Multi-factor sign-in adds a step to every login and needs a plan for lost phones. Filtering occasionally blocks genuine mail. A blame-free culture can feel to some owners like letting mistakes slide. And no combination of layers stops every attack; the aim is to make an attack less likely to succeed and less damaging when it does.

## Practical next actions

1. **Write a payment change rule.** Require a call-back on a known number and a second approver for any change to supplier bank details.
2. **Check multi-factor sign-in.** Confirm it is on for email, banking and accounting systems, starting with finance staff.
3. **Set up a report button or address.** Make reporting a suspicious email take less than a minute.
4. **Review your last near miss.** Walk through what would have stopped it without relying on someone spotting it.
5. **Replace trick tests with a short briefing.** Share real examples relevant to your business and what the new rules are.

## Common questions

### Should we stop phishing training altogether?

No. Training remains one layer of defence. The NCSC's point is that it is often over-emphasised, so it works best alongside filtering, multi-factor sign-in, verification rules and easy reporting.

### What is the single most useful rule for payment fraud?

Verify any change to payment or bank details through a second channel, such as a phone call to a number you already hold. The FBI lists this first among its business email compromise protections.

### Why not discipline people who click on phishing emails?

Blame discourages reporting, and early reports are what let a business respond quickly. Treating clicks as system lessons rather than personal failings keeps the warning signal flowing.
