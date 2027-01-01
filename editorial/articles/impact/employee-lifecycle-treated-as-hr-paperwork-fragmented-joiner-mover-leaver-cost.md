---
hub: impact
record_id: CPS-400
slug: employee-lifecycle-treated-as-hr-paperwork-fragmented-joiner-mover-leaver-cost
title: Joiners, Movers, Leavers: The Cost of Treating Them as HR Paperwork
description: Hiring, internal moves and exits touch payroll, IT, finance, facilities and operations, yet many businesses run them as HR forms. Each department then handles its part alone, and the gaps between them become delays, leftover access and money lost.
lead: Hiring, internal moves and exits touch payroll, IT, finance, facilities and operations, yet many businesses run them as HR forms. Each department then handles its part alone, and the gaps between them become delays, leftover access and money lost.
category: People Operations
published_date: 2026-12-30
updated_date: 2026-12-30
eyebrow: People Operations
commercial_domain: People Operations
primary_pain: Joining, internal moves and exits are handled as HR paperwork, so payroll, IT, finance and facilities each act separately and tasks are missed
primary_cost_mechanism: Coordination labour across departments, unreturned assets and post-exit spending, excess authority after internal moves, late or wrong final pay and exit documents, and lost productivity for starters and movers
sources:
  - Understanding lifecycle workflows - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/understanding-lifecycle-workflows
  - Basic Conditions of Employment Act, 1997 (Act No. 75 of 1997) - 42. Certificate of service - Acts Online | https://www.acts.co.za/basic/bcoe97_42__certificate_of_service
  - CIS Control 5: Account Management - CIS Controls Assessment Specification for Controls v8 | https://cas8.docs.cisecurity.org/en/latest/source/Controls5/
related:
  - Forty Starters in a Month: When Hiring Outpaces Manual Onboarding | /impact/hiring-surge-manual-onboarding-breaks-scaling-people-operations-cost/
  - Wrong Employee Data, Wrong Decisions: Payroll, Tax and Reporting Costs | /impact/inconsistent-employee-data-payroll-tax-certificates-headcount-decision-cost/
  - New Starters Cannot Find Policies and Procedures: The Productivity Cost | /impact/new-employees-cannot-find-policies-procedures-information-productivity-cost/
summary: Hiring, internal moves and exits touch payroll, IT, finance, facilities and operations, yet many businesses run them as HR forms. Each department then handles its part alone, and the gaps between them become delays, leftover access and money lost.
layout: plain
---
## Three events, six departments, no single process

Consider a Gqeberha automotive components supplier with 260 employees. In one month it hires twelve people, promotes a buyer to procurement manager, moves a quality technician to a different plant and loses nine people through resignation and the end of fixed-term contracts. HR handles its paperwork for every one of these events: contracts, letters, updated job details and exit documents. But each event also needs work elsewhere. Payroll must change rates and final pay. IT must create, change or remove access. Finance must update approval limits and stop company card use. Facilities must issue or collect access cards, keys and vehicles. Operations must update rosters and training records. Each department hears about the event in its own way, often late, sometimes not at all. Six months later, the business finds that the promoted buyer still has their old purchasing approval rights plus new ones, two leavers still have fuel cards, and the moved technician cannot sign quality records at the new plant because their training authorisations did not move with them.

## Why the lifecycle is a cross-business workflow

Every employee goes through the same three kinds of change: joining, moving within the business and leaving. Identity specialists call this the joiner, mover and leaver cycle. Microsoft's explanation of [lifecycle workflows](https://learn.microsoft.com/en-us/entra/id-governance/understanding-lifecycle-workflows) describes automating tasks around this cycle, triggered by changes such as a hire date, an attribute change, a group membership change or a period of sign-in inactivity. The idea is useful even without that software: an employee event is a trigger, and many tasks in many departments should follow from it automatically.

When the lifecycle is treated as HR paperwork instead, typical gaps appear:

- **Joiners** arrive before payroll, IT or stores know they are coming.
- **Movers** gain new access and authority while keeping the old, because nobody removes what the previous role needed.
- **Leavers** are removed from payroll but keep logins, cards, keys, vehicles, approval rights or supplier portal access.
- **Statutory exit documents,** such as the certificate of service, are produced late or with wrong details.
- **No one can say** whether every task for a given event was completed.

## The obligations that cross departments

