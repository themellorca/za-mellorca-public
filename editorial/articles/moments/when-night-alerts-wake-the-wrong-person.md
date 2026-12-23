---
hub: moments
record_id: STORY-ANGLE-000246
slug: when-night-alerts-wake-the-wrong-person
title: When Night Alerts Wake the Wrong Person
description: Overnight alarms often still go to whoever installed the system years ago. How an alert map, matched routing and a backup let the right person respond.
lead: Overnight alarms often still go to whoever installed the system years ago. How an alert map, matched routing and a backup let the right person respond.
category: Health, Safety and Wellbeing
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Health, Safety and Wellbeing
thematic_domain: health_safety_and_wellbeing
human_situation: The operations manager of a three-branch pharmacy group is woken by fridge, alarm and website alerts that were routed to their phone at installation, though contractors now run those systems, and drives to a branch at night after failing to reach the contractor.
human_dividend: Presence: when alerts go only to people who can act and have agreed to respond, others sleep through the night and are present the next day, while the responder has context and a backup.
trade_off: Managers may feel they lose oversight; a fair rota needs people and pay; downgrading alerts risks missing a rare emergency; contractors may charge more for night response.
epistemic_state: HYPOTHESISED: reasoned from PagerDuty escalation documentation, Google SRE on-call practice and HSE fatigue guidance, not from measured alert routing or sleep data in South African businesses; the worked example is illustrative.
sources:
  - Escalation Policy Basics - PagerDuty Docs | https://docs.pagerduty.com/incident-management/schedules/escalation-policies
  - Google SRE - On Call Engineer Best Practices for IT Services | https://sre.google/sre-book/being-on-call/
  - Fatigue - HSE | https://www.hse.gov.uk/humanfactors/topics/fatigue.htm
related:
  - When a Single Point of Failure Is a Person's Health | /moments/when-a-single-point-of-failure-is-a-persons-health/
  - The Relief of Handing a Problem to a System You Trust | /moments/the-relief-of-handing-a-problem-to-a-system-you-trust/
  - Why Clear Escalation Paths Protect People | /moments/why-clear-escalation-paths-protect-people/
summary: Overnight alarms often still go to whoever installed the system years ago. How an alert map, matched routing and a backup let the right person respond.
layout: plain
---
An alarm at two in the morning is hard enough for the person whose job it is to respond. It is worse when it reaches someone who cannot act on it. In many small businesses, overnight alerts from servers, security systems, cold rooms or online shops go to whoever set them up years ago, often the owner or an early technical hire. That person wakes, reads the message, cannot fix it, and then has to wake someone else. Two people lose sleep instead of one, and the problem waits longer than it should.

This piece looks at why night alerts so often reach the wrong person, what that costs, and how a small or mid-sized business could route them better. It is a hypothesis reasoned from vendor documentation on alert escalation, published on-call practice and the UK Health and Safety Executive's guidance on fatigue. It is not a study of any particular business, and the example below is illustrative.

## An illustrative example

An illustrative example, not a real case: a pharmacy group with three branches in Gauteng uses temperature monitors on its medicine fridges, an alarm system on each store and an online ordering site. When each was installed, the alerts were set to the operations manager's phone, because that person was arranging the installation.

Since then, a facilities contractor has taken over the fridges and the website is run by an outside developer. The alerts still go to the operations manager. One night a fridge temperature alert arrives at half past one. The operations manager wakes, cannot tell whether it is a faulty sensor or a real failure, phones the contractor, who does not answer, and then drives to the branch. The next morning the operations manager is exhausted, and on several nights a month the same thing happens with alerts nobody else ever sees.

## Why alerts reach the wrong person

Alert routing is usually configured once and forgotten. Tools designed for on-call work make routing explicit. PagerDuty's documentation on [escalation policies](https://docs.pagerduty.com/incident-management/schedules/escalation-policies) describes an ordered set of rules that notifies one target at a time until someone acknowledges the incident, with a timeout before it moves to the next level. When a schedule is the target, the alert goes to whoever is on call at that moment rather than to a fixed name.

Without that structure, alerts follow whoever was convenient at installation. As roles change, contractors are appointed and people leave, the routing quietly drifts out of date. Nobody owns the question of who should be woken for what.

