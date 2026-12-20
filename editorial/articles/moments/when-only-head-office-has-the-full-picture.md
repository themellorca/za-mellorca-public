---
hub: moments
record_id: STORY-ANGLE-000197
slug: when-only-head-office-has-the-full-picture
title: When Only Head Office Has the Full Picture
description: Branch managers held responsible for numbers they cannot see. How scoped, current reporting gives each site its own view without exposing everything.
lead: Branch managers held responsible for numbers they cannot see. How scoped, current reporting gives each site its own view without exposing everything.
category: Inclusion and Access
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Inclusion and Access
thematic_domain: inclusion_and_access
human_situation: A branch manager at a building supplies group sees sales and stock only in a weekly emailed summary from head office and turns away an order she could have filled from another branch.
human_dividend: Predictability: when each manager has a current, scoped view of their own figures, they can plan stock and staffing with confidence instead of waiting on head office.
trade_off: Misconfigured access can expose personal information; tools and licences cost money; real-time visibility can feel exposing; visibility without authority adds pressure; access must be reviewed as roles change.
epistemic_state: HYPOTHESISED: reasoned from POPIA's framework and vendor documentation on row-level reporting access, not from measured decision delays in South African multi-site businesses; the worked example is illustrative.
sources:
  - Row-level security (RLS) with Power BI - Microsoft Fabric | https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security
  - Protection of Personal Information Act 4 of 2013 - South African Government | https://www.gov.za/documents/protection-personal-information-act
related:
  - Why Access to Your Own Data Is a Form of Fairness | /moments/why-access-to-your-own-data-is-a-form-of-fairness/
  - When Information Lives Only in One Person's Language | /moments/when-key-information-exists-only-in-one-persons-language/
  - The Learner Who Can't Reach Training Outside the Office | /moments/the-learner-who-cant-reach-training-outside-the-office/
summary: Branch managers held responsible for numbers they cannot see. How scoped, current reporting gives each site its own view without exposing everything.
layout: plain
---
When only head office can see the full numbers, branch and site managers are asked to run their part of the business half blind. They make decisions on old printouts, ask for figures by email and wait, or simply guess. The answer is not to give everyone every number. It is to give each person a reliable, current view of the part they are responsible for, with sensible limits on what they can see.

This piece looks at what happens when information is concentrated in one office, what it costs the people outside it, and how scoped reporting can widen access without exposing everything. It is a hypothesis reasoned from vendor documentation on row-level access to reports and South Africa's personal information law. It is not a study of any particular company, and the example below is illustrative.

## An illustrative example

An illustrative example, not a real case: a building supplies group has a head office in Pietermaritzburg and four branches in smaller towns. Sales, stock and margins live in an accounting system that only the finance team at head office can open. Each Monday, the finance team emails a spreadsheet summary to branch managers. By Wednesday it is out of date.

A branch manager notices a run on cement after a local housing project starts, but cannot see stock levels across the group or whether the margin on bulk orders still holds. She phones head office, waits for a callback, and in the meantime turns away a contractor's order she could have filled from another branch. At month end, head office asks why her branch missed target.

## Why the picture stays at head office

Information usually concentrates for understandable reasons. The main system was bought for finance and licensed for a few users. Reports were built for owners and auditors. Nobody wanted branch staff to see payroll or other branches' customer lists, so the simplest answer was to show branches nothing directly. Over time, the summary email became the official channel, and the people closest to customers became the people with the least current information.

