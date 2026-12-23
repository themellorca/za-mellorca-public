---
hub: impact
record_id: CPS-266
slug: employees-moving-data-manually-before-automation-incomplete-automation-design-cost
title: Automation That Starts Too Late: The Cost of Manual Data Feeding
description: Orders retyped from PDFs, exports cleaned in Excel, reports saved to folders so a scheduled job can find them. When people must feed data to an automation, the business pays twice and errors start at step one.
lead: Orders retyped from PDFs, exports cleaned in Excel, reports saved to folders so a scheduled job can find them. When people must feed data to an automation, the business pays twice and errors start at step one.
category: Automation and Integration
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Automation and Integration
commercial_domain: Automation and Integration
primary_pain: Employees must retype, copy, clean or upload data by hand before an automated process can start, so the automation depends on manual preparation work
primary_cost_mechanism: Administrative salaries spent feeding data to automations, errors introduced at the first step that flow through every automated stage, delays while data waits for the next manual upload, and reliance on unofficial spreadsheets known by few people
sources:
  - Overview of process mining in Power Automate - Power Automate | https://learn.microsoft.com/en-us/power-automate/process-mining-overview
  - Introduction to desktop flows - Power Automate | https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction
related:
  - Two Hours of Checking Every Morning: The Cost of Manual Monitoring Work | /impact/manual-checks-reconciliations-notifications-not-automated-monitoring-labour-cost/
  - No Register of What Is Automated: The Hidden Cost of Automation Sprawl | /impact/no-central-register-of-business-automations-automation-sprawl-risk-cost/
  - Buying Software Before Asking How It Connects: The Cost of Integration Debt | /impact/new-software-added-without-integration-check-integration-debt-cost/
summary: Orders retyped from PDFs, exports cleaned in Excel, reports saved to folders so a scheduled job can find them. When people must feed data to an automation, the business pays twice and errors start at step one.
layout: plain
---
## The automation that starts with a copy and paste

A medical supplies distributor in Durban invests in an automated order process. Once an order is in the warehouse system, picking lists, courier bookings and customer confirmations all happen without anyone touching them. The project is declared a success. But orders arrive by email from hospitals and pharmacies as PDF purchase orders, and two sales administrators still open each one, retype the customer number, product codes and quantities into a spreadsheet, and upload the spreadsheet to the warehouse system twice a day. Each order takes about six minutes before the automation can begin. At 140 orders a day, that is fourteen hours of retyping a day, and a typing error at the start flows straight through every automated step after it.

The automation works. It just begins too late in the process.

## What incomplete automation design looks like

This pattern appears when automation is designed around the parts of a process that are easy to automate, usually the steps inside one system, while the work of getting data into that system is left to people. Common examples include:

- Staff copying data from emails, PDFs or supplier portals into a spreadsheet that feeds an automated import.
- Exports from one system being cleaned up in Excel before they can be loaded into another.
- Someone downloading a report each morning and saving it to a shared folder so a scheduled process can pick it up.
- Information captured on paper or in a messaging app and later keyed in so the workflow can start.

Each of these is a manual bridge into an automated process. The business pays for the automation and still pays people to feed it. It differs from a process where someone has to [press the button to trigger an automation](/impact/manual-automation-trigger-half-automated-process-cost/): here the person is not just starting the process but doing data work the process depends on.

## How the cost builds

The figures below are illustrative.

### Labour that was supposed to disappear

Fourteen hours of retyping a day is close to two full-time administrators. At R25,000 a month each, that is R600,000 a year spent preparing data for an automation that was justified partly on labour savings.

### Errors injected at the start

Manual entry has an error rate. If one order in a hundred has a wrong product code or quantity, a distributor handling 140 orders a day sends out more than one wrong delivery a day. Each one means a return collection, a re-delivery, a credit note and a customer phone call. At R900 per correction, that adds up to over R250,000 a year.

### Delay built into the process

