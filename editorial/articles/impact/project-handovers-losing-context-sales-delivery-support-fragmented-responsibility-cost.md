---
hub: impact
record_id: CPS-423
slug: project-handovers-losing-context-sales-delivery-support-fragmented-responsibility-cost
title: Lost Between Sales, Delivery and Support: The Cost of Broken Handovers
description: Each team does its part, but what the customer was promised gets lost each time work changes hands. Fragmented responsibility shows up as rework, broken promises and customers who do not renew.
lead: Each team does its part, but what the customer was promised gets lost each time work changes hands. Fragmented responsibility shows up as rework, broken promises and customers who do not renew.
category: Customer Operations
published_date: 2027-01-01
updated_date: 2027-01-01
eyebrow: Customer Operations
commercial_domain: Customer Operations
primary_pain: Context about what customers bought, were promised and care about is lost as work passes between sales, delivery and support, and nobody owns the whole journey
primary_cost_mechanism: Rework and repeated discovery, cost of honouring or breaking unrealistic promises, senior time spent as informal glue between teams, lost renewals and expansion revenue, and invoicing delays from disputed scope
sources:
  - Integrating Sales and Service for Enhanced Customer Success | https://trailhead.salesforce.com/content/learn/modules/data-360-with-sales-and-service/explore-integrated-features-for-sales-and-service
  - Set up pipeline automations for objects | https://knowledge.hubspot.com/object-settings/automate-deal-pipelines
related:
  - Customers Who Cannot See Where Their Request Stands Keep Phoning to Ask | /impact/customers-do-not-know-request-status-inbound-follow-up-and-lost-trust-cost/
  - Customers on hold while staff search five systems: The cost of scattered answers | /impact/customers-waiting-staff-search-several-systems-service-payroll-cost/
  - Five Logins for One Request: The Productivity Cost of Fragmented Systems | /impact/staff-several-logins-systems-one-customer-request-fragmented-operations-cost/
summary: Each team does its part, but what the customer was promised gets lost each time work changes hands. Fragmented responsibility shows up as rework, broken promises and customers who do not renew.
layout: plain
---
## Three teams, one customer, no single story

A Durban office equipment supplier wins a contract to install printers and a managed print service across a client's six branches. The salesperson agreed a phased rollout, a specific toner arrangement and a discount on the second year. The delivery team receives an order with quantities and addresses. Support receives a new account in its system and nothing else. Within two months the client is phoning support about the toner arrangement nobody there has heard of, the installers have rolled out in the wrong order, and the salesperson, now chasing the next deal, is fielding angry calls about a customer who should have been happy.

Nobody in this story did their job badly. Each team handled its own part. The failure lives in the gaps between them, where the context about what the customer was promised, why they bought and what matters to them was lost at each handover.

## Why context leaks at every handover

- **Each team has its own system.** Sales works in a CRM or a spreadsheet, delivery in a job or project tool, support in a ticketing system or a shared inbox. A handover means moving information between tools, and only the fields that fit survive.
- **The important part is unstructured.** Quantities and addresses transfer easily. Special terms, sensitivities, the customer's real reason for buying and the promises made in a meeting live in emails, notes and memory.
- **Handovers are events, not processes.** There is a moment when sales "throws it over the wall", with no acceptance step where delivery confirms it has what it needs.
- **Nobody owns the whole customer journey.** Each team is measured on its own stage. Sales is rewarded for closing, delivery for completing, support for resolving tickets. No one is accountable for the customer's experience from first meeting to renewal.

Software vendors describe the same problem in their own product guidance. Salesforce's training material on [integrated features for sales and service](https://trailhead.salesforce.com/content/learn/modules/data-360-with-sales-and-service/explore-integrated-features-for-sales-and-service) frames the goal as replacing disconnected handoffs, where a customer is passed from sales to service, with management from a shared customer profile. Its example is familiar: sales sells a premium package while the service team cannot see which features the customer is using or struggling with.

## How fragmented responsibility turns into cost

### Rework and duplicated discovery

When delivery does not have the context, it either asks the customer again or guesses. Asking again makes the business look disorganised. Guessing produces rework when the guess is wrong. Either way, staff time is spent rediscovering information the business already had.

