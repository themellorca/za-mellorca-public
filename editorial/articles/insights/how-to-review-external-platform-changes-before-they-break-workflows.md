---
hub: insights
record_id: INS-393
slug: how-to-review-external-platform-changes-before-they-break-workflows
title: How to Review External Platform Changes Before They Break Workflows
description: Cloud vendors announce most changes before they land. A simple weekly routine for reading those notices, judging which ones touch your workflows and acting before the deadline.
lead: Cloud vendors announce most changes before they land. A simple weekly routine for reading those notices, judging which ones touch your workflows and acting before the deadline.
category: Systems Integration
published_date: 2026-12-27
updated_date: 2026-12-27
eyebrow: Systems Integration
sources:
  - Prepare for Microsoft 365 updates with Message center | https://learn.microsoft.com/en-us/microsoft-365/admin/manage/message-center
  - Versioning, support, and breaking change policies for Microsoft Graph - Microsoft Graph | https://learn.microsoft.com/en-us/graph/versioning-and-support
  - API Versions - GitHub Docs | https://docs.github.com/en/rest/about-the-rest-api/api-versions
related:
  - How Often Should You Review Your Integrations? | /insights/how-often-should-you-review-your-integrations/
  - What to Do When a Vendor Changes Its API | /insights/what-to-do-when-a-vendor-changes-its-api/
  - How to integrate a new platform into an existing business | /insights/how-to-integrate-a-new-platform-into-an-existing-business/
summary: Cloud vendors announce most changes before they land. A simple weekly routine for reading those notices, judging which ones touch your workflows and acting before the deadline.
layout: plain
---
Your business does not control the software it rents. The platforms you use for accounting, CRM, email, e-commerce, payments and automation change continuously. Most changes are harmless or helpful. A few remove a feature you rely on, change how data is returned, tighten a security setting, or alter a limit. Those are the ones that break workflows, and they usually arrive with notice that nobody read.

Reviewing external platform changes is the habit of reading what your vendors announce, deciding what affects you and acting in time. It takes perhaps half an hour a week for a typical small business. Skipping it means learning about changes from customers.

## Where vendors announce changes

Most established vendors publish changes in predictable places:

- **Admin message centres.** Microsoft 365's [Message center](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/message-center) is a good example. It categorises posts, tags major updates and retirements, and states that major updates requiring admin action are communicated at least 30 days in advance. It can also send a weekly email digest.
- **Developer changelogs.** Platforms with APIs keep changelogs and versioning policies. These matter most for integrations.
- **Release notes.** Many SaaS products publish monthly or quarterly release notes, sometimes with an "upcoming changes" section.
- **Status and deprecation pages.** Retirement schedules for older features or integration methods are often published separately.
- **Account emails.** Pricing, plan and terms changes are usually emailed to the billing contact, who may not be the person who looks after the system.

The first job is simply to find these sources for each important platform and make sure someone receives them. Billing contacts and admin mailboxes are often set to whoever signed up years ago.

## Know what notice periods to expect

Notice periods vary by vendor and by type of change. Microsoft documents that it declares Microsoft Graph API versions deprecated at least 24 months before retiring them in its [versioning and support policy](https://learn.microsoft.com/en-us/graph/versioning-and-support), and that beta endpoints can change without notice and are not supported in production. GitHub's [REST API versioning page](https://docs.github.com/en/rest/about-the-rest-api/api-versions) says previous versions remain supported for at least 24 months after a new one is released. User-facing feature changes often have much shorter notice, measured in weeks.

Knowing the typical notice for each platform tells you how often you need to look. It also tells you something about the platform: a vendor with no published change policy is a vendor whose changes you will discover the hard way.

## A weekly review routine

Assign one person to own the review. In a small business this is often the operations lead or whoever administers the main systems. Each week:

1. Skim new notices from each important platform. Most can be dismissed in seconds.
2. For anything that might matter, ask three questions: does it touch a system we use, a feature we rely on, or an integration we run?
3. For anything that does, log it with the vendor's deadline, the workflows likely to be affected, and a named person to assess it.
4. Share a two-line summary with the people affected, so changes to how staff work are not a surprise.

Your automation and integration inventory is what makes step two quick. If you know which workflows use which features, you can tell immediately whether a retirement notice matters. Our article on [building a useful application inventory](/insights/how-to-build-a-business-application-inventory-that-is-actually-useful/) covers what to record.

## Judging impact

Not every change needs a project. A simple impact scale helps:

- **No action:** the change does not affect anything you use.
- **Inform:** the change affects how staff see or use the system. Tell them and update any guides.
- **Adjust:** a setting, mapping or automation step needs changing before the deadline.
- **Rework:** an integration or workflow depends on something being removed and needs redesign.

Anything at "adjust" or "rework" goes into your change log and improvement queue with the vendor's date as the deadline. Plan to finish well before it, because vendors sometimes roll changes out gradually and your account may be early.

## Test before the change reaches you

Where a vendor offers a preview, sandbox or early-release option, use it for the workflows that matter most. Some platforms let you choose a slower release track for most users while a few test changes early. Even where no preview exists, you can often test the new behaviour by switching one non-critical workflow to the new method ahead of time. Our guide on [testing an automation before it goes live](/insights/how-to-test-a-business-automation-before-it-goes-live/) applies here too.

## Do not forget commercial changes

Plan changes can break workflows as surely as technical ones. A lower API call allowance, a feature moving to a higher tier or a change to how automation runs are counted can stop processes mid-month. Make sure pricing and plan notices reach the person doing the review, not just the finance inbox. Our article on [how renewal dates can force better decisions](/insights/how-software-renewal-dates-can-force-better-technology-decisions/) covers the commercial side.

## A hypothetical example

Picture a hypothetical Cape Town online retailer whose order emails were sent through an older connection method in its e-commerce platform. The vendor announced the method's retirement six months ahead in its developer changelog, which nobody at the business followed. On the retirement date, order confirmations stopped. A weekly review would have caught the notice, logged it as "rework" and given the team months to switch.

Reviewing external changes is a core activity in [systems implementation and integration](/services/systems-implementation-integration/) work and in ongoing operations. More on this theme sits under our [integration and disconnected systems](/topics/integration-and-disconnected-systems/) topic.

## Practical next actions

1. List your important platforms and, for each, find where the vendor announces changes, retirements and plan updates.
2. Make sure admin and billing notices go to a monitored address and that one named person reads them weekly.
3. Note each platform's typical notice periods so you know how quickly you may need to act.
4. Adopt a four-level impact scale and log every "adjust" or "rework" item with the vendor's deadline.
5. Use preview or sandbox options to test changes to critical workflows before they reach your account.
6. Share short summaries of user-facing changes with affected staff before they land.

## Common questions

### How long should a weekly change review take?

For most small businesses, under half an hour once the sources are set up. Most notices can be dismissed quickly if you know which features you use.

### What if a vendor gives no notice of changes?

Treat that as a risk in its own right. Monitor the affected workflows more closely and consider it when the contract is next up for renewal.

### Should every staff member read vendor notices?

No. One owner should filter them and pass on only what affects each team, so that people are not flooded with irrelevant updates.
