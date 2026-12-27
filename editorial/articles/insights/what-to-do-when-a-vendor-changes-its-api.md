---
hub: insights
record_id: INS-394
slug: what-to-do-when-a-vendor-changes-its-api
title: What to Do When a Vendor Changes Its API
description: An API change notice is a deadline, not a crisis, if you handle it in order: understand the change, find what uses it, test in a sandbox, run old and new side by side, then cut over.
lead: An API change notice is a deadline, not a crisis, if you handle it in order: understand the change, find what uses it, test in a sandbox, run old and new side by side, then cut over.
category: Systems Integration
published_date: 2026-12-27
updated_date: 2026-12-27
eyebrow: Systems Integration
sources:
  - API Versions - GitHub Docs | https://docs.github.com/en/rest/about-the-rest-api/api-versions
  - Versioning, support, and breaking change policies for Microsoft Graph - Microsoft Graph | https://learn.microsoft.com/en-us/graph/versioning-and-support
  - Upgrade your integration | https://docs.stripe.com/upgrades
  - Versioning - Stripe API Reference | https://docs.stripe.com/api/versioning
related:
  - How to design integrations for change, not just for launch | /insights/how-to-design-integrations-that-survive-supplier-and-business-change/
  - How to handle failed integrations without losing work | /insights/how-to-handle-failed-integrations-without-losing-the-work-in-flight/
  - How to Review External Platform Changes Before They Break Workflows | /insights/how-to-review-external-platform-changes-before-they-break-workflows/
summary: An API change notice is a deadline, not a crisis, if you handle it in order: understand the change, find what uses it, test in a sandbox, run old and new side by side, then cut over.
layout: plain
---
Sooner or later a vendor will tell you that the API your integration uses is changing. Perhaps an older version is being retired. Perhaps a field is being renamed, an authentication method withdrawn, or webhook payloads restructured. If the integration was built by someone who has moved on, the notice can feel alarming. It does not need to be. A vendor API change is a known problem with a known shape, and handling it well is mostly about doing things in the right order.

## Step one: understand what kind of change it is

Vendors distinguish between changes that are backward compatible and changes that are breaking. GitHub's [API versioning documentation](https://docs.github.com/en/rest/about-the-rest-api/api-versions) gives a clear list of breaking changes: removing an operation, parameter or response field; renaming a field; adding a required parameter; changing a field's type; removing allowed values; adding validation; and changing authentication requirements. Additive changes, such as new optional fields, are not considered breaking.

Microsoft's [Graph versioning policy](https://learn.microsoft.com/en-us/graph/versioning-and-support) adds a useful warning: even backward-compatible changes can include new properties, new enumeration members and changed error codes, and client applications should be prepared to receive properties they have not seen before. In other words, a well-built integration should tolerate additions. A brittle one may break even on "non-breaking" changes.

Read the notice and the vendor's changelog carefully, and write down in plain language what is changing, by when, and whether it is breaking.

## Step two: find everything that uses the affected API

This is where many businesses get stuck. The integration that uses the API might be:

- a custom script or small application built by a developer;
- a connector inside an automation platform;
- a plugin or marketplace app inside another system;
- a third-party product that integrates on your behalf.

Check your integration inventory and documentation first. Then check the vendor's own tools: many platforms show which API versions and apps are calling your account. Stripe, for example, documents in its [upgrade guide](https://docs.stripe.com/upgrades) that you can see which API versions your integration uses from its developer dashboard. If you find integrations nobody documented, record them now. Our guide on [documenting integrations so someone else can maintain them](/insights/how-to-document-integrations-so-someone-else-can-maintain-them/) describes what to capture.

For third-party connectors, contact the provider and ask directly whether they are aware of the change and when they will update. Do not assume.

## Step three: pin what you can

Some vendors let you fix the API version your integration uses, so that the vendor's newer releases do not change your behaviour unexpectedly. Stripe's [versioning documentation](https://docs.stripe.com/api/versioning) explains that requests use the account's default version unless a version is set explicitly, and the upgrade guide recommends specifying the version in code rather than relying on the account default. Where pinning is available, make sure your integrations use it. It turns surprise changes into planned upgrades.

## Step four: test in a sandbox

Do not test API changes against live customer data if you can avoid it. Most payment, accounting and CRM platforms provide a sandbox or test mode. Update the integration there first and run your real scenarios through it: a normal transaction, a refund or credit, a record with missing optional fields, an error case. Compare the results with what the current integration produces.

Pay special attention to webhooks and scheduled jobs. Webhook payloads may follow different version rules from direct API calls. Stripe, for instance, notes that webhook events use the version set when the endpoint was created, not necessarily the version your code uses.

## Step five: run old and new side by side

For critical integrations, the safest cutover is a short overlap. Stripe's upgrade guide describes creating a new webhook endpoint on the new version, initially ignoring its events, then switching processing to the new endpoint while the old one is still available as a fallback, and only then disabling the old one. It also recommends idempotency so that events received twice during the overlap are processed only once.

You can apply the same pattern to most integrations: build the new version alongside the old, compare outputs for a period, then switch. Keep the old path available until you are confident. Our article on [designing retries without creating duplicate work](/insights/how-to-design-retries-without-creating-duplicate-work/) explains why duplicate handling matters at this stage.

## Step six: cut over, watch and record

Choose a quiet time for the switch, avoiding month-end and peak trading days. Tell the people who depend on the integration what is happening and how to report anything odd. Watch error rates and outputs closely for the first few days. Then update the documentation and change log: what version you now use, what changed, and when the next known deprecation is due.

## When there is not enough time

Sometimes a notice is missed and the deadline is close. Prioritise ruthlessly. Identify which workflows will stop and what manual fallback exists for each. Fix the most critical integration first, accept temporary manual work for the rest, and communicate clearly with staff and, where necessary, customers. Afterwards, look at why the notice was missed; a weekly vendor-change review usually prevents a repeat.

## A hypothetical example

Suppose a hypothetical Pretoria accounting practice uses a small custom integration to pull bank feed data into its practice management system. The bank feed provider announces that an authentication method will be withdrawn in four months. The practice finds the integration in its inventory, confirms with the original developer that it uses the old method, updates it in the provider's test environment, runs both versions in parallel for two weeks comparing results, and switches over in the second week of the month. Total disruption: none. Total effort: a few days spread over a quarter.

Handling vendor API changes is routine work in [systems implementation and integration](/services/systems-implementation-integration/). For related reading, see our [integration and disconnected systems](/topics/integration-and-disconnected-systems/) topic and our piece on [what happens when an external API goes down](/insights/what-happens-when-an-external-api-goes-down/).

## Practical next actions

1. Write a one-paragraph summary of the change, its deadline and whether it is breaking.
2. Find every integration, connector and plugin that uses the affected API, and record any that were undocumented.
3. Pin API versions explicitly where the vendor allows it.
4. Update and test the integration in a sandbox using real scenarios, including errors and edge cases.
5. For critical integrations, run old and new paths side by side with duplicate protection before switching.
6. Cut over at a quiet time, monitor closely, and update documentation and the change log with the next known deadline.

## Common questions

### What is a breaking API change?

It is a change that can stop an existing integration working without modification, such as removing or renaming a field or changing authentication. Additive changes are usually not breaking.

### Can we ignore an API deprecation until the deadline?

You can, but it is risky. Leaving it late removes time for testing and parallel running, and some vendors start restricting older versions before the final date.

### Who should handle an API change if we have no developer?

Ask the provider of the connector or integration first. If it was custom-built, engage a developer early, using the vendor's notice and your documentation to scope the work.
