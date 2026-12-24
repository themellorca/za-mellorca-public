---
hub: insights
record_id: INS-324
slug: how-to-redesign-handoffs-without-reorganising-the-company
title: How to Redesign Handoffs Without Reorganising the Company
description: Restructuring is slow and disruptive, and it rarely fixes the gaps between teams. A practical way to redesign the interface between two existing teams instead, using agreements, shared runbooks and a few system changes.
lead: Restructuring is slow and disruptive, and it rarely fixes the gaps between teams. A practical way to redesign the interface between two existing teams instead, using agreements, shared runbooks and a few system changes.
category: Workflow Design
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Workflow Design
sources:
  - OPS02-BP06 Responsibilities between teams are predefined or negotiated - Operational Excellence Pillar | https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_ops_model_def_neg_team_agreements.html
  - Key concepts and practices for applying a Team Topologies approach to team-of-teams org design — Team Topologies - Organizing for fast flow | https://teamtopologies.com/key-concepts
  - 2. Solve a whole problem for users | https://www.gov.uk/service-manual/service-standard/point-2-solve-a-whole-problem
related:
  - How to See Work That Is Stuck Between Teams | /insights/how-to-see-work-that-is-stuck-between-teams/
  - How to Design a Workflow Around Outcomes Instead of Departments | /insights/how-to-design-a-workflow-around-outcomes-instead-of-departments/
  - How to Create a Single View of Work in Progress | /insights/how-to-create-a-single-view-of-work-in-progress/
summary: Restructuring is slow and disruptive, and it rarely fixes the gaps between teams. A practical way to redesign the interface between two existing teams instead, using agreements, shared runbooks and a few system changes.
layout: plain
---
You can redesign a broken handoff without reorganising the company by treating it as an interface between two teams that stay where they are: agree in writing what passes across, in what condition, with what response time and through which channel, then change the systems so the agreement is the easiest path. Restructuring moves the boundary somewhere else. Redesigning the interface fixes the boundary you already have.

The urge to reorganise usually arrives after a run of painful failures. Sales promised a delivery date that operations could not meet. Finance invoiced before the job was signed off. Support kept reopening tickets because the technical team closed them too early. The obvious answer looks structural: put sales under operations, merge support into the technical team, appoint a new coordinator. Those moves are expensive, unsettling and slow, and they often recreate the same gap one level down, because the work still has to pass from one set of people to another.

## Why the boundary is rarely the problem

Every business has boundaries between teams. They exist because different work needs different skills and focus. Team Topologies, a widely used model of team design, makes the point that team capacity is limited and that overloaded teams make poor decisions and move slowly. Merging two teams to remove a handoff can simply create one larger, more overloaded team with the same internal handoff hidden inside it.

