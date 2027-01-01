---
hub: moments
record_id: STORY-ANGLE-000333
slug: when-capability-building-starts-with-removing-repetition
title: When Capability Building Starts With Removing Repetition
description: Training budgets and development plans assume people have time to learn. In many admin teams they do not, because repetitive work fills the week. Why removing repetition is often the first step in growing capability.
lead: Training budgets and development plans assume people have time to learn. In many admin teams they do not, because repetitive work fills the week. Why removing repetition is often the first step in growing capability.
category: Learning and Growth
published_date: 2027-01-01
updated_date: 2027-01-01
eyebrow: Learning and Growth
thematic_domain: learning_capability_and_growth
human_situation: An accounts clerk is booked onto a reporting course but cannot attend the sessions or practise afterwards, because their week is filled with copying remittances, chasing statements and re-keying invoices.
human_dividend: Time and optionality: removing repetitive tasks first gives the clerk regular hours to learn and practise, so training turns into new capability and new choices about their role.
trade_off: Automation needs setup and upkeep; some repetitive work is a useful way to learn the basics; freed time can be absorbed by more of the same work; staff may worry about job security.
epistemic_state: HYPOTHESISED: reasoned from site reliability engineering practice on toil, vendor automation documentation and workplace control guidance, not from measured outcomes in South African businesses; the worked example is illustrative.
sources:
  - Google SRE - What is Toil in SRE: Understanding Its Impact | https://sre.google/sre-book/eliminating-toil/
  - Overview of cloud flows - Power Automate | https://learn.microsoft.com/en-us/power-automate/overview-cloud
  - Management Standards - Control - HSE | https://www.hse.gov.uk/stress/standards/control.htm
related:
  - When Professional Development Budgets Go Unused | /moments/when-professional-development-budgets-go-unused/
  - Why Skills Shortages Are Partly a Workflow Problem | /moments/why-skills-shortages-are-partly-a-workflow-problem/
  - Why Reflection Needs Slack in the Week | /moments/why-reflection-needs-slack-in-the-week/
summary: Training budgets and development plans assume people have time to learn. In many admin teams they do not, because repetitive work fills the week. Why removing repetition is often the first step in growing capability.
layout: plain
---
The accounts clerk has been booked onto a short course in financial reporting. The owner paid for it gladly, hoping the clerk could take over the monthly management pack. Three weeks in, the clerk has missed two sessions and has not opened the exercises. It is not a lack of interest. Every hour of the working week is already spoken for by remittances, statements and invoices that arrive the same way, every day, and must be handled the same way.

This piece argues that in many small teams, capability building has to start by taking work away, not adding courses. It is a hypothesis drawn from engineering practice and workplace guidance, not a study of particular businesses.

## Training on top of a full week

Development plans often assume spare capacity that does not exist. People are expected to learn in the gaps, but repetitive admin leaves no gaps. The result is courses that are started and not finished, or finished and never applied. The owner concludes that training does not work. The clerk concludes that they are not cut out for more senior work. Neither conclusion is fair.

An illustrative example, not a real case: a wholesale food distributor in Bloemfontein with a two-person accounts team. Each day the clerk copies payment details from bank notifications into the accounting system, matches them to invoices and emails statements to customers who ask. Each task is small. Together they fill the day. The pattern of having no time to learn is described in [the employee who never has time to learn](/moments/the-employee-who-never-has-time-to-learn/).

## The human tax: optionality

The cost is optionality. The clerk could grow into analysis, reporting or supervision, but the route is blocked by volume rather than ability. Over time, staying in the same role becomes a default rather than a choice. Talent that could have developed stays hidden behind routine, as explored in [why repetitive work hides real talent](/moments/why-repetitive-work-hides-real-talent/).

Engineers have a name for this kind of work. Google's site reliability engineering book defines [toil](https://sre.google/sre-book/eliminating-toil/) as work that is manual, repetitive, automatable, reactive, without lasting value and growing in step with the business. The book sets a goal of keeping toil below half of each engineer's time, and observes that too little project work slows career progress. Office admin is not the same as running production systems, but the shape is familiar.

## Why repetition persists

- **Each task is small.** No single task seems worth fixing, so the total is never questioned.
- **It is reliable.** The manual way works, and changing it feels risky.
- **No one has time to fix it.** The people doing the work are too busy doing it to redesign it.
- **It grows quietly.** As customers increase, the work increases with them, without anyone deciding it should.

## The human dividend: time and optionality

The dividend is time that can be used for learning, and the options that learning opens. If two of the clerk's daily tasks are automated, the hours that return can be protected for the course and for practice on real reports. Training then has somewhere to land. The [HSE control standard](https://www.hse.gov.uk/stress/standards/control.htm) describes good practice as supporting staff to learn new skills and promoting skill development. Freeing time is a practical form of that support.

## What could realistically change

Start by listing repetitive tasks and estimating the time each takes per week. Pick the ones that follow fixed rules. Many can be handled by tools the business already has. The [Power Automate overview of cloud flows](https://learn.microsoft.com/en-us/power-automate/overview-cloud) describes automations triggered by events such as an email arriving, started by a button, or run on a schedule. A flow that saves remittance emails to a folder and notifies the clerk, or that sends statements on a schedule, removes some of the daily load. Other changes are not about software at all, such as agreeing a single format for supplier remittances.

The essential step is to decide in advance what the freed time is for, and to protect it in the calendar. Otherwise it disappears into more of the same. Our notes on [AI and automation](/topics/ai-and-automation/) discuss where automation helps and where it does not, and [business automation](/services/business-automation/) is where we help teams remove rule-based admin.

## Practical next actions

1. **Track a typical week.** Ask the team to note repetitive tasks and roughly how long each takes.
2. **Pick two to remove.** Choose rule-based tasks with the most time and the least judgement.
3. **Decide what the time is for.** Agree in writing which learning or new work will use the freed hours.
4. **Protect the hours.** Block regular learning time in the calendar and treat it as real work.
5. **Then invest in training.** Book courses once there is capacity to attend and apply them.

## Common questions

### Does this mean we should automate everything repetitive?

No. Some repetition helps new staff learn the basics, and some tasks cost more to automate than they save. The aim is to remove enough repetition to make room for growth.

### Will staff worry that automation threatens their jobs?

Some may. Being clear from the start that freed time is for learning and new responsibilities, and following through, helps build trust.

### How do we stop freed time being swallowed by more admin?

Decide in advance what it is for and put it in the calendar. Review monthly whether the time is being used as agreed.

## The business outcome

Training money is spent more effectively because people can attend and apply what they learn. The business develops internal capability, such as reporting or analysis, without hiring. Admin also scales better, because automated tasks do not grow in time cost as customer numbers rise.

## The human dividend in practice

For the clerk in the example, the change might begin with two automated tasks and a protected Thursday afternoon. Within a few months they are preparing a draft management pack with support. They have not been told to work harder. They have been given the room to grow.

## The trade-offs

- **Setup and upkeep.** Automations take time to build and break when systems change.
- **Lost learning by doing.** Removing all routine work can remove a way of understanding the basics.
- **Time creep.** Without protection, freed time is easily filled with more routine work.
- **Job anxiety.** Staff may read automation as a threat unless intentions are clear.

## Why it matters

Many small businesses want to grow their people and assume training is the answer. Often the first answer is subtraction. Removing repetition gives learning somewhere to happen.
