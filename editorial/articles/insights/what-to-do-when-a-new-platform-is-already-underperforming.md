---
hub: insights
record_id: INS-371
slug: what-to-do-when-a-new-platform-is-already-underperforming
title: What to Do When a New Platform Is Already Underperforming
description: A live platform that disappoints usually has fixable causes. Measure the shortfall, find where work stalls and fix the biggest causes before replacing anything.
lead: A live platform that disappoints usually has fixable causes. Measure the shortfall, find where work stalls and fix the biggest causes before replacing anything.
category: Systems Implementation
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Systems Implementation
sources:
  - How to set performance metrics for your service | https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service
  - Base the implementation lifecycle on processes - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/process-focused-solution-implementation-lifecycle
  - Plan your support operations to provide effective support - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/transition-to-support-operations
related:
  - How to Measure System Adoption | /insights/how-to-measure-system-adoption/
  - What to Test Before a New System Goes Live | /insights/what-to-test-before-a-new-system-goes-live/
  - How to Measure Whether a New System Is Actually Adopted | /insights/how-to-measure-whether-a-new-system-is-actually-adopted/
summary: A live platform that disappoints usually has fixable causes. Measure the shortfall, find where work stalls and fix the biggest causes before replacing anything.
layout: plain
---
When a new platform is live but underperforming, resist the two instinctive responses: blaming the software and buying something else, or blaming the users and running more training. First establish what "underperforming" means in numbers, then find out where in the work the shortfall happens, and only then decide whether the fix is configuration, process, data, skills or, rarely, the platform itself. Most underperformance after go-live comes from a handful of specific, fixable causes.

This article is for the situation where the system is already in daily use. The project is closed or nearly closed, the implementation partner has moved on, and the people running the business are saying some version of "the new system is slower than the old one" or "we are not getting what we paid for". That is a different problem from a project still in flight and going wrong, which needs triage and a scope reset rather than diagnosis of a live operation.

## Step one: define the shortfall

"Underperforming" is a feeling until it is a number. Go back to why the platform was bought. Was it meant to cut quote turnaround from two days to four hours, reduce month-end close from ten working days to five, or end the double-capture of orders? If those targets were never written down, write them now, with the business owner.

The UK government's guidance on [setting performance metrics](https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service) is a helpful model. It recommends choosing a small number of measures that answer whether the service is working, establishing a baseline of current performance across all channels, and drawing on several data sources rather than one, such as user feedback, call centre data and financial information alongside system data. It also notes that for a new service, the performance of the legacy system can inform the baseline. If you still have the old system's figures, use them; if not, a week of manual sampling is better than nothing.

Segment the numbers. An average can hide the fact that one branch is fine and another is struggling, or that new customers flow smoothly while repeat orders are a mess. The GOV.UK guidance makes the same point about averages hiding differences in behaviour.

## Step two: find where the shortfall happens

Walk one real transaction through the platform from start to finish, with the people who do the work, and time each step. Do it for a simple case and a difficult one. You are looking for the places where work stops, loops back or leaves the system.

Microsoft's Dynamics 365 guidance on [basing the implementation lifecycle on processes](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/process-focused-solution-implementation-lifecycle) recommends exactly this after go-live: reproduce and investigate reported issues by following the standard process flow and steps, and discuss them in the process language users understand. Issues that sound like "the system is slow" often turn out, on a walk-through, to be "the approval sits with one manager who checks it twice a day".

## Step three: sort the causes

Most post-launch underperformance falls into one of six categories. Sorting the evidence into them tells you who needs to act.

