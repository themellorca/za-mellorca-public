---
hub: discovery
record_id: DISC-436
slug: knowledge-articles-that-outlive-the-process-they-describe
title: Knowledge articles that outlive the process they describe
description: A process changes but the how-to article stays published, and staff or customers follow steps that no longer work. How to tie each article to an owner, a review date and the changes that make it obsolete.
lead: A process changes but the how-to article stays published, and staff or customers follow steps that no longer work. How to tie each article to an owner, a review date and the changes that make it obsolete.
category: Knowledge & Document Operations
published_date: 2027-01-01
updated_date: 2027-01-01
eyebrow: Knowledge & Document Operations
problem_domain: Knowledge & Document Operations
problem_owner: Customer service manager or knowledge management lead
budget_owner: COO or head of customer operations
sources:
  - Publish knowledge articles | https://learn.microsoft.com/en-us/dynamics365/customer-service/use/publish-ka
  - Manage knowledge article versions | https://learn.microsoft.com/en-us/dynamics365/customer-service/use/ka-versions
related:
  - Operational knowledge kept in personal folders | /discovery/operational-knowledge-kept-in-personal-folders/
  - Why teams recreate documents that already exist somewhere in the business | /discovery/why-teams-recreate-documents-that-already-exist-somewhere-in-the-business/
  - Staff cannot tell which version of a procedure is current | /discovery/employees-cannot-tell-which-version-of-a-procedure-is-current/
summary: A process changes but the how-to article stays published, and staff or customers follow steps that no longer work. How to tie each article to an owner, a review date and the changes that make it obsolete.
layout: plain
---
An internet service provider in Gqeberha changed its router onboarding in March. New customers now activate through an app instead of phoning the support line with a serial number. The help centre still has an article titled "How to activate your router", with the old phone steps, and it is still the top search result. Customers follow it, wait on hold, and are told by the agent that the process changed months ago. Internally, agents have a newer article, but the old one also sits in their knowledge base and appears beside it in search.

Somebody updated the process. Somebody wrote a new article. Nobody retired the old one, because no step in the change required it.

## The problem in plain language

Knowledge articles are written when a process, product or policy is introduced, and they stay published after it changes. The result is a knowledge base that contains both the current way and several old ways of doing things, often with similar titles. Staff and customers cannot tell which is right, so they follow the wrong steps, call for help, or stop trusting the knowledge base altogether.

## What service and operations leads are actually trying to solve

People describe this as "our help articles are out of date" or "agents don't trust the knowledge base". What they want is a knowledge base where everything published is current, where articles about retired processes disappear from search, and where changing a process automatically prompts someone to change its articles.

## How article expiry and versioning work

Knowledge platforms generally support an article lifecycle that goes beyond "published". Microsoft's guide to [publishing knowledge articles](https://learn.microsoft.com/en-us/dynamics365/customer-service/use/publish-ka) in Dynamics 365 Customer Service shows the controls. When an article is published, an expiration date can be set, and an expiration status chosen for what happens next. The guide states that expired articles are no longer available in searches. Updating a published article is limited to people with publish rights, so changes go through a controlled route.

