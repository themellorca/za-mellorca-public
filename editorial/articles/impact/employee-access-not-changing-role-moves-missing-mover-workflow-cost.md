---
hub: impact
record_id: CPS-389
slug: employee-access-not-changing-role-moves-missing-mover-workflow-cost
title: Promoted, Transferred, Unchanged: Why Role Changes Need Their Own Access Workflow
description: Businesses usually have a routine for new starters and another for leavers, but nothing for the person who moves from the warehouse to the sales desk or from one branch to another. Without a defined mover step, the new role waits for access while the old role's access lingers.
lead: Businesses usually have a routine for new starters and another for leavers, but nothing for the person who moves from the warehouse to the sales desk or from one branch to another. Without a defined mover step, the new role waits for access while the old role's access lingers.
category: Information Security
published_date: 2026-12-27
updated_date: 2026-12-27
eyebrow: Information Security
commercial_domain: Information Security
primary_pain: Role changes are handled as HR and payroll decisions with no access step, so movers wait for new access while access from their old role stays in place
primary_cost_mechanism: Lost productivity while movers wait for access, shared-login workarounds that break accountability, residual access risk and repeated one-off clean-up projects
sources:
  - Understanding lifecycle workflows - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/understanding-lifecycle-workflows
  - Automate employee mover tasks when they change jobs using the Microsoft Entra admin center - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/tutorial-mover-custom-workflow-portal
  - CIS Control 6: Access Control Management | https://www.cisecurity.org/controls/access-control-management
related:
  - The Wi-Fi password everyone knows: The cost of never changing shared access | /impact/shared-wifi-password-never-changed-weak-access-control-security-support-cost/
  - One Open Network: Why Critical Systems Need Their Own Space | /impact/critical-systems-not-separated-from-employee-traffic-flat-network-financial-security-cost/
  - Guests on the Business Network: The Hidden Cost of Poor Separation | /impact/guest-devices-sharing-network-with-business-systems-poor-network-separation-financial-security-risk/
summary: Businesses usually have a routine for new starters and another for leavers, but nothing for the person who moves from the warehouse to the sales desk or from one branch to another. Without a defined mover step, the new role waits for access while the old role's access lingers.
layout: plain
---
## Two weeks in limbo after a transfer

A Pretoria motor dealer group moves a service adviser from its Centurion branch to run the parts counter at its Menlyn branch. The move is agreed in a meeting and confirmed by a letter from HR. Nobody tells the IT provider. On her first day at Menlyn she cannot open the parts ordering system, so a colleague logs in for her and shares his password for the week. She can, however, still open job cards, customer records and the cash-up screen for Centurion, where she no longer works. Her new manager raises a support ticket on day three. The parts access arrives on day nine. The Centurion access is never removed, because nobody asked for it to be. Eight months later, a customer complaint about a refund leads to an internal review that finds her login was used at the Centurion till long after she left. It was a former colleague using a password she had written on a sticky note at her old desk.

## The missing middle of the employee lifecycle

Most access processes are built around two events. A joiner arrives and someone sets them up. A leaver departs and, eventually, someone switches them off. The employee who changes role in between, the mover, is handled informally or not at all. Identity practitioners describe the full cycle as joiner, mover and leaver, and Microsoft's documentation on [lifecycle workflows in Microsoft Entra](https://learn.microsoft.com/en-us/entra/id-governance/understanding-lifecycle-workflows) treats the mover as a separate category with its own triggers, such as a change to an employee's department or job title. In many small and mid-sized businesses there is no equivalent event at all. A role change is a conversation, a letter and a payroll update, and none of those reach the people who control access.

## What a role change actually involves

A move is rarely a single switch. It is a sequence of steps, each of which can fail:

- **Notice:** someone must tell the people who manage access that a move is happening, and when.
- **New access:** the systems, folders, shared mailboxes and approval rights the new role needs must be ready on the first day.
- **Handover access:** some old access may genuinely be needed for a week or two while work is handed over, and should end on a set date.
- **Removal:** everything else from the old role must be taken away, including approval limits, branch-specific access and shared credentials the person knew.
- **Confirmation:** the old and new managers should both confirm the result, so there is a record that the move was handled.

When no workflow exists, the first and last steps are skipped, the second happens late, and the third becomes permanent.

## How the gap turns into cost

The figures below are illustrative, for a business of about 120 employees with roughly 20 internal moves a year. They are assumptions to show the mechanism, not benchmarks.

