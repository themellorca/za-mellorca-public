---
hub: impact
record_id: CPS-268
slug: fragile-automations-unstable-interfaces-developer-maintenance-technical-shortcut-cost
title: Paying to Fix the Same Automation Again: The Cost of Fragile Integrations
description: Automations built on screen scraping, beta features or unversioned connections break whenever the other side changes. Each repair invoice is small, but together they often exceed what a stable integration would have cost.
lead: Automations built on screen scraping, beta features or unversioned connections break whenever the other side changes. Each repair invoice is small, but together they often exceed what a stable integration would have cost.
category: Automation and Integration
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Automation and Integration
commercial_domain: Automation and Integration
primary_pain: Automations built on screen scraping, beta features, undocumented endpoints or unversioned file formats break whenever the connected system changes
primary_cost_mechanism: Recurring developer repair fees, process downtime between failure and fix, staff double-checking output they no longer trust, and higher risk with every change to undocumented, fragile automations
sources:
  - Versioning, support, and breaking change policies for Microsoft Graph - Microsoft Graph | https://learn.microsoft.com/en-us/graph/versioning-and-support
  - Versioning - Stripe API Reference | https://docs.stripe.com/api/versioning
  - Introduction to desktop flows - Power Automate | https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction
related:
  - The Integration That Is Always Being Fixed: Paying for Poorly Designed Connections | /impact/custom-integrations-constantly-need-repair-poorly-designed-connections-cost/
  - Buying Software Before Asking How It Connects: The Cost of Integration Debt | /impact/new-software-added-without-integration-check-integration-debt-cost/
  - Paying for Automation Platforms That Duplicate Tools You Already Own | /impact/automation-platforms-duplicating-existing-system-features-subscription-support-cost/
summary: Automations built on screen scraping, beta features or unversioned connections break whenever the other side changes. Each repair invoice is small, but together they often exceed what a stable integration would have cost.
layout: plain
---
## The integration that breaks every few weeks

A specialist travel agency in Johannesburg pays a freelance developer to keep its booking automation running. The automation logs into an airline consolidator's website, reads fares and booking references from the screen, and copies them into the agency's own system. It was cheap to build because the consolidator had no proper interface at the time. Since then, every time the website changes a button, a page layout or a login step, the automation stops. The developer is called, finds what moved, adjusts the script and sends an invoice. Over two years, the fixes have cost more than the original build, and the agents have learned to check every booking by hand anyway, because they no longer trust it.

The automation was never wrong in principle. It was built on an interface that was never meant to be stable, and the business has been paying for that shortcut every month since.

## What makes an interface unstable

An automation is only as reliable as the thing it connects to. Some connections come with a promise of stability; others come with none. Fragile foundations include:

- **Screen scraping and screen automation.** Reading data from web pages or desktop screens, or clicking through them, depends on layouts that the owner can change at any time.
- **Undocumented or internal endpoints.** Calls copied from a browser's network traffic rather than a published interface can disappear without notice.
- **Preview or beta interfaces.** Features labelled as test versions are explicitly allowed to change.
- **Exported files with no agreed format.** Automations that parse a report export break when a column is added or renamed.
- **Unpinned versions.** Integrations that always use "the latest" version of an interface can pick up breaking changes automatically.

Vendors are generally clear about which interfaces they support for production use. Microsoft's [versioning and support policy for Microsoft Graph](https://learn.microsoft.com/en-us/graph/versioning-and-support), for example, states that breaking changes should be expected in the beta version, and that using beta interfaces in production applications is not supported. For the generally available version, it commits to declaring an interface deprecated at least 24 months before removing it, and lists what it counts as a breaking change, such as renaming or removing a property. That is the difference between a stable foundation and an unstable one: a written promise about what will change and how much notice you will get.

## How the cost accumulates

The figures below are illustrative.

### Repeated repair fees

