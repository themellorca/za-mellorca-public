---
hub: insights
record_id: INS-411
slug: how-to-think-about-environments-production-and-testing
title: How to Think About Environments, Production and Testing
description: Production is where real customers and real money live. What separate test environments are for, the options small businesses actually have, and how to keep test and live close enough that testing means something.
lead: Production is where real customers and real money live. What separate test environments are for, the options small businesses actually have, and how to keep test and live close enough that testing means something.
category: Systems Implementation
published_date: 2026-12-28
updated_date: 2026-12-28
eyebrow: Systems Implementation
sources:
  - Deploying software regularly | https://www.gov.uk/service-manual/technology/deploying-software-regularly
  - The Twelve-Factor App | https://12factor.net/dev-prod-parity
  - Google SRE - Stress Testing: Build Confidence in System | https://sre.google/sre-book/testing-reliability/
related:
  - Why Important Business Changes Should Not Be Tested in Production | /insights/why-important-business-changes-should-not-be-tested-in-production/
  - How to Design User Acceptance Testing Around Real Work | /insights/how-to-design-user-acceptance-testing-around-real-work/
  - What Belongs in an Implementation Plan | /insights/the-parts-of-a-sound-systems-implementation-plan/
summary: Production is where real customers and real money live. What separate test environments are for, the options small businesses actually have, and how to keep test and live close enough that testing means something.
layout: plain
---
Software teams talk about "environments" as if everyone has them. Development, test, staging, production. For a small or mid-sized business running cloud platforms and a few automations, the reality is often one environment: the live one. Every change, every experiment and every new automation is built directly where customers, staff and money are.

That works until it does not. Understanding environments does not mean copying an enterprise setup. It means knowing what each kind of environment is for, what options your platforms actually offer, and how to use them in proportion to the risk.

## What production means

**Production** is the live environment: the real CRM with real customers, the accounting system that issues real invoices, the automation that really sends emails and moves real data. Anything that happens in production has consequences. A wrong email reaches a customer. A bad import overwrites real records. A misconfigured payment rule takes real money.

Everything else exists to let you find problems before they reach production.

## The other environments and what they are for

The UK Government's service manual guidance on [deploying software regularly](https://www.gov.uk/service-manual/technology/deploying-software-regularly) sets out a sensible minimum: a development environment running the latest changes and a production environment serving live users, with optional extras such as a staging environment before production and environments for particular kinds of testing. Translated into small-business terms:

- **Sandbox or test environment.** A copy, or partial copy, of the platform where you can build and try changes freely. Many CRMs, payment providers and accounting platforms offer one, sometimes only on higher plans.
- **Staging.** An environment set up to match production as closely as possible, used for a final check of a change before it goes live. Smaller businesses often combine this with the sandbox.
- **Test mode.** Some platforms, especially payment providers, offer a test mode within the same account that uses separate keys and simulated transactions.
- **Test records in production.** Where no separate environment exists, clearly labelled test customers, products or records inside the live system, used with care.

## The closer test is to live, the more testing means

The twelve-factor methodology, written for software teams, names the principle of [keeping development and production similar](https://12factor.net/dev-prod-parity). It describes three gaps that cause trouble: a time gap, when changes wait a long time before going live; a personnel gap, when the people who build changes are not the people who run them; and a tools gap, when test and live use different services or versions.

Those gaps appear in small businesses too. A sandbox refreshed two years ago does not have the fields, users or automations that production has now. A test environment connected to a different version of the accounting integration will pass tests that production then fails. Google's SRE chapter on [testing for reliability](https://sre.google/sre-book/testing-reliability/) makes a related point: tests that run in an environment that differs from production can pass while the live system breaks, and probes in production that fail often reveal exactly such an unrecognised difference.

The practical lessons are simple. Refresh sandboxes regularly, especially before significant changes. Keep integrations in test pointed at test versions of the other systems, not at live ones. And note any known differences between test and live, so you know what testing cannot tell you.

## Matching effort to risk

Not every change needs a separate environment. A sensible approach:

- **Low-risk changes** such as a new report, a label change or a view filter can be made directly in production and checked straight away.
- **Medium-risk changes** such as a new field used by staff, a small workflow adjustment or a new notification can be tested with labelled test records in production, then cleaned up.
- **High-risk changes** such as anything touching payments, invoicing, customer communication at scale, personal information, integrations or bulk data should be built and tested in a sandbox or test mode first.

The deciding question is: if this goes wrong, who is affected and can we undo it? If customers are affected or the change is hard to reverse, test it somewhere else first.

## What to test in a test environment

A test environment only helps if you test the right things. Use realistic scenarios, not just the happy path: a normal order, a refund, a customer with missing details, a record with special characters, a duplicate, a failure at the other end. Our article on [what to test before a new system goes live](/insights/what-to-test-before-a-new-system-goes-live/) lists the common ones.

Be careful with real data in test environments. Copying live customer records into a sandbox can be useful but carries privacy obligations. Where possible, use masked or invented data, and make sure test environments have the same access controls as live ones if they hold real information.

## Moving changes from test to live

The step from test to production is where many mistakes happen. Common problems include settings that were configured in the sandbox but forgotten in production, integrations still pointing at test endpoints, and test credentials left in place. A short checklist helps: list every setting changed, every connection updated and every credential used, then confirm each one in production. Check the change straight after go-live with a quick smoke test of the most important flows.

## A hypothetical example

Consider a hypothetical Stellenbosch wine exporter that built a new quote-to-order automation directly in its live CRM. During testing, the automation emailed draft quotes to fifteen real customers. The business then enabled the CRM's sandbox, which was included in its plan but had never been used, and rebuilt the automation there with test contacts. When they moved it to production, they followed a checklist of settings and connections, ran three test quotes to internal addresses, and then switched it on for customers.

Choosing and setting up environments is part of building sound [digital infrastructure](/services/digital-infrastructure/). For more on the platforms involved, see our [cloud infrastructure and software](/topics/cloud-infrastructure-and-software/) topic and our piece on [testing a business automation before it goes live](/insights/how-to-test-a-business-automation-before-it-goes-live/).

## Practical next actions

1. For each important platform, find out whether it offers a sandbox, test mode or staging option and what plan it requires.
2. Classify common types of change as low, medium or high risk, and agree where each must be tested.
3. Refresh sandboxes before significant changes and record known differences from production.
4. Point integrations in test at test versions of other systems, never at live ones.
5. Use masked or invented data in test environments wherever possible.
6. Create a short checklist for moving changes from test to live, ending with a smoke test.

## Common questions

### Does a small business really need a sandbox?

For high-risk changes such as payments, invoicing and integrations, yes. For low-risk changes like reports and views, testing directly in production is usually fine.

### What is the difference between a sandbox and staging?

A sandbox is a place to build and experiment. Staging is set up to mirror production closely for a final check. Many small businesses use one environment for both.

### Can we use real customer data for testing?

You can, but it carries privacy obligations and risk. Masked or invented data is safer, and any environment holding real data needs the same protection as live.