There is a genuine privacy dimension. The government page on the [Protection of Personal Information Act 4 of 2013](https://www.gov.za/documents/protection-personal-information-act) describes an Act that sets minimum conditions for processing personal information and establishes an Information Regulator. Customer details, staff pay and personal records should not be shared freely. But privacy is a reason to scope access carefully, not a reason to withhold operational numbers that contain no personal information at all.

## The human tax: access and confidence

The first cost is access. Managers outside head office are responsible for results they cannot see. Every decision involves a request and a wait, and the people answering those requests at head office spend their days as human report generators.

The second cost is confidence. Acting on stale figures feels risky, so branch managers hedge, delay or defer to head office even on local matters they understand better. Being held accountable for numbers you only see after the fact wears people down, a pattern explored in [when nobody can say which number is true](/moments/when-nobody-can-say-which-number-is-true/). The opposite experience is described in [the manager who finally owns their budget view](/moments/the-manager-who-finally-owns-their-budget-view/).

## The root operational cause

The underlying cause is an all-or-nothing approach to access. Either you can open the finance system and see everything, or you rely on what others send you. Reporting tools have offered a middle path for some time. Microsoft's documentation on [row-level security in Power BI](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security) describes filters that restrict which rows of data each user can see, for example limiting users in a role to one region, and dynamic rules that filter data based on who is signed in. Similar features exist in other reporting tools. The technology for scoped visibility is ordinary; what is often missing is the decision to use it.

## What could realistically change

- **Define who needs what.** List each role outside head office and the five or six figures they need to make daily decisions.
- **Separate operational from personal data.** Stock, sales by product and margin by branch rarely contain personal information. Payroll and customer details do, and can stay restricted.
- **Build one report with scoped views.** Rather than separate spreadsheets for each branch, publish one report that filters to each manager's area when they sign in.
- **Refresh automatically.** Connect the report to the source system so figures update daily or more often, rather than relying on a Monday email.
- **Test what each role sees.** Check every view before release so nobody sees more, or less, than intended.
- **Agree what happens next.** Decide which decisions branch managers can now make on their own, so visibility comes with authority.

Shared, trustworthy reporting is the focus of the [data, reporting and visibility topic page](/topics/data-reporting-and-visibility/). Deciding how systems, reports and access fit together across sites is the kind of planning covered by a [digital systems architecture roadmap](/services/digital-systems-architecture-roadmap/).

## The human dividend: predictability

The dividend is predictability. When branch managers can see current figures for their own area, they can plan stock, staffing and promotions with confidence rather than waiting for a reply. Head office staff stop answering the same questions by email. Conversations at month end shift from explaining surprises to discussing decisions, which is the change described in [what changes when people can see their own numbers](/moments/what-changes-when-people-can-see-their-own-numbers/).

## The business outcome

Decisions are made closer to customers and sooner. Fewer sales are lost to stock that sits in the wrong branch. Finance staff recover time spent producing ad hoc reports. Because every branch works from the same current figures, disputes about whose number is right become rarer, and head office can focus on group-wide questions rather than local ones.

## The trade-off

Wider visibility needs care. Badly configured access can expose information people should not see, including personal information. Reporting tools and extra user licences cost money. Some managers may feel exposed when their results are visible in near real time, and some head office staff may feel a loss of control. More data does not automatically mean better decisions; without clear authority to act, visibility can simply add pressure. Access should be reviewed as people change roles.

## Practical next actions

1. **Interview two branch managers.** Ask which decisions they delay because they lack figures, and which numbers would change that.
2. **Map the requests.** Track for two weeks how many report requests head office receives and how long each takes.
3. **Classify the data.** Mark which fields contain personal information and which are purely operational.
4. **Pilot a scoped report.** Give one branch a filtered, automatically refreshed view of its own figures for a month.
5. **Review access quarterly.** Check who can see what and remove access for people who have changed roles.

## Common questions

### Will branch managers see other branches' figures?

Only if you choose to show them. Scoped reporting can limit each manager to their own branch, or show group totals without detail, depending on what helps them decide.

### Does sharing reports put us at risk under POPIA?

Operational figures like stock and sales by product usually contain no personal information. Where personal information is involved, limit access to those who need it and keep payroll and customer details restricted.

### Do we need an expensive reporting system to do this?

Not always. Many businesses already have reporting tools in their software subscriptions, and the first step is deciding what each role needs, which costs nothing.
