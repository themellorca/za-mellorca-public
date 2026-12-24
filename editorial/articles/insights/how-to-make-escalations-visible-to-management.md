---
hub: insights
record_id: INS-323
slug: how-to-make-escalations-visible-to-management
title: How to Make Escalations Visible to Management
description: Most escalations die in inboxes and chat threads before leadership hears of them. How to set up a simple escalation log, a weekly view and the habits that keep bad news reaching the people who can act.
lead: Most escalations die in inboxes and chat threads before leadership hears of them. How to set up a simple escalation log, a weekly view and the habits that keep bad news reaching the people who can act.
category: Reporting and Decision-Making
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Reporting and Decision-Making
sources:
  - OPS03-BP03 Escalation is encouraged - Operational Excellence Pillar | https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_org_culture_team_enc_escalation.html
  - Severity Levels - PagerDuty Docs | https://docs.pagerduty.com/ops-guides/incident-response-guide/severity-levels
  - DORA - Capabilities: Visual management | https://dora.dev/capabilities/visual-management/
related:
  - How to Design Leading Indicators Instead of Only Lagging Reports | /insights/how-to-design-leading-indicators-instead-of-only-lagging-reports/
  - How to Turn Operational Data Into Management Decisions | /insights/how-to-turn-operational-data-into-management-decisions/
  - Why Exception Reporting Is Often More Useful Than Another Dashboard | /insights/why-exception-reporting-is-often-more-useful-than-another-dashboard/
summary: Most escalations die in inboxes and chat threads before leadership hears of them. How to set up a simple escalation log, a weekly view and the habits that keep bad news reaching the people who can act.
layout: plain
---
Escalations become visible to management when they are recorded in one place the moment they are raised, classified by impact in the same way every time, and reviewed by leadership on a fixed rhythm with each one tracked to a decision. Without those three things, escalations still happen, but they happen in phone calls, WhatsApp groups and forwarded emails, and the people who could have acted hear about them only when a customer complains or a month-end figure goes wrong.

This is a common gap in growing businesses. The owner used to see every problem personally. Then the business added a second branch, a sales team and an operations manager, and problems started being solved, or not solved, out of sight. Nobody hides anything deliberately. There is simply no mechanism that carries a frontline concern to the management table.

## Why escalations go missing

Four patterns account for most lost escalations:

- **No single channel.** Staff escalate to whoever they trust, by whatever means is handy, so the information is scattered across people.
- **No shared scale.** One supervisor calls a late delivery "urgent", another calls a data breach "a bit of an issue". Management cannot compare them.
- **Good-news reporting.** Status meetings become a place to show progress, so problems are softened or left out.
- **No closure.** An issue is raised, someone says they will look into it, and it fades without a decision.

The AWS Well-Architected guidance on [encouraging escalation](https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_org_culture_team_enc_escalation.html) names the third pattern directly as an anti-pattern: status meetings where only good news is presented. It recommends that escalation happen early and often, that leadership not reprimand people for escalating, and that organisations accept some escalations will prove unfounded, because that is better than missing the chance to prevent an incident.

## Build a simple escalation log

The foundation is one log that every escalation goes into. It can be a form feeding a shared list, a ticket type in your helpdesk or a board in your project tool. What matters is that it is the only official route, and that raising an item takes under two minutes.

AWS suggests that an escalation should describe the situation and the nature of the risk, its criticality, who or what is affected, how large the impact is, how urgent it is and what remedies are suggested. Translated into fields for a small business log, that gives:

- Date raised and who raised it.
- What is happening, in two or three sentences.
- Who is affected: customers, staff, a supplier, cash flow, compliance.
- Impact level, chosen from a short fixed list.
- What the person raising it recommends.
- Current owner, next step and date of that next step.
- Status: open, decision needed, in hand, closed, with the closing decision recorded.

Asking the person to include a recommendation is important. It turns an escalation from a complaint into a decision request, and it tells management what the person closest to the problem thinks should happen.

## Agree one impact scale

