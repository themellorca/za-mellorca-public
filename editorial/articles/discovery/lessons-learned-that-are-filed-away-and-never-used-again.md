---
hub: discovery
record_id: DISC-421
slug: lessons-learned-that-are-filed-away-and-never-used-again
title: Lessons learned that are filed away and never used again
description: Every project ends with a lessons-learned session and a document. The next project repeats the same mistakes because nobody reads it. How to turn lessons into changed checklists.
lead: Every project ends with a lessons-learned session and a document. The next project repeats the same mistakes because nobody reads it. How to turn lessons into changed checklists.
category: Project, Delivery & Change Operations
published_date: 2026-12-28
updated_date: 2026-12-28
eyebrow: Project, Delivery & Change Operations
problem_domain: Project, Delivery & Change Operations
problem_owner: PMO lead or head of delivery
budget_owner: COO or CIO
sources:
  - U.S. GAO - NASA: Better Mechanisms Needed for Sharing Lessons Learned | https://www.gao.gov/products/gao-02-195
  - Major programmes – what are we learning? - NAO insight | https://www.nao.org.uk/insights/major-programmes-what-are-we-learning/
  - Operational Readiness Reviews (ORR) - Operational Readiness Reviews (ORR) | https://docs.aws.amazon.com/wellarchitected/latest/operational-readiness-reviews/wa-operational-readiness-reviews.html
related:
  - Project dependencies that are discussed every week but owned by nobody | /discovery/project-dependencies-discussed-every-week-but-owned-by-nobody/
  - Project risks that stay open for months with no measurable mitigation | /discovery/project-risks-that-stay-open-for-months-with-no-measurable-mitigation/
  - Change requests approved without checking what they move downstream | /discovery/change-requests-approved-without-checking-what-they-move-downstream/
summary: Every project ends with a lessons-learned session and a document. The next project repeats the same mistakes because nobody reads it. How to turn lessons into changed checklists.
layout: plain
---
A professional services firm in Johannesburg has a shared folder called Lessons Learned. It contains eleven documents from eleven projects over five years. Four of them mention that the business underestimated the time its own staff would need for testing. Three mention that data clean-up started too late. Two mention that the supplier's project manager changed halfway through. When a new project to replace the firm's practice management system started this year, its plan allowed two weeks for staff testing and scheduled data clean-up for the month before go-live. Nobody on the new team had opened the folder.

## The problem in plain language

Lessons are collected at the end of a project, written up and stored. They are not fed into anything that the next project uses: templates, checklists, estimates, contracts or approval criteria. Because using them depends on someone choosing to search an archive at the busiest point of a new project, they are rarely used. The business pays for the same mistakes repeatedly while believing it has a learning process.

The symptoms are lessons documents that repeat the same points from project to project, new project plans that ignore known problems, and a lessons session treated as a closing ritual rather than an input to anything.

## What delivery leaders are actually trying to solve

People search for "lessons learned not being used", "how to make lessons learned actionable" or "lessons learned process that works". What they want is a way for the experience of past projects to change how the next project is planned and run, without relying on people's memory or goodwill.

## Evidence that storing lessons is not enough