The engineering practice behind on-call work also treats alert volume as something to manage. Google's site reliability engineering chapter on [being on-call](https://sre.google/sre-book/being-on-call/) describes primary and secondary on-call roles, clear escalation paths and a goal that paging should be rare, with a median of zero pages a day. It warns that frequent low-priority alerts cause alert fatigue, so serious alerts receive less attention.

## The human tax: wellbeing and energy

The first cost is to safety and wellbeing. The UK Health and Safety Executive's page on [fatigue](https://www.hse.gov.uk/humanfactors/topics/fatigue.htm) describes it as a decline in mental and physical performance that can result from sleep loss, and lists slower reactions, poor attention, memory lapses and underestimating risk among its effects. A person woken repeatedly at night and then driving to a site, or making decisions the next day, carries that risk. The HSE recommends treating fatigue as a hazard and keeping records of hours, including on-call work.

The second cost is energy and presence. Broken sleep spills into the following day and into home life. Partners and children are woken too. The live Moments on [alerts becoming background anxiety](/moments/when-constant-alerts-become-background-anxiety/) and [the notification you check before you sleep](/moments/the-notification-you-check-before-you-sleep/) describe the low-level vigilance this creates. Here the issue is narrower and more fixable: the alert is going to someone who should not be receiving it at all.

## The root operational cause

The cause is that nobody maintains an alert map. There is no list of what can alert, who it goes to, what the alert means and what the receiver should do. Alerts carry too little information to judge urgency. There is no distinction between alerts that need a response tonight and those that can wait until morning. When contractors take over a system, the alerts are not moved with the responsibility. The result resembles [being on call without ever agreeing to it](/moments/when-being-on-call-means-never-quite-resting/).

## What could realistically change

- **List every source of alerts.** Servers, websites, alarms, fridges, backups and payment systems, with who currently receives each.
- **Match alerts to responsibility.** Route each alert to the person or contractor who can act on it, and move routing whenever responsibility moves.
- **Separate urgent from informational.** Only alerts that need action tonight should wake anyone; the rest can go to a morning summary.
- **Use a rota with escalation.** Where night response is needed, use an on-call schedule with a backup if the first person does not acknowledge.
- **Add context to the alert.** Include what failed, where and the first step to take, so the receiver can judge quickly.
- **Agree what can wait.** Some failures can be handled by an automatic fallback, a contractor's own service desk or simply first thing in the morning.

Not all of this needs software. A one-page alert map and a conversation with each contractor may solve most of the problem. Where tooling helps, routing and escalation fall under [managed digital operations](/services/managed-digital-operations/). Rest, workload and boundaries are gathered on the [people, time and wellbeing topic page](/topics/people-time-and-wellbeing/).

## The human dividend: presence

The dividend is presence. When alerts go only to people who have agreed to receive them and can act, everyone else can sleep through the night and be fully present the next day, at work and at home. The person who does respond knows they are on duty, has the information to act and knows there is a backup.

## The business outcome

Correct routing gets problems to the person who can fix them sooner, which reduces damage, such as spoiled stock or extended downtime. Fewer false or misrouted alerts mean real ones are taken seriously. Contractors' responsibilities become clearer, and the business can see how often night responses happen and whether they justify changes.

## The trade-off

Moving alerts away from a manager can feel like losing oversight, and some managers will want to be told about everything. An on-call rota needs enough people to be fair and may need extra pay or time off. Downgrading alerts to a morning summary risks missing a rare real emergency if the rules are wrong. Contractors may charge more for night response. The aim is to wake the right person for the right reason, not to stop all night alerts.

## Practical next actions

1. **Check whose phone receives alerts tonight.** List each alert source and its current recipient.
2. **Mark each as urgent or not.** Decide which truly need a night response.
3. **Reroute to the responsible party.** Move alerts to contractors or the on-duty person who can act.
4. **Add a backup.** For urgent alerts, set a second recipient if the first does not acknowledge in a set time.
5. **Review after a month.** Count night alerts, who received them and how many needed action.

## Common questions

### Should the owner still receive critical alerts?

Only if the owner is the right person to act or has chosen to be informed. Often a morning summary or a notification after the responder acknowledges is enough to keep oversight without broken sleep.

### What if we are too small for an on-call rota?

Start by removing alerts that do not need a night response and routing the rest to contractors who already provide that service. Where one person must respond, agree it explicitly and recognise it.

### How do we stop false alarms waking people?

Review each alert that fired without needing action and adjust its threshold, delay or routing. Fewer false alarms also mean real ones get proper attention.