### Lost productivity in the new role

If each mover waits an average of five working days for full access to the systems their new job needs, and works at half capacity in that time, the business loses about two and a half days of output per move. At an assumed employment cost of R1,500 a day, that is about R3,750 per move, or R75,000 a year across 20 moves. This is the same waiting cost that hits new starters, covered in [the payroll cost of slow access approvals](/impact/employees-waiting-access-approvals-permission-bottlenecks-payroll-cost/), but movers are often forgotten because they already have an account.

### Workarounds that weaken security

While they wait, movers borrow colleagues' logins or use shared passwords, which breaks the link between a person and their actions. Any transaction made during that time cannot be reliably attributed, which matters for refunds, discounts, stock adjustments and approvals.

### Residual access and its consequences

Access left behind from an old role is the security cost that builds over time. The wider effects of rights accumulating across several moves are covered in [access that follows staff between roles](/impact/access-rights-not-reviewed-employees-change-roles-permission-accumulation-cost/). The focus here is narrower: each unhandled move adds a little more, and the missing workflow is the reason it keeps happening.

### Clean-up projects

When an audit, insurer or incident finally forces a review, the business pays for a one-off clean-up across every system. If that exercise takes an external provider and internal managers six days at an assumed blended R6,000 a day, the cost is around R36,000, and it will be needed again in two years if the process is not fixed.

## Why the process gets skipped

Role changes are treated as people decisions, not system events. HR updates the employee record and issues a letter, payroll adjusts the salary, and the managers agree a start date. Access is controlled by an IT provider or an administrator who only acts on a ticket, and nobody owns raising that ticket. Managers also tend to ask only for what the person now needs, never for what they should lose, because removing access feels risky. The [CIS Control on access control management](https://www.cisecurity.org/controls/access-control-management) frames this as one lifecycle: processes and tools to create, assign, manage and revoke access credentials and privileges. In practice, the revoke part of a move has no owner.

## The commercial trigger point

The urgency tends to arrive with a restructure that moves many people at once, a new branch opening, an incident traced to a login that should not have worked, or an auditor asking for evidence of how role changes are handled. A business that cannot produce a [central record of who has access to what](/impact/no-central-record-who-has-access-to-what-access-register-audit-uncertainty-cost/) usually cannot show how movers were handled either.

## What better looks like

A business with a working mover process treats a role change as an event with a date, raised in one place, usually by HR when the change is approved. That event automatically notifies IT and both managers with a short checklist: what to add, what to keep temporarily and until when, and what to remove. Access is assigned through role-based groups wherever possible, so that moving someone from one group to another changes most of their access in one step. Microsoft's [mover workflow tutorial](https://learn.microsoft.com/en-us/entra/id-governance/tutorial-mover-custom-workflow-portal) shows the pattern in a larger tool: a change to an employee's department triggers a workflow that notifies the manager, schedules removal of existing access packages and adds the person to the groups for their new team. Smaller businesses can achieve the same principle with a simple form, a checklist and a rule that no move is complete until both managers confirm. Connecting HR records to the systems that control access is typical [systems implementation and integration](/services/systems-implementation-integration/) work, and the overall control sits within [security, access and compliance](/topics/security-access-and-compliance/).

## Practical next actions

1. **List last year's internal moves.** Include promotions, transfers between branches or teams, and acting appointments.
2. **Check three of them.** For each, compare the person's current access with what their new role needs, and note how long they waited for new access.
3. **Make a role change a recorded event.** Decide who raises it, usually HR, and make sure it reaches IT and both managers on the same day.
4. **Create a short mover checklist.** Cover access to add, handover access to keep with an end date, access to remove and shared passwords to change.
5. **Group access by role.** Start with the most common roles so that a move changes group membership rather than individual permissions.
6. **Require confirmation from both managers.** Close each move only when the old and new managers have confirmed the access is correct.

## Common questions

### Should old access be removed on the first day of the new role?

Not always. Where a handover needs it, keep specific old access for a short, agreed period with an end date, and remove the rest straight away.

### Who should own the mover process?

HR usually knows first that a move is happening, so HR should raise it. IT or the administrator carries out the changes, and the managers confirm the result.

### Do we need identity governance software for this?

Larger tools automate it, but a smaller business can start with a form, a checklist and role-based groups. The important part is that every move triggers the same steps.