The gap between collecting lessons and applying them is well documented. In a review of NASA, the US Government Accountability Office reported in [Better Mechanisms Needed for Sharing Lessons Learned](https://www.gao.gov/products/gao-02-195) that the agency had an agency-wide lessons learned system that managers were required to review, along with training and programme reviews, yet there was no assurance that lessons were being applied to future missions. GAO found that project managers did not routinely identify, collect or share lessons, citing lack of time and a perceived intolerance for mistakes.

The UK National Audit Office makes a similar point in [Major programmes: what are we learning?](https://www.nao.org.uk/insights/major-programmes-what-are-we-learning/), which notes real progress in some areas but finds that familiar problems continue to recur, including optimistic estimates and warning signs that are missed or not challenged.

Organisations that do apply lessons tend to build them into something people must use. AWS describes in its paper on [Operational Readiness Reviews](https://docs.aws.amazon.com/wellarchitected/latest/operational-readiness-reviews/wa-operational-readiness-reviews.html) how it distils learning from its own incident reviews into curated checklist questions that teams work through before and after launch, so that known risks found in one service are prevented in others. The lesson is not stored for reference; it becomes a question in a review that every team completes.

## Who owns the problem and why it becomes urgent

The PMO lead or head of delivery owns the process, and the sponsors of future projects own whether it is applied. Programme growth is the usual trigger. While a business runs one project at a time with the same team, lessons survive in people's heads. When it starts running several projects with different teams, or when the experienced people leave, the lessons disappear unless they have been built into the way projects are run.

## The economic consequence

Every repeated mistake costs roughly what it cost the first time: the overrun on testing, the delayed go-live because of late data clean-up, the extra consultant days to recover from a supplier change. The cost of the lessons session itself is also wasted, since several senior people spend half a day producing a document that changes nothing. Over time, staff stop taking lessons seriously, which makes the problem harder to fix.

## The root cause

The first cause is that lessons are written as observations rather than as changes. "Testing took longer than expected" is an observation. "Allow at least four weeks of business testing for a core system, and confirm tester availability with line managers before plan approval" is a change that can be put into a template.

The second cause is that nobody owns turning lessons into changes. The project team disbands at closure, so the lessons have no one to act on them. The broader issue of knowledge held in documents and heads is covered in [how to move operational knowledge out of people's heads](/insights/how-to-move-operational-knowledge-out-of-peoples-heads/).

The third cause is that the tools new projects use are not updated. Project templates, estimating guides, supplier contract clauses and approval checklists stay the same, so each new project starts from the same assumptions. The same pattern appears in [why teams recreate the same project setup for every client](/patterns/why-teams-recreate-the-same-project-setup-for-every-client/).

## A practical intervention

Write lessons as proposed changes. At the end of each project, express every lesson as a change to a specific artefact: the plan template, the estimating guide, the go-live checklist, the supplier contract template, or the approval criteria.

Name an owner for each artefact. One person owns the plan template, one owns the checklist, one owns the contract template. Proposed changes go to them with a date.

Review recurring lessons. Every six months, read the lessons from all projects together and identify the points that recur. Recurring lessons are the most valuable, because they show where the process itself is weak.

Build lessons into approval. Add a question to project approval: which lessons from previous projects apply here, and how has the plan addressed them? Make the answer part of the sponsor's sign-off.

Turn lessons into checklist questions. Following the readiness review approach, add a question to the go-live or phase-gate checklist for each significant lesson, so that every project must answer it.

## Diagnostic questions

- When was your project template last changed because of a lesson from a previous project?
- Which lessons appear in more than one project's lessons document?
- Who is responsible for acting on lessons after a project closes?
- Does project approval ask which past lessons apply to the new project?
- Could a new project manager find the three most important lessons for their type of project in under ten minutes?

## What good looks like

Lessons are written as changes to named artefacts. Each artefact has an owner who updates it. Recurring lessons are reviewed twice a year and drive process changes. Go-live and phase-gate checklists contain questions that come from past failures. New projects start from templates that already reflect what the business has learned, and the lessons folder becomes a record of why the templates look the way they do.

## Where Mellorca fits

Mellorca helps businesses turn project experience into updated templates, checklists and approval criteria, and set up ownership so the changes stick, through [digital operations improvement](/services/digital-operations-improvement/). Related reading on keeping knowledge available when people move on sits under our [resilience and key person risk](/topics/resilience-and-key-person-risk/) topic.

## Practical next actions

1. Gather the lessons documents from your last five to ten projects.
2. List the lessons that appear more than once.
3. Rewrite each recurring lesson as a change to a specific template, checklist or contract clause.
4. Name an owner for each of those artefacts and agree a date for the change.
5. Add a question about applicable past lessons to your project approval form.
6. Add a checklist question for each significant lesson to your go-live or phase-gate review.

## Common questions

### Should we stop holding lessons-learned sessions?

No, but change what they produce. The output should be a list of proposed changes to named artefacts, each with an owner, rather than a document of observations.

### How do we get people to be honest about mistakes?

Focus the session on what the process should change, not on who made the error. GAO's review of NASA found that a perceived intolerance for mistakes was one reason lessons were not shared.

### Is a lessons database worth buying?

Only after the habit of turning lessons into changes exists. A database makes lessons easier to search, but searching is not the main problem; applying them is.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. Findings on lessons not being applied come from a GAO review of NASA and an NAO commentary on UK major programmes; the checklist approach comes from AWS documentation on operational readiness reviews. All are cited for principles that apply to smaller organisations. No cost figures are claimed.*
