---
hub: discovery
record_id: DISC-320
slug: allocating-shared-platform-costs-to-business-services
title: Shared platform costs that cannot be allocated to business services
description: Tags explain dedicated cloud spend, but the shared cluster, database and tooling stay in one unallocated line. How to split shared platform cost with rules you can defend.
lead: Tags explain dedicated cloud spend, but the shared cluster, database and tooling stay in one unallocated line. How to split shared platform cost with rules you can defend.
category: Cloud, Infrastructure & Platform Operations
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Cloud, Infrastructure & Platform Operations
problem_domain: Cloud, Infrastructure & Platform Operations
problem_owner: Infrastructure or cloud platform lead, with finance agreeing the allocation rules
budget_owner: CTO or CIO, with the CFO
sources:
  - Allocation FinOps Framework Capability | https://www.finops.org/framework/capabilities/allocation/
  - Organizing and tracking costs using AWS cost allocation tags - AWS Billing | https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html
  - Allocate Azure costs - Microsoft Cost Management | https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/allocate-costs
related:
  - Why critical services end up depending on one cloud region by accident | /discovery/critical-services-depend-on-one-cloud-region-by-accident/
  - Why cloud managed services get adopted without an exit plan | /discovery/managed-cloud-services-adopted-without-exit-planning/
  - Firewall rules pile up until nobody can explain why they exist | /discovery/firewall-rules-pile-up-until-nobody-can-explain-them/
summary: Tags explain dedicated cloud spend, but the shared cluster, database and tooling stay in one unallocated line. How to split shared platform cost with rules you can defend.
layout: plain
---
The monthly cloud invoice at a Pretoria software and services company is a little over R400,000. About a third of it can be traced to individual customer-facing services because those services run in their own accounts. The rest is the shared platform: the Kubernetes cluster that hosts most workloads, the central database server, logging and monitoring, networking, backups and the security tooling. When the finance director asks what it costs to run the payments product versus the reporting product, the platform team can answer for the first third and offer an estimate for the remainder.

That estimate used to be good enough. It stops being good enough when someone outside the business needs to rely on it.

## What the problem looks like

Shared platform costs that cannot be allocated to business services usually show up as a large "platform" or "unallocated" line in cost reports. Teams that consume the platform see only their dedicated resources, so their costs look low. The platform team carries a growing budget it does not control. Pricing decisions for products and customers are made on direct costs only. When a business unit is asked to justify its technology spend, the conversation turns into an argument about how the shared portion should be split.

People searching for help tend to phrase it as "how to allocate shared Kubernetes costs", "chargeback for shared services", or "how to split the cloud bill by product". The underlying need is a defensible, repeatable method for assigning shared cost to the services that use it.

## How the industry describes allocation

The FinOps Foundation's description of the [allocation capability](https://www.finops.org/framework/capabilities/allocation/) separates three things: an allocation strategy (how the organisation wants to see technology cost, such as showback to teams or chargeback to cost centres), a tagging and account strategy (how resources map to the organisation), and a shared cost strategy (how shared resources such as support, central networking or shared platforms are assigned to budgets). It notes that early practices often fund shared costs centrally rather than splitting them, and that more mature practices split shared costs using proportional, fixed or even-split models, with ownership metadata enforced before resources are provisioned.

The cloud providers offer mechanisms that support this. Amazon's documentation on [cost allocation tags](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html) explains that tags are key-value labels on resources, that user-defined and AWS-generated tags must be activated before they appear in cost reports, and that the cost allocation report includes both tagged and untagged resources, so untagged cost remains visible. Microsoft's guidance on [allocating Azure costs](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/allocate-costs) describes rules that redistribute the cost of shared subscriptions, resource groups or tags to other targets, either evenly, in proportion to the targets' total, compute, storage or network cost, or by custom percentages. It is explicit that cost allocation does not change the invoice: chargeback itself happens inside your organisation.

Two practical lessons follow. Tagging resources to an owner handles dedicated cost but does not solve shared cost, because a shared cluster belongs to everyone. And the split of shared cost is a business decision expressed as a rule, not a fact the cloud provider can supply.

## Why it becomes urgent