The companion guide on [managing knowledge article versions](https://learn.microsoft.com/en-us/dynamics365/customer-service/use/ka-versions) explains major and minor versions. A major version suits a change in functionality, while a minor version suits a cosmetic change. Only one version of an article can be published at a time, so a new version replaces the old one in search rather than appearing beside it, and older versions remain available for reference. Other knowledge platforms offer comparable lifecycle controls under different names.

These features only help if they are used. An article published without an expiry date, or a new article written instead of a new version, recreates the problem the features were designed to prevent.

## Why this becomes urgent

Document sprawl is the background trigger: the knowledge base grows each year, and the share of outdated content grows with it. Specific triggers include a system migration that changes many processes at once, a new product line, a policy change with compliance consequences, and the introduction of AI assistants or chatbots that answer from the knowledge base. An assistant that draws on a retired article will give a confident, wrong answer, and the business is responsible for it.

## The economic consequence

The cost appears as avoidable contacts. Customers who follow outdated self-service steps end up calling or emailing, which is exactly what the self-service content was meant to prevent. Agents spend time correcting the old advice and checking which article is right. Errors follow from staff applying outdated internal procedures, from incorrect refunds to missed compliance steps. And when trust in the knowledge base falls, agents revert to personal notes and asking colleagues, a pattern described in [support agents keep troubleshooting notes outside the knowledge base](/discovery/support-agents-keep-troubleshooting-notes-outside-the-knowledge-base/), which makes the knowledge base even less maintained.

## The root cause

The root cause is that process change and knowledge maintenance are separate activities with no link between them. The team that changes a process does not own the articles that describe it, and the knowledge team does not hear about the change until customers complain. A second cause is missing ownership at article level: articles are owned by "the knowledge base" rather than by a named person responsible for the process they describe. A third is that creating a new article is easier than retiring an old one, so writers add and never remove. The wider issue of documentation drifting from practice is covered in [why process documentation goes out of date](/insights/why-process-documentation-goes-out-of-date/).

## A practical intervention

Give every article an owner. Assign each published article to the person who owns the process it describes, not only to the writer. Where there are many articles, assign them by process area.

Set expiry and review dates. Publish every article with a review or expiry date, shorter for content that changes often, such as pricing and system steps, and longer for stable policy. When the date arrives, the owner confirms, updates or retires the article.

Link change to knowledge. Add a step to your change process, whether for systems, products or policies, that asks which articles the change affects. Make updating or retiring those articles part of finishing the change.

Update by version, not by duplication. When a process changes, create a new version of the existing article rather than a new article, so the old steps drop out of search automatically.

Clean up what is there. Run a one-off review sorted by age and by views. Retire articles about products and processes that no longer exist, merge duplicates, and redirect old links to the current version.

Watch the signals. Track articles with high views and high follow-up contact rates, negative feedback, or agent flags. These are often the outdated ones.

## Diagnostic questions

- How many published articles have not been reviewed in the past year?
- Does each article have a named owner who understands the process it describes?
- When you last changed a customer-facing process, who updated the related articles, and when?
- Do searches return more than one article describing different versions of the same process?
- If an AI assistant answered from your knowledge base today, which answers would be wrong?

## What good looks like

Every published article has an owner and a review date. Process changes include a knowledge step, so affected articles are updated or retired before or at go-live. Updates replace old versions rather than sitting beside them. Search returns one current answer per question. Feedback and contact data highlight articles that need attention, and the knowledge base is trusted enough that agents and customers use it first.

## Where Mellorca fits

Mellorca helps businesses connect process change to knowledge maintenance, set up ownership and review cycles in their existing platforms, and prepare knowledge bases for AI assistants through [business automation and AI workflows](/services/business-automation-ai-workflows/). Related reading sits under our [AI and automation](/topics/ai-and-automation/) topic, including [how to move operational knowledge out of people's heads](/insights/how-to-move-operational-knowledge-out-of-peoples-heads/).

## Practical next actions

1. Export your published articles with last-updated date, views and owner, and sort by age.
2. Assign an owner to every article, based on the process it describes.
3. Retire or archive articles about products, systems and processes that no longer exist.
4. Set a review or expiry date on every published article.
5. Add a "which articles does this affect?" step to your change process.
6. Agree that process updates create a new version of the existing article, not a new article.

## Common questions

### Should we delete old articles or archive them?

Archiving is usually safer. It removes the article from search while keeping the history, which helps when someone needs to know what guidance applied at an earlier date.

### How often should articles be reviewed?

It depends on how often the subject changes. System steps and pricing may need quarterly review, while stable policies can run for a year. The owner should set the date when publishing.

### Who should own an article, the writer or the process owner?

The process owner. Writers can draft and edit, but the person accountable for the process knows when it changes and should confirm that the article still describes it.

*Method note: the service provider scenario is illustrative and not drawn from a specific client. Lifecycle features are described from one vendor's documentation, and other knowledge platforms offer comparable features under different names.*
