---
hub: insights
record_id: INS-221
slug: how-to-prioritise-automation-incidents
title: How to Prioritise Automation Incidents
description: When several automations fail at once, the loudest alert is rarely the most important. How to set severity levels based on business impact, decide what gets fixed first, and avoid arguing about priority while customers wait.
lead: When several automations fail at once, the loudest alert is rarely the most important. How to set severity levels based on business impact, decide what gets fixed first, and avoid arguing about priority while customers wait.
category: Automation Governance
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Automation Governance
sources:
  - Severity Levels - PagerDuty Docs | https://docs.pagerduty.com/ops-guides/incident-response-guide/severity-levels
  - Google SRE - Incident Management: Key to Restore Operations | https://sre.google/sre-book/managing-incidents/
  - Google SRE - Blameless Postmortem for System Resilience | https://sre.google/sre-book/postmortem-culture/
related:
  - What Should Trigger an Operational Alert? | /insights/what-should-trigger-an-operational-alert/
  - What Audit Trails Should Exist for Automated Decisions | /insights/what-audit-trails-should-exist-for-automated-decisions/
  - What should be automated inside a CRM? | /insights/crm-tasks-worth-automating-first/
summary: When several automations fail at once, the loudest alert is rarely the most important. How to set severity levels based on business impact, decide what gets fixed first, and avoid arguing about priority while customers wait.
layout: plain
---
On a bad Monday morning, three alerts arrive within ten minutes. The automation that posts bank receipts to the accounting system failed overnight. The CRM sync has stopped creating follow-up tasks. The weekly sales summary did not go out. One person is responsible for all three. Which comes first?

Without an agreed method, the answer depends on who complains first or loudest. The sales director chasing the summary may get attention before the bank receipts, even though unposted receipts mean customers are being chased for invoices they have already paid. A simple severity scheme prevents that.

## Rank by business impact, not by technical symptom

A failed step in an automation is a technical symptom. What matters is the effect on customers, money, compliance and the team's ability to work. Two failures that look identical in the automation platform can have very different impacts: a failed sync for one record is minor, the same failure for every record is serious.

For each automation in your register, record what happens to the business if it stops for a day: who is affected, what money is at risk, whether any legal or contractual deadline is involved, and whether customers will notice. That impact assessment, done calmly in advance, is what makes prioritisation fast during an incident.

## Define a small number of severity levels

Incident management practice in technology firms offers a useful template. PagerDuty's published [incident severity levels](https://docs.pagerduty.com/ops-guides/incident-response-guide/severity-levels) run from SEV-1, a critical issue warranting executive involvement, through to SEV-5, a cosmetic problem that can go into the normal work queue. Two of its rules are particularly valuable: if you are unsure which level an incident belongs to, treat it as the higher one, and do not discuss or litigate severity during the incident itself.

A smaller business might use four levels:

- **Critical.** Customers are affected now, money is moving incorrectly, or a compliance deadline is at risk. Drop everything, involve a senior person, communicate.
- **High.** A core process is stopped or degraded but workarounds exist for a short time. Fix today, ahead of normal work.
- **Medium.** A supporting process is affected with no customer impact yet. Fix within a few working days.
- **Low.** Inconvenience only. Add to the improvement backlog.

Attach examples from your own automations to each level so that people can match new incidents quickly.

## Know when to escalate into an incident

Not every failure needs the full response. Google's Site Reliability Engineering book, in its chapter on [managing incidents](https://sre.google/sre-book/managing-incidents/), suggests declaring an incident if a second team needs to be involved, if the problem is visible to customers, or if it is still unsolved after an hour of concentrated work. It argues that declaring early is better than finding the structure needed hours into a growing problem. The chapter also recommends clear roles, with one person coordinating, and a live document recording what is known and what has been done.

For a smaller business, the translation is straightforward: for critical and high incidents, name one coordinator, keep a short running log in a shared document or chat thread, and tell affected teams what is happening and when they will next hear.

## Work the queue in a consistent order

When several incidents are open at once, work in this order:

1. Stop the harm. If an automation is doing damage, such as sending wrong messages or creating duplicate payments, pause it before investigating.
2. Restore critical processes, using manual workarounds if a fix will take time.
3. Communicate with affected customers and staff.
4. Fix high-severity incidents in order of impact.
5. Schedule medium and low items into normal work.

Note that pausing a harmful automation can come before fixing a stopped one. An automation doing the wrong thing usually costs more than one doing nothing.

## An illustration

Back to the Monday morning. With a severity scheme in place, the bank-receipt failure is critical because it causes incorrect customer statements and collection calls, so the automation owner tells the credit control team to pause reminder calls and starts the fix. The CRM task sync is high: sales staff can see new leads in the CRM but will miss follow-ups, so the owner sends them a filtered list as a workaround. The sales summary is low: the director receives a note that it will run after lunch. Nobody argued about priority, because it had been agreed before the incidents happened.

## Learn from the serious ones

After every critical incident, and after any high incident that recurs, hold a short review. Google's chapter on [postmortem culture](https://sre.google/sre-book/postmortem-culture/) suggests setting the triggers for a review in advance, such as customer-visible impact, data loss or manual intervention, and keeping reviews blameless so that people describe what really happened. It focuses follow-up on actions that reduce the likelihood or impact of recurrence. Track those actions to completion; an unreviewed incident is likely to happen again.

Our articles on [separating urgent systems problems from merely annoying ones](/insights/how-to-separate-urgent-systems-problems-from-merely-annoying-ones/) and [what should happen when an automation fails](/insights/what-should-happen-when-an-automation-fails/) cover related ground. For more on continuity and dependence on key people and systems, see our [resilience and key-person risk topic](/topics/resilience-and-key-person-risk/). If you want incident response handled for you, our [managed digital operations service](/services/managed-digital-operations/) provides it.

## Practical next actions

1. Record the business impact of a one-day stoppage for every automation in your register.
2. Define three or four severity levels with examples from your own automations.
3. Agree that uncertain incidents are treated as the higher severity and that severity is not debated mid-incident.
4. For critical and high incidents, name a coordinator, keep a running log and communicate with affected teams.
5. Hold a blameless review after every critical incident and track the follow-up actions to completion.

## Common questions

### Who decides the severity of an incident?

The first person to assess it, using the agreed levels and examples. If they are unsure, they choose the higher level. The coordinator can adjust it later once the impact is clearer.

### What if two critical incidents happen at once?

Stop any harm first, then deal with the one affecting customers or money most directly. If possible, bring in a second person so that each incident has its own coordinator.

### Do low-severity failures ever matter?

Yes, when they recur. A low-severity failure that happens every week wastes time and hides bigger problems, so repeated low incidents should be reviewed as a group.