If a fragile automation breaks once a month and each repair takes four hours at R850 an hour, that is R40,800 a year in maintenance, often more than the original build. Several such automations across a business can quietly create a six-figure annual support bill.

### Downtime between break and fix

While the automation is down, staff revert to manual work, or the process simply stops. If the developer is not immediately available, the gap can stretch to days.

### Lost trust and double handling

When an automation fails often, people start checking its output by hand. The business then pays for the automation, its maintenance and the manual checking at the same time. Fragile automations also tend to be understood by one person, a risk examined in [automations understood by only one employee](/impact/automation-understood-by-one-employee-continuity-maintenance-cost/).

### Higher change risk

Without documentation, every fix risks breaking something else. The cost of working on automations nobody has written down is covered in [undocumented automations](/impact/undocumented-automations-slow-troubleshooting-risky-changes-cost/).

## Why the shortcut was taken

Usually for good reasons at the time. A supplier had no proper interface, the official integration required a more expensive plan, or the business needed something working by month-end. Screen automation tools make it easy: Microsoft's [introduction to desktop flows](https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction) explains that they can automate legacy applications and web pages by interacting with interface elements, images or screen coordinates. That capability is valuable where nothing else exists. The mistake is not using it, but never revisiting the decision once a better option appears.

## Building on interfaces that hold

### Prefer supported interfaces

Where a vendor offers a documented interface with a versioning and deprecation policy, use it, even if it costs a little more. The extra licence fee is often far smaller than a year of repairs.

### Pin versions and upgrade deliberately

Good integrations specify which version of an interface they use and upgrade on a planned schedule. Stripe's [API versioning documentation](https://docs.stripe.com/api/versioning) describes this model: monthly releases without breaking changes, and a major release twice a year that can contain breaking changes, with the version set explicitly and the recommendation to test a new version before committing to an upgrade. The same discipline applies to any integration.

### Watch for change notices

Supported interfaces publish changelogs and deprecation notices. Someone should be responsible for reading them for each critical integration and scheduling work before deadlines, not after breakages.

### Isolate the fragile parts

Where screen automation is unavoidable, keep it small, document exactly which screens and fields it depends on, add checks that fail loudly when something looks different, and plan its replacement.

### Ask suppliers the right questions

When choosing a new supplier or system, ask whether it has a documented interface, how it versions changes, and how much notice it gives before removing features. These answers predict future maintenance costs.

## The commercial trigger point

Good moments to act include a month in which the same automation broke twice, a developer invoice for maintenance that exceeds the original build, a supplier announcing a new website or system, or a review of technology support costs. Replacing fragile connections with supported ones is a typical piece of work in [business automation and AI workflows](/services/business-automation-ai-workflows/), and part of the broader problem of [integration and disconnected systems](/topics/integration-and-disconnected-systems/).

## Practical next actions

1. **List automations and their connections.** For each automation, note what it connects to and whether it uses a documented interface, a beta feature, a file export or screen automation.
2. **Count the breakages.** Review the past twelve months of repair requests and invoices for each automation.
3. **Price the alternatives.** For the most fragile automations, find out what a supported interface or official connector would cost.
4. **Pin and document versions.** Record which interface version each integration uses and who reads the vendor's change notices.
5. **Add loud failure checks.** Make sure each fragile automation alerts someone when a screen or file looks different from expected.
6. **Plan replacements.** Schedule the move to supported interfaces for the costliest automations within the next budget cycle.

## Common questions

### Is screen automation always a bad idea?

No. It is a sensible bridge for older systems with no interface. It becomes costly when it is treated as permanent and nobody plans a more stable replacement.

### How can a non-technical manager tell if an integration is fragile?

Ask the developer whether it uses a documented, versioned interface, and look at how often it has needed repair. Frequent fixes after supplier changes are the clearest sign.

### Does paying for an official integration really save money?

Often it does once repair invoices, downtime and manual checking are added up. Compare a year of those costs with the licence fee before deciding.