For many South African businesses the trigger is a new requirement to show how cost is derived. A group with several legal entities may need supportable recharges for shared IT between companies. A regulated client may ask for cost transparency in a contract renewal. An auditor may question how platform costs are recovered from business units. Once a figure must be defended to someone outside the technology team, a loose estimate becomes a liability.

## The economic consequence

Unallocated shared cost distorts decisions in both directions. Products that consume a lot of the platform look more profitable than they are, and get more investment. Products that use little look more expensive than they should once the shared line is spread crudely by headcount or revenue. Teams have no reason to reduce their use of shared resources because they never see the cost. And the platform team's budget grows without anyone being accountable for the demand behind it. The wider cost of spend without an owner is discussed in [when cloud spend has no business owner](/impact/cloud-costs-without-business-owner-allocation/).

## Root causes

- **No agreed list of business services.** Costs cannot be allocated to services that have not been defined, and technical teams often think in clusters and databases rather than products.
- **Inconsistent tagging.** Dedicated resources are not reliably tagged, so even the direct portion is incomplete. See [why inconsistent cloud resource names and tags cause problems](/discovery/cloud-resources-with-inconsistent-names-and-tags/).
- **Account structures follow history.** Workloads share accounts or subscriptions for reasons that made sense years ago; the issue is covered in [when cloud accounts reflect history instead of ownership](/discovery/cloud-accounts-structured-by-history-not-ownership/).
- **No usage measure for shared components.** Without a measure such as CPU requests, storage consumed or requests served per service, the only available split is arbitrary.
- **No owner for the allocation rule.** Finance assumes technology will produce it; technology assumes finance will decide it.

## The practical intervention

Start with the list of business services you want to cost, agreed between finance and technology. Keep it short and aligned to how the business sells and manages products.

Next, fix the direct portion: enforce an owner or service tag on every new resource, activate the tags for cost reporting, and report untagged spend as its own line so it shrinks over time.

Then classify the shared portion into a few pools, for example compute platform, data platform, networking and security, and support tooling. For each pool choose an allocation driver that is measurable and reasonably fair: share of cluster resource requests for compute, share of storage for data, share of traffic for networking, and an even or headcount-based split for tooling that does not vary with use. Document the rule, the data source and the review date. Use the provider's allocation features or a cost management tool to apply the rule consistently, and keep the unallocated invoice reconcilable to the allocated view.

Finally, publish the result monthly as showback before using it for chargeback. Teams will challenge the drivers, which is useful. Adjust, then formalise.

## Diagnostic questions

- What percentage of last month's cloud spend could be assigned to a named business service?
- Is there a written rule for splitting the shared platform, and who approved it?
- Can you measure each service's use of the shared cluster or database?
- Does untagged spend appear as a visible line, and is it shrinking?
- Could you explain your intercompany or client cost recharges to an auditor using documented rules?

## What good looks like

Every rand of the cloud invoice lands on a business service, either directly through tags and accounts or through a documented allocation rule. The rules are reviewed twice a year. Product owners see their full cost monthly and can influence it. The allocated view reconciles to the invoice. When a client or auditor asks how a figure was derived, the answer is a document, not a meeting.

## Where Mellorca fits

Mellorca helps businesses define the service catalogue for costing, set up tagging and account structures, choose and implement allocation drivers, and configure cost reporting so finance and technology work from the same numbers. Where the account structure itself is the obstacle, we plan the restructure as part of the infrastructure roadmap. Rising cost without explanation is often the first sign; see [cloud costs rising every month without an explanation](/impact/cloud-costs-rising-without-explanation/).

## Practical next actions

1. Agree with finance a short list of business services that cloud cost should be reported against.
2. Measure how much of last month's invoice is already attributable to those services through accounts and tags, and report the remainder as a visible unallocated line.
3. Enforce an owner or service tag on new resources and activate those tags in your cost reporting.
4. Group shared costs into three to five pools and choose a measurable allocation driver for each.
5. Write down each allocation rule, its data source, its approver and its review date.
6. Publish monthly showback to service owners for at least two cycles before any chargeback, and adjust drivers based on the challenges raised.

*Method note: allocation concepts are drawn from the FinOps Foundation framework and from Amazon and Microsoft cost management documentation. Features vary by provider and agreement type. The figures in the opening example are illustrative.*
