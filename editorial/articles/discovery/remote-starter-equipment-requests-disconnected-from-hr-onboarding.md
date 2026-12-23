---
hub: discovery
record_id: DISC-233
slug: remote-starter-equipment-requests-disconnected-from-hr-onboarding
title: Why remote starters' equipment requests sit outside the onboarding process
description: HR ticks off onboarding while the laptop for a home-based starter is still being requested by email. How to make the hire trigger a role-based equipment request with a due date.
lead: HR ticks off onboarding while the laptop for a home-based starter is still being requested by email. How to make the hire trigger a role-based equipment request with a due date.
category: HR & Workforce Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: HR & Workforce Operations
problem_domain: HR & Workforce Operations
problem_owner: HR operations manager, with the IT lead or IT provider
budget_owner: COO or HR director
sources:
  - What are lifecycle workflows? - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/what-are-lifecycle-workflows
  - Overview of Windows Autopilot | https://learn.microsoft.com/en-us/autopilot/overview
related:
  - When a manager change in HR never reaches approvals, reviews and org charts | /discovery/when-a-manager-change-in-hr-never-reaches-approvals-reviews-and-org-charts/
  - Employee onboarding leaves HR chasing every other department | /discovery/employee-onboarding-leaves-hr-chasing-multiple-departments/
  - Training assignments that don't change when employees change roles | /discovery/training-assignments-not-updated-when-employees-change-roles/
summary: HR ticks off onboarding while the laptop for a home-based starter is still being requested by email. How to make the hire trigger a role-based equipment request with a due date.
layout: plain
---
A financial advisory firm in Johannesburg hires a paraplanner who will work from home in Gqeberha. The offer is accepted three weeks before the start date and the new HR system creates the employee record the same day. The laptop, headset and second screen, however, are requested by the team leader in a separate email to the IT service provider the Friday before the start date. The courier delivers the laptop on day three. It arrives without the firm's software, the headset follows a week later, and the paraplanner spends the first days reading policies on a personal phone. The HR system shows onboarding as "complete" because every HR task was ticked.

The HR side of onboarding had been designed. The equipment side was still a favour asked of IT by email.

## The problem in plain language

In many businesses, the request for a remote worker's equipment is not part of the onboarding process at all. It is raised separately, by whoever remembers, through email, chat or a call to the IT provider. It does not start when the hire is confirmed, it does not know the start date or delivery address, and nobody tracks it against the employee's first day. For office-based staff the gap is softened because someone can lend a spare laptop. For remote and hybrid staff, the equipment has to be ordered, prepared and couriered, so a late request means a lost first week.

## What HR and operations leads are actually trying to solve

People looking for help usually say "new remote staff don't have laptops on day one" or "we need equipment requests in our onboarding workflow". The underlying goal is that confirming a hire automatically starts the equipment request, with the role's standard kit, the start date and a delivery address, and that HR, the manager and IT can all see whether the kit will arrive in time.

## How the systems are designed to connect

Identity and device platforms already assume the hire date drives the work. Microsoft's documentation on [lifecycle workflows in Entra ID Governance](https://learn.microsoft.com/en-us/entra/id-governance/what-are-lifecycle-workflows) describes workflows that run automatically for joiners, triggered by the employee hire date attribute that flows from the HR system. Its own example is sending a manager an email seven days before the hire date. The same mechanism can run tasks or call an external process ahead of a start date, so a joiner event can start other work, not only account creation.

On the device side, Microsoft's [overview of Windows Autopilot](https://learn.microsoft.com/en-us/autopilot/overview) explains that a new device can be transformed into a business-ready state, with settings, policies and apps applied, after the user connects to a network and signs in, rather than IT re-imaging it by hand. For remote staff that means a laptop can be shipped from a supplier straight to the employee's home and set itself up. Neither capability helps, however, if the order for the laptop is placed after the start date, because the device request was never connected to the hire.

## Why a new HR system makes it urgent

Implementing a new HR information system is when businesses discover this gap. HR redesigns its onboarding checklist in the new system, often with automated tasks and a self-service portal for the starter, but the system is configured for HR's own steps. Equipment, which belongs to IT or an outside provider, is left as a manual note. The new system then reports onboarding as complete while the new employee has nothing to work on. The rollout is also the cheapest moment to connect the two, because the onboarding process is already being redesigned.