### Promises the business cannot honour

Salespeople sometimes agree terms delivery cannot meet, because delivery was never consulted. The business then chooses between absorbing the cost of keeping the promise and the reputational cost of breaking it. The existing piece on [support teams that cannot see sales promises](/impact/support-cannot-see-sales-promises-handover-gaps-service-failure-cost/) looks closely at the support end of this problem.

### Senior staff as the glue

In many smaller businesses the owner or a senior manager becomes the informal link between teams, answering questions, settling disputes and calming customers. That is expensive time, and it does not scale.

### Churn and lost expansion revenue

The first months after a sale shape whether a customer renews, expands or leaves. A customer who has to explain themselves three times and sees promises forgotten is a weak renewal prospect, and an unlikely source of referrals.

### Slower cash

Disputes over what was agreed delay sign-off and invoicing. When the scope or pricing in the delivery record does not match the proposal, invoices are queried and payment waits.

## An illustrative cost model

The following figures are hypothetical and should be replaced with your own. A business takes on 120 new customers a year. If a third of them experience at least one handover failure, that is 40 customers. If each failure costs an average of six hours of combined staff time to sort out at R450 an hour, the direct labour cost is R108,000 a year. If handover problems cause even three of those customers not to renew contracts worth R60,000 a year each, the lost revenue is R180,000 annually, and it compounds. These are not benchmarks, but they show why a problem that looks like minor friction can be one of the larger leaks in a service business.

## Why it is tolerated

Handover failures are tolerated because each one looks like a one-off: a busy salesperson, a new installer, an unusual customer. They are spread across teams, so no single manager sees the pattern. And fixing them requires agreement between departments, which is harder than any one team fixing its own process.

## What better looks like

A business with good handovers treats the customer record as the thing that moves, not a series of emails. Every stage adds to one shared record of what was sold, what was promised, who the contacts are and what matters to the customer. Handovers have a defined checklist and an acceptance step: delivery confirms it has what it needs before sales steps back, and support receives a short summary before the customer's first call.

Tools can help. Vendor CRMs let pipeline stages trigger work automatically; HubSpot's documentation on [automating deal pipelines](https://knowledge.hubspot.com/object-settings/automate-deal-pipelines) describes creating and assigning tasks, sending internal notifications and updating records when a deal moves stage. That kind of automation makes sure the next team is told, but it only works if the information it passes on is complete. The guide on [designing better CRM handoffs](/insights/how-to-design-better-crm-handoffs-ownership-records-and-acceptance/) covers ownership, records and acceptance in more detail.

Most importantly, one person is accountable for each customer's journey across stages, even when several teams do the work. Connecting sales, delivery and support records is often part of a broader [systems implementation and integration](/services/systems-implementation-integration/) project, and it sits squarely within [sales and customer operations](/topics/sales-and-customer-operations/).

## Practical next actions

1. **Trace five recent customers.** Follow each from proposal to first support call and note every point where information was re-requested, lost or contradicted.
2. **Define a minimum handover record.** Agree the fields that must be complete before a deal is handed to delivery, including special terms, promises, key contacts and the customer's goals.
3. **Add an acceptance step.** Require delivery to confirm the handover is complete, and give it the right to send incomplete handovers back.
4. **Brief support before go-live.** Send a short account summary to support before the customer's service starts.
5. **Name a journey owner.** Make one person accountable for each new customer's first 90 days across all teams.
6. **Measure handover quality.** Track how often delivery sends a handover back, and how many early support calls relate to the original sale.

## Common questions

### Do we need one system for sales, delivery and support?

Not necessarily. Separate systems can work if they are connected and share one customer record. What matters is that context travels with the customer, rather than being retyped or left in email.

### Who should own the customer after the sale?

That depends on the business, but someone must. Many firms give the salesperson or an account manager accountability for the first months, with delivery and support doing the work.

### How can we tell if handovers are the real problem?

Look at early support calls and delivery queries. If many relate to what was agreed at sale, rather than to the product or service itself, the handover is where value is being lost.

Customers experience a business as one organisation. When responsibility is split into stages that do not share context, the business pays for that split in rework, discounts and customers who quietly do not come back.