What Team Topologies emphasises instead is [how teams interact](https://teamtopologies.com/key-concepts). It describes three modes: close, time-boxed collaboration to work something out together; one team providing something "as a service" that another consumes with minimal interaction; and facilitating, where one team helps another remove obstacles. Many broken handoffs are simply an interaction that nobody chose. Sales and operations behave as if they are collaborating closely on every order, when what operations needs is a well-defined request it can accept or reject.

## Step one: describe the interface as it works today

Pick one handoff that causes repeated trouble. Get one person from each side in a room with a dozen recent examples, both good and bad. For each, trace what was sent, how, when it was picked up, what was missing and what happened next. You are looking for the practical facts: which fields were blank, which channel was used, how long the item sat before anyone noticed it.

Our article on [finding which handoffs are slowing your work down](/insights/how-to-find-which-handoffs-are-slowing-your-work-down/) explains how to pick the right one when several are causing pain.

## Step two: write a handoff agreement

The AWS Well-Architected guidance on [responsibilities between teams](https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_ops_model_def_neg_team_agreements.html) recommends defined or negotiated agreements describing how teams work with and support each other, including response times and service expectations, with communication channels documented. It describes the anti-patterns precisely: two teams troubleshooting the same problem independently, and a request from one team stuck in another's backlog with no agreed response time.

A handoff agreement for a small business fits on one page:

- **What is handed over:** for example, a signed order ready for scheduling.
- **Definition of ready:** the information and documents that must be present before the receiving team accepts it.
- **Channel:** the single place handovers arrive, such as a status in the CRM or a queue in the job system, never personal email.
- **Response time:** how quickly the receiving team acknowledges and accepts or returns the item.
- **Return route:** what happens when an item is not ready, and how quickly the sending team fixes it.
- **Exceptions:** who decides when something does not fit, such as a rush job or a non-standard product.
- **Review date:** when both sides will look at how the agreement is working.

AWS also suggests that where a process is shared between two teams, they write a runbook on how they will work together. For a handoff, that means a short shared procedure for the awkward cases: what to do when the client changes scope after handover, or when the receiving team discovers the job was mis-sold.

## Step three: change the system, not just the document

An agreement that relies on memory decays within weeks. Make the system carry it:

- Add the "definition of ready" as required fields before the status can change to handed over.
- Create a visible queue for incoming handovers with the age of each item showing.
- Add a "returned" status with a reason, so rejected items are counted rather than argued about.
- Send the sending team a simple weekly count of items accepted first time versus returned.

The detail of designing one handoff record is covered in our guide to [designing a handoff that cannot depend on memory](/insights/how-to-design-a-handoff-that-cannot-depend-on-memory/). The point here is that none of these changes needs a new organisation chart.

## Step four: keep the customer's whole journey in view

A redesign can make one interface tidy while making the customer's experience worse, for example by adding a step that delays every order. The GOV.UK Service Standard asks teams to [solve a whole problem](https://www.gov.uk/service-manual/service-standard/point-2-solve-a-whole-problem) for users, to understand how their part fits into a wider journey, and to take responsibility for agreeing that journey with the teams responsible for other parts of it. Users, it says, should not need to understand how the organisation is structured. Check every change against the customer's journey from enquiry to delivery, not just against the two teams' convenience.

## When restructuring really is the answer

Sometimes it is. If two teams are constantly collaborating closely on the same work, if the handoff is so frequent that it dominates both teams' days, or if no agreement can be reached because nobody has authority over the outcome, a structural change may be justified. Try the interface redesign first, for six to eight weeks. If it works, you have saved a reorganisation. If it does not, you will understand precisely what the restructure must solve.

Our [integration and disconnected systems topic](/topics/integration-and-disconnected-systems/) covers the system side of joining teams' work together, and our [digital operations improvement service](/services/digital-operations-improvement/) can facilitate the redesign of a specific handoff with both teams in the room.

## Practical next actions

1. Choose the one handoff between two teams that causes the most rework or customer complaints.
2. Review a dozen recent examples with one person from each side and record what was missing or delayed.
3. Write a one-page handoff agreement covering what is handed over, the definition of ready, channel, response time, return route and exceptions.
4. Configure the shared system so the definition of ready is enforced and incoming items, ages and returns are visible.
5. Check the redesigned handoff against the customer's full journey to make sure it does not add delay.
6. Review the agreement after six to eight weeks using the first-time acceptance rate before considering any restructure.

## Common questions

### Who should own a handoff between two teams?

Both teams own their side: the sender owns getting the work ready, and the receiver owns accepting or returning it within the agreed time. Someone with authority over both teams should own the agreement itself and settle disputes about it.

### Isn't a handoff agreement just more bureaucracy?

Not if it replaces arguments, chasing and rework. A one-page agreement that the system enforces usually removes more effort than it adds, because items stop bouncing between teams without anyone knowing why.

### How do we know if the redesign has worked?

Track how many handovers are accepted first time, how long items wait before acceptance and how many are returned, compared with before. Also check whether the related customer complaints or delays have fallen.