## The economic consequence

The direct cost is paid time with little productive work: a new employee without a working laptop is still on payroll. Our impact analysis of [new employees without equipment](/impact/new-employees-without-equipment-onboarding-cost/) sets out how that cost builds. There are further costs in rush courier charges, laptops bought at retail prices because there was no time to order through the normal supplier, managers and IT staff interrupted to improvise, and a poor first impression for someone the business worked hard to hire. Equipment sent without a record also becomes equipment that is hard to recover when the person leaves.

## The root cause

The root cause is that the hire event and the equipment request live in different systems with no connection, and nobody owns the hand-off. HR owns the employee record. IT or an outside provider owns devices. The manager knows what the role needs. Without a defined trigger, each waits for the other. A second cause is the lack of a standard kit per role: if every request starts with "what does this person need?", it cannot be automated or ordered early. A third cause is that delivery addresses and remote-work arrangements are captured in the offer process but never passed on.

## A practical intervention

Define standard kits by role. Agree, with IT and managers, the default equipment for each role and work pattern, such as laptop model, headset, screen and mobile data, and what needs approval beyond that.

Trigger the request from the hire. When the hire is confirmed in the HR system, create the equipment request automatically with the kit, start date, work pattern and delivery address. Where an HR system and identity platform are connected, use the hire date as the trigger; otherwise a simple form or integration from the HR system to the IT provider's ticketing will do.

Set a lead time and a due date. Work back from the start date: order by day minus fifteen, ship by day minus five, for example. Make the request overdue, visibly, if it slips.

Ship ready to use. Where possible, have devices delivered from the supplier pre-registered for automatic setup so they reach the employee's home ready to sign in.

Show one status. Let HR, the manager and IT see the equipment status on the onboarding record, and only mark onboarding complete when the employee confirms the kit works. Record the asset against the employee so it can be recovered later.

## Diagnostic questions

- How many of your last ten remote starters had working equipment on their first morning?
- What event starts the equipment request today, and who raises it?
- Is there a standard kit list per role and work pattern?
- Does the IT provider receive the start date and delivery address automatically?
- Can HR see equipment status without asking IT?

## What good looks like

Confirming a hire starts the equipment request, with the right kit and a due date. Devices ship early enough, arrive ready to set up, and are recorded against the employee. Onboarding is only complete when the new starter can work. HR, managers and IT look at the same status, and nobody chases by email.

## Where Mellorca fits

Mellorca helps businesses connect their HR system to IT requests and device setup, define role-based kits and build a shared onboarding status, through [systems implementation and integration](/services/systems-implementation-integration/). Related reading sits under our [integration and disconnected systems](/topics/integration-and-disconnected-systems/) topic and in our article on [why new employees wait for system access](/discovery/why-new-employees-wait-for-system-access/).

## Practical next actions

1. Check the last ten remote or hybrid starters and record when their equipment arrived compared with their start date.
2. Agree a standard equipment kit for each role and work pattern with IT and managers.
3. Make hire confirmation in the HR system create the equipment request automatically, with start date and delivery address.
4. Set order and shipping deadlines that work back from the start date, and flag requests that slip.
5. Add equipment status to the onboarding record so HR, managers and IT see the same view.
6. Record each device against the employee so it can be recovered when they leave.

## Common questions

### Who should own the equipment request, HR or IT?

HR should own the trigger because it holds the hire and start date. IT or the provider owns fulfilment. The manager confirms any exceptions to the standard kit.

### Do we need expensive tools to automate this?

Not necessarily. Many HR systems can send a form or create a task when a hire is confirmed, which is enough to start the request on time. Automatic device setup is helpful but secondary.

### How early should equipment be ordered for a remote starter?

That depends on your supplier's lead times and courier routes. Work backwards from the start date and set the order date as soon as the hire is confirmed.

*Method note: the advisory firm scenario is illustrative, not a client case. Microsoft documentation is used to show how hire-date triggers and automatic device setup work; other platforms offer similar features.*