Several of these tasks are not optional. On exit, [section 42 of the Basic Conditions of Employment Act](https://www.acts.co.za/basic/bcoe97_42__certificate_of_service) entitles an employee to a certificate of service with their dates of employment, job, remuneration at termination and, if they ask, the reason for leaving. Producing it correctly depends on accurate job and pay history from HR and payroll together. On the security side, the CIS Controls guidance on [account management](https://cas8.docs.cisecurity.org/en/latest/source/Controls5/) expects an inventory of all accounts, regular checks that active accounts are still authorised and dormant accounts disabled after 45 days of inactivity. Neither requirement can be met by one department working alone.

## How fragmented lifecycle management becomes a financial cost

The figures below are illustrative assumptions for a business with about 260 employees and roughly 120 joiner, mover and leaver events a year. They are not benchmarks.

### Coordination labour

If each event triggers an average of six separate emails, calls or follow-ups across departments, each taking an assumed 15 minutes, that is 180 hours a year of coordination before any task is actually done. Add the time spent later discovering and correcting missed tasks.

### Assets and spending that do not come back

Unreturned laptops, phones, tools, keys and access cards, and company or fuel cards used after exit, are a direct loss. If four leavers a year keep an assumed R15,000 of equipment between them, or a fuel card is used for two months after exit, the losses quickly exceed R50,000.

### Excess authority after internal moves

Movers who keep old approval rights or system permissions create the conditions for errors and fraud, because one person can now request and approve, or see information their new role does not need. The cost appears in audit findings, investigations and occasionally losses.

### Late or wrong final pay and documents

When payroll learns of an exit late, final pay, leave payouts and tax certificates are rushed or wrong. Each correction costs time, and disputes over final pay or incorrect certificates of service can end up at the CCMA.

### Lost productivity at both ends

New starters and movers wait for access and equipment while still being paid. Leaving employees' work, files and automations are not handed over and break after they go.

## Why it is tolerated

Each department sees only its own slice and does that slice reasonably well. HR assumes that notifying others is enough. IT assumes HR will tell it. Nobody owns the event from start to finish, so nobody sees the gaps. Some of those gaps have been examined separately: [permissions piling up when people change roles](/impact/access-rights-not-reviewed-employees-change-roles-permission-accumulation-cost/), [former employees still active in systems](/impact/former-employees-still-active-systems-incomplete-offboarding-cost/) and [automations tied to employee logins](/impact/automations-running-on-employee-accounts-not-service-identities-staff-change-failure-cost/). This article argues that they share one root cause: treating lifecycle events as paperwork rather than workflows.

## The commercial trigger point

Businesses usually confront this after an audit finding on access or approval rights, a loss traced to a former employee, a payroll dispute after an exit, a period of high staff turnover, or when a growing business notices that HR spends more time chasing other departments than doing HR work.

## What better looks like

Each joiner, mover and leaver event starts from one record in the HR system and automatically creates tasks for every department involved, based on the person's role, site and level. Mover events remove old access and authority as well as granting new. Leaver events cover logins, cards, keys, vehicles, approvals, supplier portals, automations and final pay, with a target completion date. A single view shows every open event and which tasks are outstanding, and the business reviews overdue tasks weekly. Building this across HR, payroll, IT and finance systems is a natural fit for [business automation and AI workflows](/services/business-automation-ai-workflows/), and it is a clear example of the problems covered under [integration and disconnected systems](/topics/integration-and-disconnected-systems/).

## Practical next actions

1. **Trace five recent events.** Pick a joiner, two movers and two leavers and list every task that should have happened in every department, with dates.
2. **Build one task list per event type.** Write down the full set of joiner, mover and leaver tasks with an owner and a deadline for each.
3. **Make the HR record the trigger.** Ensure no event starts without an HR record, and that the record notifies every department automatically.
4. **Treat movers as remove-then-add.** Require old access and approval rights to be reviewed and removed whenever someone changes role.
5. **Track completion in one place.** Show every open lifecycle event and its outstanding tasks on a shared board.
6. **Review overdue tasks weekly.** Have HR, payroll, IT and finance check the board together until the backlog is cleared.

## Common questions

### Who should own the employee lifecycle?

HR usually owns the triggering record, but each department owns its tasks. A named process owner, often in HR or operations, should be accountable for checking that every event is completed.

### Is this only relevant for large businesses?

No. A business with 50 people and a dozen events a year still has the same departments involved. A simple checklist per event type, shared across departments, closes most of the gaps.

### Why are internal moves so often missed?

Because nobody is joining or leaving, they feel like a small change. In practice a move changes pay, access, authority and training needs, so it deserves the same workflow as a hire or an exit.
