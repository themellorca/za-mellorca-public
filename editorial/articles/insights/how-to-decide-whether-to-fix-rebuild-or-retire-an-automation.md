---
hub: insights
record_id: INS-398
slug: how-to-decide-whether-to-fix-rebuild-or-retire-an-automation
title: How to Decide Whether to Fix, Rebuild or Retire an Automation
description: A troublesome automation has three futures. Weigh what it still delivers, how much it costs to keep alive, how often it must change and whether the process it serves still exists, then choose deliberately.
lead: A troublesome automation has three futures. Weigh what it still delivers, how much it costs to keep alive, how often it must change and whether the process it serves still exists, then choose deliberately.
category: Automation Governance
published_date: 2026-12-28
updated_date: 2026-12-28
eyebrow: Automation Governance
sources:
  - Technical Debt | https://martinfowler.com/bliki/TechnicalDebt.html
  - Integrate and adapt technology | https://www.gov.uk/guidance/integrate-and-adapt-technology
related:
  - How to Prioritise Automation Incidents | /insights/how-to-prioritise-automation-incidents/
  - What Should Trigger an Operational Alert? | /insights/what-should-trigger-an-operational-alert/
  - What Audit Trails Should Exist for Automated Decisions | /insights/what-audit-trails-should-exist-for-automated-decisions/
summary: A troublesome automation has three futures. Weigh what it still delivers, how much it costs to keep alive, how often it must change and whether the process it serves still exists, then choose deliberately.
layout: plain
---
Every business that has automated for a few years ends up with at least one automation that causes more trouble than it should. It fails every few weeks. Nobody quite understands it. Each fix seems to create a new problem. The team argues about whether to patch it again, start over, or switch it off.

Those are the three real options: fix it, rebuild it, or retire it. Choosing well depends on a few honest questions about value, cost, change and fit. This article sets them out as a decision you can make in an afternoon rather than an argument that lasts a quarter.

## Question one: does the process still need this?

Start with the business, not the automation. Is the process it serves still running the same way? Businesses change their pricing, their products, their team structure and their tools. An automation built for a process that has since been redesigned may be doing work nobody needs, or doing it in a way that now creates extra manual correction.

If the process has gone or changed beyond recognition, the default answer is retire. Our article on [detecting when an automation has become obsolete](/insights/how-to-detect-when-an-automation-has-become-obsolete/) covers the warning signs.

## Question two: what does it still deliver?

If the process still exists, estimate what the automation contributes. How many runs per month, how much manual work it replaces, what errors it prevents, and how quickly it moves work along. Be honest: subtract the time spent fixing it and correcting its mistakes. An automation that saves ten hours a month but needs eight hours of attention is delivering two.

## Question three: what does it cost to keep alive?

Martin Fowler's well-known explanation of [technical debt](https://martinfowler.com/bliki/TechnicalDebt.html) is useful here. He describes the extra effort that poor internal quality adds to every change as interest, and notes that the interest is only paid when you work in that area. Code, or in this case an automation, that you rarely touch can be left alone even if it is messy. Code you change often is where the cost bites.

Apply that to your automation. How often does it need changing because the business or a connected system changes? How long does each change take compared with what it would take on a clean design? How often does it fail, and what does each failure cost? Frequent change plus messy internals is the strongest signal for a rebuild.

## Question four: is the platform still right?

Sometimes the problem is not the automation's design but where it runs. It may depend on a deprecated connector, a personal account, a spreadsheet in the middle of the chain, or a tool the business is moving away from. The UK government's guidance on [integrating and adapting technology](https://www.gov.uk/guidance/integrate-and-adapt-technology) makes the point that legacy status depends on more than age: a system may be legacy if continuing to use it creates unacceptable burdens or risks. The same test applies to individual automations.

## Putting it together

With answers to those four questions, the choice usually becomes clear.

### Fix it when

- the process still needs it and it delivers clear value;
- failures have an identifiable cause, such as one fragile step or a missing validation;
- it does not need frequent change;
- the platform and dependencies are sound.

A targeted fix plus better monitoring and documentation is the cheapest path. Our [maintenance plan for existing automations](/insights/a-maintenance-plan-for-the-automations-you-already-run/) covers what to do after the fix.

### Rebuild it when

- the process still needs it and the value is real;
- it needs frequent changes that are slow and risky because of its design;
- failures have many causes rather than one;
- it depends on platforms, accounts or connectors that need replacing anyway;
- nobody can confidently explain how it works.

Rebuilding is not a fresh start from nothing. Document what the current automation actually does, including edge cases nobody wrote down, before you design the replacement. Run old and new side by side for a period before switching, so that the replacement is proven on real work. Our guide on [changing live automations safely](/insights/how-to-version-and-change-live-automations-safely/) applies.

### Retire it when

- the process it served has gone or changed fundamentally;
- the value it delivers, after subtracting maintenance and correction, is small;
- a platform the business already uses now does the same job natively;
- it creates risk, such as moving personal information in ways nobody monitors, that outweighs its benefit.

Retiring needs care too. Switch it off in stages: disable the trigger, watch for a cycle of the slowest process it touched, then remove it. Revoke the credentials it used, update the documentation and record the decision.

## Avoid the two common traps

The first trap is endless fixing. Each fix looks cheaper than a rebuild, so the business pays for small fixes for years. Count the total time spent on the automation over the last six months before deciding that another patch is the economical choice.

The second trap is the reflexive rebuild. A new team member sees a messy automation and wants to start again. If the automation rarely changes and rarely fails, the mess may cost almost nothing. Fowler's point stands: leave stable areas alone and spend effort where change happens.

## A hypothetical example

Consider a hypothetical Polokwane construction supplier with an automation that created delivery notes from orders. It failed roughly twice a month and took two to three hours to fix each time. The business still issued delivery notes, but had recently moved to an order platform that generated them natively. Retiring the automation, after a month of checking the native notes against the old ones, removed the failures entirely and freed several hours a month. The decision took one review meeting once the questions were laid out.

Decisions like this are part of running [business automation](/services/business-automation/) as an ongoing capability. More on the theme sits under our [AI and automation](/topics/ai-and-automation/) topic.

## Practical next actions

1. List the automations that have caused repeated trouble in the last six months.
2. For each, confirm whether the process it serves still exists in the same form.
3. Estimate the value it delivers after subtracting fixing and correction time.
4. Record how often it needs to change and how long each change takes.
5. Check its platform, connectors and accounts for anything that needs replacing anyway.
6. Decide fix, rebuild or retire, record the reasons, and plan the change with a side-by-side or staged switch-off.

## Common questions

### How do we know if an automation is worth rebuilding?

Rebuild when the process still needs it, the value is real, and its design makes frequent changes slow or risky. If it rarely changes, a targeted fix is usually enough.

### Is it safe to just switch off an automation we do not understand?

Not immediately. Disable its trigger first and watch for a full cycle of the processes it touches, so that any hidden dependency shows up before it is removed.

### Who should make the decision?

The process owner, with input from whoever maintains the automation. The decision should be recorded in your systems review so the reasoning is available later.