If uploads happen twice a day, an order received at 10:15 may not reach the warehouse until after lunch. Automation downstream is fast, but the customer still experiences the speed of the manual step.

### Hidden dependence on spreadsheets

The intermediate spreadsheet becomes an unofficial system of its own, with its own formats, macros and fixes known by one or two people. The risks of these are covered in [unofficial spreadsheets bridging disconnected systems](/impact/unofficial-spreadsheets-bridging-disconnected-systems-shadow-process-cost/).

## Why automation projects stop short

Data capture at the boundary of the business is the hardest part to automate. Customers and suppliers send information in their own formats. Older systems may have no way to receive data except through their screens. Project budgets are often set for the core workflow, and the intake step is left for a later phase that never comes. Most importantly, the process was never mapped end to end before automation started, so nobody measured how much effort sat before the first automated step.

## Designing automation from the true start of the process

### Map how the work really flows

Before automating, follow a transaction from the moment information enters the business to the moment the outcome is delivered. Microsoft's [overview of process mining in Power Automate](https://learn.microsoft.com/en-us/power-automate/process-mining-overview) describes how event data from business systems can be used to visualise how processes actually run, find root causes of inefficiency and identify bottlenecks and opportunities for automation. A smaller business can do the same thing with a whiteboard and a stopwatch, but the principle holds: measure the whole process, not just the part inside the main system.

### Capture data at source

The best fix is to stop data arriving in a form that needs retyping. Options include customer order portals, structured email or web forms, electronic data interchange with large customers, and supplier portals that export clean files. Each removes a manual step at the origin.

### Automate extraction where source change is not possible

Where customers will keep sending PDFs, document extraction tools can read purchase orders and invoices and turn them into structured data for a person to confirm rather than type.

### Use system interfaces before screen automation

Where systems can exchange data through a proper interface, that is the most reliable route. Where an older system has no interface, robotic process automation can operate it through its screens. Microsoft's [introduction to desktop flows](https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction) explains that these can automate legacy applications such as terminal emulators, as well as web and desktop applications and Excel, interacting through interface elements, images or screen coordinates. That fills gaps, but it is more fragile than a direct integration and should be treated as a bridge rather than a foundation.

### Keep a person for exceptions, not for transport

A well-designed process uses people to check unusual orders, resolve mismatches and talk to customers, not to carry data from one screen to another.

## The commercial trigger point

Natural moments to act include a rise in order or invoice volumes, a vacancy in an administrative role, a spate of errors traced back to data entry, or the review of an automation project that has not delivered its expected savings. Connecting the front of a process to the systems behind it is the core of [systems implementation and integration](/services/systems-implementation-integration/), and one of the most common gaps under the wider theme of [integration and disconnected systems](/topics/integration-and-disconnected-systems/).

## Practical next actions

1. **Trace one transaction end to end.** Follow an order or invoice from the moment it arrives to the moment it is complete, and note every manual step.
2. **Time the manual bridges.** Measure how long each copy, retype, clean-up or upload takes, and multiply by monthly volume.
3. **Count the errors that start there.** Review a month of corrections and returns, and record how many began with manual entry.
4. **Ask whether data can arrive structured.** Talk to your largest customers and suppliers about portals, forms or file formats that remove retyping.
5. **Prioritise integration over screen automation.** Check which systems offer an interface before resorting to screen-level automation.
6. **Redefine success for automation projects.** Measure time from information arriving to outcome delivered, not just the speed of the automated part.

## Common questions

### Is it worth automating a process if the first step must stay manual?

It can be, but the business case should include the manual step's cost and error rate. Often a modest investment in capture at source doubles the value of the automation already built.

### What if our customers will only send PDFs or emails?

Document extraction tools can read common formats and present data for confirmation. A person then checks rather than types, which is faster and less error-prone.

### Is screen-based automation a good long-term answer?

It is useful where no interface exists, but it depends on screens staying the same. Treat it as a bridge and plan for a proper integration when systems are replaced or upgraded.
