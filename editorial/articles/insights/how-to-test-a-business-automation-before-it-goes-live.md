---
hub: insights
record_id: INS-168
slug: how-to-test-a-business-automation-before-it-goes-live
title: How to Test a Business Automation Before It Goes Live
description: A practical test plan for business automations: realistic test cases, safe test environments, failure injection and a go-live checklist, so the first real customer is not the first real test.
lead: A practical test plan for business automations: realistic test cases, safe test environments, failure injection and a go-live checklist, so the first real customer is not the first real test.
category: Automation
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Automation
sources:
  - Test Classic Zap steps | https://help.zapier.com/hc/en-us/articles/8496310366093
  - Application lifecycle management (ALM) with Microsoft Power Platform - Power Platform | https://learn.microsoft.com/en-us/power-platform/alm/overview-alm
  - Handle transient faults recommendation for Power Platform workloads - Power Platform | https://learn.microsoft.com/en-us/power-platform/well-architected/reliability/handle-transient-faults
related:
  - When to Retire an Automation | /insights/when-to-retire-an-automation/
  - How to Version and Change Live Automations Safely | /insights/how-to-version-and-change-live-automations-safely/
  - How to choose the first workflow to automate | /insights/how-to-choose-the-first-workflow-to-automate/
summary: A practical test plan for business automations: realistic test cases, safe test environments, failure injection and a go-live checklist, so the first real customer is not the first real test.
layout: plain
---
A new automation usually gets one kind of test: the builder runs it once with a made-up record, sees the expected email arrive, and switches it on. Weeks later it sends a quote to the wrong customer, creates a duplicate invoice, or quietly stops after a supplier changes a field name. None of those problems would have appeared in a single happy-path run.

Testing an automation properly does not require a large quality assurance team. It requires a short, deliberate plan that covers normal cases, awkward cases, failures and the people who will live with the result.

## Know what your platform's tests actually do

Before you test, understand what pressing "test" means on your platform. Zapier's help article on [testing Zap steps](https://help.zapier.com/hc/en-us/articles/8496310366093) explains that trigger tests load recent records from your app, that action tests send data to your app, and that testing is live and may result in changes made in your app. In other words, a test of a "create invoice" step can create a real invoice. The same article describes a test run feature that pushes one trigger record through every step.

This matters in a business where the connected accounting package, CRM or messaging tool is the live production system. Running tests against real customers, real ledgers or real WhatsApp numbers is how test messages reach clients and test invoices reach SARS-relevant records.

## Separate where you build from where you run

Larger platforms formalise this separation. Microsoft's overview of [application lifecycle management for Power Platform](https://learn.microsoft.com/en-us/power-platform/alm/overview-alm) describes moving components between environments as solutions, recommends source control as the source of truth, and lists governance activities including change tracking, review, deployment control and rollback. A small business does not need a full pipeline, but it can borrow the principle:

- Use a sandbox or test company in your accounting package if the vendor provides one.
- Create a test pipeline or test tag in the CRM so that test records are easy to find and remove.
- Point notification steps at an internal mailbox or a test number during testing, not at the customer field.
- Keep a copy of the working version before you change anything, so that you can return to it.

If a sandbox is not available, at minimum mark every test record clearly and delete or void it after the test.

## Build test cases from real work

Good test cases come from the work the automation will actually receive. Pull twenty or thirty recent real examples of the trigger event and look at the variety. Consider a hypothetical installation company automating job scheduling. Its recent jobs might include a customer with two sites, a job booked and then rescheduled, a job with no phone number, a company name containing an ampersand, a job created by a sales rep who left the region field empty, and a job cancelled before scheduling. Each of those is a test case.

For each case, write down the input and the expected result in business terms: "one job card, assigned to the Gauteng team, customer notified by SMS, no duplicate customer created". Then run it and compare.

Cover at least these categories:

- **Normal cases:** the common, clean examples.
- **Missing or malformed data:** empty required fields, unusual characters, very long text, wrong date formats.
- **Duplicates and repeats:** the same trigger arriving twice, or a record edited several times in a minute.
- **Reversals:** cancellations, refunds, records deleted after the automation has run.
- **Volume:** a batch import or month-end spike, which can expose rate limits and slow steps.

## Test the failures on purpose

The most valuable tests are the ones where something goes wrong. Microsoft's guidance on [handling transient faults](https://learn.microsoft.com/en-us/power-platform/well-architected/reliability/handle-transient-faults) recommends injecting faults during testing, for example by sending invalid requests or using a mock service that returns the range of errors the real service might return, and testing under load to check that retries behave correctly. It also warns that repeating non-idempotent steps can create duplicate records or duplicate messages.

For a business automation, deliberate failure tests can be simple:

- Temporarily disconnect or expire one connection and confirm that someone is alerted.
- Make a downstream step fail halfway through and check whether a rerun duplicates the earlier steps.
- Send a record that should be rejected and confirm that it goes to a person rather than disappearing.

If you do not know what the automation does when a step fails, you have not finished testing it. Our article on [building automation that expects exceptions from the start](/insights/how-to-build-automation-that-expects-exceptions-from-the-start/) covers the design side of this.

## Involve the people who will receive the output

The builder knows what the automation is supposed to do. The finance clerk, dispatcher or account manager knows what the output needs to look like to be useful. Ask one of them to review a sample of test results: the generated invoice, the task list, the customer message. They will spot wrong wording, missing references and fields in the wrong order that a technical test will not.

Ask them one more question: "If this goes wrong at 7am on a Monday, how would you know, and what would you do?" If they cannot answer, the go-live plan is incomplete.

## Write a go-live checklist

A short checklist prevents the common slips at switch-on:

- Test recipients replaced with live recipient fields.
- Test filters or limits removed or set to production values.
- Connections switched from personal to service accounts where possible.
- Failure alerts pointing at a named person who knows they are responsible.
- Test records removed or voided from live systems.
- A note of the previous version, and of how to switch the automation off.

For the first week, check every run, not just the failures. Automations that look fine in testing still meet surprises in production, as our piece on [why automations that worked in the demo stop working in production](/insights/why-automations-that-worked-in-the-demo-stop-working-in-production/) explains. After that, move to the routine monitoring described in [what happens after the automation goes live](/insights/what-happens-after-the-automation-goes-live/).

## Practical next actions

1. Check whether your automation platform's step tests make live changes, and set up a sandbox, test company or clearly tagged test records before testing.
2. Collect twenty to thirty recent real examples of the trigger and turn the variety into written test cases with expected business outcomes.
3. Run at least three deliberate failure tests: an expired connection, a mid-process failure and a record that should be rejected.
4. Have one person who receives the output review a sample of results and answer how they would notice a failure.
5. Complete a go-live checklist and review every run during the first week.