Management can only prioritise escalations if they are graded the same way. Incident response teams use severity levels for this. PagerDuty's published [severity level definitions](https://docs.pagerduty.com/ops-guides/incident-response-guide/severity-levels) grade incidents from critical issues that need executive involvement down to cosmetic issues that simply become a ticket for the owner. Two pieces of its advice carry over well to business escalations: when unsure, treat the issue as the higher severity, and do not argue about the level while the problem is live; review the classification afterwards.

A business version might use four levels:

1. **Level 1:** serious harm to customers, cash, legal standing or safety is happening or likely within days. Owner or managing director informed the same day.
2. **Level 2:** a key customer, contract, system or regulatory deadline is at risk. Relevant manager acts within one working day; appears on the weekly management view.
3. **Level 3:** a recurring problem or a standard not being met, with no immediate harm. Owner assigned within the week.
4. **Level 4:** an improvement or irritation worth recording. Reviewed monthly.

Write examples next to each level from your own business. A sales administrator needs to know that a large debtor going quiet before payment day is a Level 2, not a Level 4.

## Give management a view they will actually use

The log becomes visible through a short, regular view, not a large dashboard. DORA's research on [visual management](https://dora.dev/capabilities/visual-management/) stresses that a display is useful only if it shows information people care about and will act on, is understandable at a glance and is kept current as part of daily work, because stale displays get ignored.

A weekly escalation view for management needs only a few elements:

- All open Level 1 and 2 items, with owner, age in days and the next step.
- Items waiting on a management decision, at the top.
- Items older than their target time, highlighted.
- A count of new, closed and open items by level compared with last week.
- Any repeated theme, such as three escalations about the same supplier.

Put this view at the start of the weekly management meeting, before financials or project updates. That ordering is a signal in itself: problems are the first agenda item, not the last. Our article on [why management has poor visibility into the business](/insights/why-management-has-poor-visibility-into-the-business/) covers the wider reporting problem this sits within.

## Protect the people who escalate

An escalation log only works if people use it. If raising a problem earns a reprimand, or if every escalation turns into an investigation of the person who raised it, the log will soon contain only safe, minor items. AWS recommends a policy that protects team members who escalate around a non-responsive decision maker, and regular reminders from leadership that open escalation is wanted. In a small business, the most powerful signal is how the owner reacts the first few times someone raises something uncomfortable.

## Close the loop

Every escalation should end with a recorded decision: fixed, accepted as a risk, deferred to a date, or found to be unfounded. Tell the person who raised it what was decided. Once a quarter, look across closed items for patterns. Repeated escalations about the same process or system are usually a design problem, not a series of bad luck. Our guide to [designing better escalation paths for business systems](/insights/how-to-design-better-escalation-paths-for-business-systems/) deals with the separate question of who should respond, and how quickly, when a system fails.

For more on making operational information reach decision makers, see our [data, reporting and visibility topic](/topics/data-reporting-and-visibility/). If you would prefer an outside team to run the operational monitoring and escalation for your systems, our [managed digital operations service](/services/managed-digital-operations/) includes that.

## Practical next actions

1. Choose one place for all escalations and set up a short form with the fields listed above.
2. Agree a four-level impact scale with examples from your own business and share it with all supervisors.
3. Tell staff that this is the official route, that early escalation is wanted, and that unfounded escalations are acceptable.
4. Build a one-page weekly view of open Level 1 and 2 items, decisions needed and overdue items, and make it the first agenda item.
5. Record a decision for every closed escalation and tell the person who raised it.
6. Review closed escalations quarterly for repeated themes and fix the underlying process.

## Common questions

### Won't an escalation log just fill up with complaints?

It can at first, which is useful information in itself. Requiring an impact level and a recommendation for every entry keeps the log focused on decisions, and the lowest level gives minor irritations a place to go without crowding the weekly view.

### How is this different from an incident management process?

Incident management covers how a team responds when a system or service fails. An escalation log is broader: it captures any risk to customers, cash, compliance or delivery that someone believes management should know about, including slow-burning problems that are not yet incidents.

### What if a manager blocks an escalation?

The process should allow staff to escalate past a non-responsive manager without penalty. Leadership needs to say this plainly and act on it, otherwise the log will only ever show problems that managers are comfortable revealing.