- **Configuration gaps:** the platform can do what is needed but was set up for a simpler version of the work. Missing default values, approval rules that route everything to one person, and fields made mandatory that nobody can fill in at the point of capture are common examples.
- **Process mismatch:** the steps people follow do not match the steps the platform expects, so they work around it. Look for side spreadsheets, printed lists and email chains running alongside the system. Our article on [why repeated workarounds are a warning sign](/insights/why-repeated-workarounds-are-a-warning-sign/) explains how to read them.
- **Data quality:** migrated records with missing codes, duplicate customers or wrong prices cause errors and rework that look like system failures.
- **Skills and confidence:** people trained on a demonstration environment weeks before go-live have forgotten, or were never shown the exceptions they now face daily.
- **Integration and performance:** slow screens, failed syncs or delayed updates between systems. These are real technical problems, and they need evidence such as times, error messages and volumes, not anecdotes.
- **Genuine platform limits:** the software cannot do something the business needs. This is less common than it first appears, and it is the only category where replacing or extending the platform is the right discussion.

## Step four: check that someone owns the system now

Many platforms underperform simply because nobody is responsible for improving them. The project team has gone; the support desk logs tickets but does not change anything; the business owner assumes IT is handling it. Microsoft's guidance on [planning support operations](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/transition-to-support-operations) says that new requirements keep arising after go-live, from deferred features, changes in connected systems, regulatory changes and supplier updates, and that you need a clear process for reviewing, prioritising and approving them. It also warns that support staff who had little exposure to the system during the build tend to rely more on partner consultants.

If there is no named owner with time and authority to make changes, appoint one before doing anything else. Our article on [why technology implementations fail after go-live](/insights/why-technology-implementations-fail-after-go-live/) covers the ownership problem in depth.

## Step five: fix in small, measured steps

Pick the two or three causes with the biggest effect on the measures you defined, fix them, and measure again after two to four weeks. Avoid a second big project. A list of thirty improvements delivered together makes it impossible to tell which ones helped, and repeats the risks of the original launch.

Keep a short log for each change: what was changed, why, the measure it should move, and the result. After two or three cycles, the business usually has a clear view of whether the platform is now doing its job or whether a genuine limit remains.

## When replacement is the right answer

Occasionally the evidence does point to the platform. The signs are specific: core processes that cannot be configured without heavy custom development, a supplier roadmap moving away from your needs, or costs that grow faster than the business. Even then, a structured diagnosis is not wasted. It gives you the requirements and measures you will need for the next selection, and it stops you from repeating the same configuration and process mistakes on a new platform.

## A worked example

A Gauteng distribution business went live on a new CRM and quoting tool in April. By July, sales managers said quoting was slower than before. Measuring 40 recent quotes showed the median turnaround had risen from one day to two and a half. A walk-through found that most of the delay sat in two places: every quote with a discount, however small, waited for the sales director's approval, and product prices for one supplier range had migrated without their current increases, so quotes were routinely corrected by hand. Changing the approval rule to apply only to discounts above 7.5 percent and fixing the price list brought the median back under one day within a month. No new software was needed.

## Practical next actions

1. Write down the three or four outcomes the platform was meant to improve, with a baseline figure for each from the old way of working or a short manual sample.
2. Walk a simple and a difficult real transaction through the platform with the people who do the work, timing each step and noting every workaround.
3. Sort what you find into configuration, process, data, skills, integration and genuine platform limits, and name who is responsible for each.
4. Appoint a single owner for the platform with time and authority to approve changes, if there is not one already.
5. Fix the two or three causes with the largest effect, then measure again after two to four weeks before deciding on further changes.

Our [digital operations improvement](/services/digital-operations-improvement/) service runs this kind of diagnosis, and the [systems strategy and growth](/topics/systems-strategy-and-growth/) topic page gathers related guidance.

## Common questions

### How soon after go-live should we judge whether a platform is underperforming?

Give it long enough to run a full business cycle, such as a month-end, but do not wait months before measuring. Starting the baseline and walk-throughs in the first few weeks means problems are found while the project team and partner are still close at hand.

### Is more training usually the answer?

Sometimes, but only for the skills and confidence category. If the walk-through shows configuration gaps, process mismatches or poor data, training people to work around them leaves the underlying cause in place.

### Should we go back to the implementation partner?

Often yes, for configuration and integration issues, but bring evidence: the measures, the walk-through findings and specific examples. A clear, evidenced list of problems leads to faster and fairer conversations than a general complaint that the system is not working.
