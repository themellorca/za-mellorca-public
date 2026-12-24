---
hub: insights
record_id: INS-318
slug: how-to-design-internal-service-requests
title: How to Design Internal Service Requests
description: A practical method for designing the requests staff send to finance, HR, IT and operations: a short catalogue, forms that ask only what is needed, clear routing and honest response times.
lead: A practical method for designing the requests staff send to finance, HR, IT and operations: a short catalogue, forms that ask only what is needed, clear routing and honest response times.
category: Workflow Design
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Workflow Design
sources:
  - Structuring forms | https://www.gov.uk/service-manual/design/form-structure
  - Designing good questions | https://www.gov.uk/service-manual/design/designing-good-questions
  - Recommendations for implementing automation - Power Platform | https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/automate-tasks
related:
  - How to Design a Service Delivery Workflow | /insights/how-to-design-a-service-delivery-workflow/
  - How to See Work That Is Stuck Between Teams | /insights/how-to-see-work-that-is-stuck-between-teams/
  - What an Operationally Mature Workflow Looks Like | /insights/what-an-operationally-mature-workflow-looks-like/
summary: A practical method for designing the requests staff send to finance, HR, IT and operations: a short catalogue, forms that ask only what is needed, clear routing and honest response times.
layout: plain
---
Every business runs on requests between its own people. A sales manager needs a new customer account opened in the accounting system. A site supervisor needs a laptop for a new starter. A branch needs a price change approved, a supplier added, a refund processed or a vehicle booked. In small companies these requests travel by WhatsApp, corridor conversation and email, and that works while everyone sits within shouting distance. As the business grows to several teams or sites, the same informal habits produce requests that arrive incomplete, go to the wrong person, wait without explanation and get chased repeatedly.

Designing internal service requests means treating those everyday asks as a small service with its own front door. This does not require an expensive service desk. It requires a few clear decisions about what can be requested, what information each request needs, where it goes and what the requester can expect. Our article on [why internal requests vanish](/insights/why-internal-requests-vanish-and-how-to-keep-them-visible/) covers how to keep requests visible once they exist; this piece focuses on designing them well in the first place.

## Start with a short request catalogue

Begin by listing the requests your support teams actually receive. Ask finance, HR, IT and operations to pull a month of emails and messages and group them. You will typically find that a dozen request types make up most of the volume: new supplier, new customer account, payment query, leave correction, access to a system, equipment, purchase approval, and so on.

Each of those becomes an entry in a request catalogue with a plain name written from the requester's point of view. "Get access to a system" is better than "IAM provisioning". Keep a final "something else" option for requests that do not fit, and review what lands there every month, because it shows you which new request types to add.

## Ask only what the work needs

The most common failure in internal requests is missing information. The person handling the request has to go back and ask for the cost centre, the supplier's bank confirmation letter or the start date, and the request stalls. The opposite failure is a form so long that people avoid it and send a message instead.

The UK government's guidance on [structuring forms](https://www.gov.uk/service-manual/design/form-structure) recommends a question protocol: before designing the form, list every piece of information you plan to ask for and keep a question only if you know why you need it, what you will do with the answer, who must provide it and how you will check it is accurate. The same guidance suggests asking eligibility questions first and branching so people see only questions relevant to them. Applied to internal requests, that means a supplier request asks for different details from an equipment request, and a purchase under a set amount skips the approval questions that apply above it.

The companion guidance on [designing good questions](https://www.gov.uk/service-manual/design/designing-good-questions) adds useful detail: break complex questions into simpler ones, allow "I do not know" where that is a genuine answer, and write error messages that tell people how to fix the problem. Internal users deserve that care too. A request form that rejects a phone number because of spaces wastes the time of someone you are paying.

## Define routing before you build anything

For each request type, decide who receives it, who approves it if approval is needed, and who does the work. Route to a named role, not a general mailbox. If routing depends on facts in the request, such as the branch, the amount or the system involved, capture those facts as structured fields so the routing can happen automatically. Our article on [routing work to the right person automatically](/insights/how-to-route-work-to-the-right-person-automatically/) describes the rules that make this reliable.

Look hard at approvals. Many internal requests carry approval steps that were added after a single incident years ago. Microsoft's well-architected guidance on [implementing automation](https://learn.microsoft.com/en-us/power-platform/well-architected/operational-excellence/automate-tasks) gives the example of a request portal where requests are created automatically after approval, and notes that some requests from certain teams might be approved automatically against defined criteria. The same guidance warns that automatic approval in high-risk situations needs tightly defined and tested criteria. A reasonable rule for a small business is that low-value, reversible requests can be pre-approved, while anything that moves money, grants access to sensitive information or commits the business externally keeps a human approver.

## Set honest response expectations

Requesters chase because they do not know when to expect an answer. For each request type, publish a target time to acknowledge and a target time to complete, based on what the team can actually achieve. "New supplier: set up within three working days once the bank confirmation letter is attached" sets clear expectations on both sides. Show the request's status to the person who raised it, so they can check rather than ask.

Response targets also give the support team evidence. If system access requests regularly take a week because they wait for one administrator, the data makes the case for a backup or a change in process.

## Close the request properly

A request is done when the requester has what they asked for, not when the handler has done their part. Close each request with a short note saying what was done, and where relevant attach the evidence: the new supplier number, the approved purchase order, the confirmation that access was granted. Closed requests then become a searchable record, which is useful when someone asks months later why a supplier was added or a refund approved.

## A hypothetical example

Consider a hypothetical Cape Town wholesale business with three branches. Its two-person finance team receives about sixty supplier and customer account requests a month, mostly by email, and spends hours chasing missing documents. Finance designs three request types with short forms that require the documents for each, routes branch requests above a credit limit to the regional manager, and publishes a three-day target. Within two months, most requests arrive complete on first submission, and the finance team stops spending Monday mornings asking for missing paperwork.

For more on reducing internal admin, see our [manual work and admin topic page](/topics/manual-work-and-admin/). If you want request forms connected to the systems that fulfil them, our [business automation service](/services/business-automation/) covers that work.

## Practical next actions

1. Collect a month of internal requests from each support team and group them into a dozen or fewer request types.
2. Name each request type in plain language from the requester's point of view.
3. For each type, write a short question list and remove any question without a clear use.
4. Decide routing and approval rules, and capture the facts that drive them as structured fields.
5. Publish a realistic acknowledgement and completion target for each request type.
6. Review the "something else" requests and completion times monthly, and adjust the catalogue.

## Common questions

### Do small businesses need a service desk tool for internal requests?

Not necessarily. A well-designed form feeding a shared list or the tools you already use can work well, and it shows you what a dedicated tool would need to do if you outgrow it.

### How many request types should we start with?

Start with the handful that make up most of the volume, often between five and twelve. You can add others as the "something else" option shows real demand.

### What if people keep sending requests by message instead of the form?

Make the form quicker than a message, reply to stray messages with the link, and show the benefit through faster turnaround. If people still avoid it, the form is probably asking too much.
