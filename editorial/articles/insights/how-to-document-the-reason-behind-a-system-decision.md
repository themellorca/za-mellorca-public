---
hub: insights
record_id: INS-340
slug: how-to-document-the-reason-behind-a-system-decision
title: How to Document the Reason Behind a System Decision
description: A short, dated decision record stops future owners undoing choices they do not understand. Which decisions need one, the fields to capture, and how to keep the log honest.
lead: A short, dated decision record stops future owners undoing choices they do not understand. Which decisions need one, the fields to capture, and how to keep the log honest.
category: Process Documentation
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Process Documentation
sources:
  - Maintain an architecture decision record (ADR) - Microsoft Azure Well-Architected Framework | https://learn.microsoft.com/en-us/azure/well-architected/architect-role/architecture-decision-record
  - Architectural decision record process - AWS Prescriptive Guidance | https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/adr-process.html
related:
  - When a Checklist Is Better Than an SOP | /insights/when-a-checklist-is-better-than-an-sop-for-routine-business-tasks/
  - How to Document a Workflow People Will Actually Follow | /insights/writing-down-a-workflow-so-that-it-gets-used/
  - What a System Runbook Should Contain | /insights/what-a-system-runbook-should-contain/
summary: A short, dated decision record stops future owners undoing choices they do not understand. Which decisions need one, the fields to capture, and how to keep the log honest.
layout: plain
---
To document the reason behind a system decision, write a short, dated record at the moment the decision is made that states the problem, the options you considered, what you chose, what you gave up and how confident you were. Keep every record in one shared log, never rewrite an accepted one, and when the decision changes, add a new record that points back to the old. That is the whole method. The rest of this article explains which decisions deserve a record, what each field should say, and how to make the habit stick in a business without an IT department.

Most businesses keep some record of *what* their systems do. Very few keep a record of *why* they were set up that way. The why is the part that gets lost first, because it lives in a meeting, an email thread or one person's memory, and it is the part a future owner needs most when they are deciding whether something can safely change.

## Why the reason disappears

Consider a Cape Town distributor whose accounting system only receives sales data from its online store once a night. A new financial manager sees this, assumes it is an oversight, and asks the integration developer to switch to real-time posting. Within a week, stock counts are wrong and the bank reconciliation is a mess. The nightly run had been chosen deliberately, three years earlier, because the store's discount rules created temporary order states that the accounting system could not handle. Nobody wrote that down. The person who knew had left.

This pattern is common. A decision that looks strange without its context looks sensible with it. When the context is missing, people either leave the oddity alone forever, afraid to touch it, or change it and rediscover the original problem the hard way. Microsoft's Azure Well-Architected guidance on keeping an [architecture decision record](https://learn.microsoft.com/en-us/azure/well-architected/architect-role/architecture-decision-record) puts it plainly: a decision that is made but never recorded will likely be forgotten, which leads to repeated debates or later changes that unknowingly contradict the original intent.

## What a decision record is

Software teams have a name for this practice: the architecture decision record, usually shortened to ADR. The term sounds technical, but the idea suits any business that runs on configured software. AWS Prescriptive Guidance on the [ADR process](https://docs.aws.amazon.com/prescriptive-guidance/latest/architectural-decision-records/adr-process.html) describes each record as covering the decision, its context and its consequences, with the collection of records forming a decision log. It notes that the most valuable part is the focus on the reason rather than the implementation, because understanding why makes it easier for others to accept the decision and harder for someone who was not involved to overrule it casually later.

A decision record is not a design document, a user guide or meeting minutes. It is a single page, often less, about a single choice. Microsoft advises keeping records short, assertive and factual, and linking to supporting material rather than pasting it in, so that the decision stands on its own.

## Which decisions deserve a record

Recording everything is a fast way to record nothing, because the log becomes too long to read. Microsoft's guidance limits records to choices that affect the system's structure, its key qualities, or are difficult to reverse. For a small or mid-sized business, that translates into decisions such as these:

- **Which system is the master for a type of data**, for example whether customer details are owned by the CRM or the accounting package.
- **How and how often systems exchange data**, such as nightly batches versus real-time syncs, or one-way versus two-way.
- **Choices made to satisfy a rule or obligation**, such as keeping invoice numbering sequential for tax purposes, or restricting who can see employee records because of privacy obligations.
- **Deliberate workarounds**, where you chose not to use a feature, or to use it in an unusual way, because of a known limitation.
- **Supplier and platform choices**, including the options you rejected and why.
- **Anything that would be expensive or disruptive to undo**, like a chart of accounts structure or a product coding scheme.

A useful test: if a sensible new manager might look at this in two years and think "why on earth is it done like that?", it needs a record.

## What each record should say

Use the same short template every time. Consistency matters more than elegance, because it lets people skim the log. Microsoft suggests a problem statement with context, the options considered, the outcome with its trade-offs, the confidence level, and a status. A practical version for business systems looks like this:

1. **Title and number:** a plain sentence such as "Store orders post to accounting once nightly, not in real time".
2. **Date, author and the people consulted.**
3. **Status:** proposed, accepted, rejected or superseded.
4. **Context:** the problem, the constraint or the trigger. Include facts that were true at the time, such as volumes, supplier limitations, costs or regulatory requirements.
5. **Options considered:** two or three, including doing nothing, each with one line on why it was or was not chosen.
6. **Decision:** what was chosen, in one or two sentences.
7. **Consequences:** what this makes easier, what it makes harder, and what the business accepts as a cost. Microsoft warns against hiding consequences, intentionally or by accident.
8. **Confidence and review trigger:** how sure you were, and what change in circumstances should prompt a second look. "Revisit if the store supplier fixes its order status handling" is far more useful than a calendar date.

The confidence field is easy to skip and worth keeping. A decision made quickly, under pressure, with incomplete information, should say so. It tells a future reader that the choice is open to challenge, whereas a carefully tested decision tells them to tread carefully.

## Never edit history; supersede it

Both AWS and Microsoft treat accepted records as fixed. If the decision changes, you write a new record, mark the old one as superseded and link the two. AWS also suggests that a rejected proposal keeps its record, with the reason for rejection, to prevent the same debate starting again next year.

This matters more than it seems. If you simply update the original page, you lose the evidence of what was believed at the time and why the direction shifted. A sequence of short, linked records tells a story that a single edited page cannot: we tried this, it caused that, so we changed to this.

## Where to keep the log

Keep all decision records in one place, alongside the rest of the documentation for the systems they describe. A shared folder with numbered documents works. So does a page in a wiki or a project tool, as long as it is searchable and everyone who changes systems can find it. Avoid scattering records across email and chat, which is exactly the problem you are solving.

Link the decision log to your other system documentation, so that an integration's technical notes point to the decision that shaped it. Our guide to [documenting integrations so someone else can maintain them](/insights/how-to-document-integrations-so-someone-else-can-maintain-them/) covers the technical side; the decision record supplies the reasoning that technical notes usually leave out.

## Make it part of change, not an extra task

The habit only survives if it is tied to something that already happens. The best trigger is change approval. Before a significant change to a system is agreed, ask two questions: is there an existing decision record this change affects, and does this change need a record of its own? AWS describes reviewers using decision records to check whether a proposed change conforms to what was agreed. In a small business, the same check can happen in a five-minute conversation, as long as someone knows to look. Our article on [why uncontrolled configuration changes create operational risk](/insights/why-uncontrolled-configuration-changes-create-operational-risk/) explains how recording the reason fits into wider change control.

If your systems are already in place and nothing is recorded, do not try to reconstruct every past decision. Microsoft suggests starting records for existing systems and back-filling known past decisions where the information is available. Begin with the five or six oddities people ask about most, and write those up while someone who remembers is still around.

Decision records are also a natural output of planning work. When a business maps out its target systems and the order in which to change them, as in a [systems architecture roadmap](/services/digital-systems-architecture-roadmap/), each major choice in that plan should leave a record behind. More reading on how system choices shape growth is gathered on our [systems strategy and growth](/topics/systems-strategy-and-growth/) topic page.

## Practical next actions

1. Create one shared location for decision records and a one-page template with the eight fields above.
2. List the five system setups people most often question or are afraid to change, and write a record for each while someone who remembers is still available.
3. Add a question to your change approval routine: which existing decision records does this affect, and does it need a new one?
4. When a decision changes, write a new record, mark the old one superseded and link them, rather than editing the original.
5. Record rejected options and proposals too, with the reason, so the same debate does not have to be repeated.

## Common questions

### How long should a decision record be?

Usually one page or less. If it needs more, link to the supporting analysis and keep the record itself to the context, options, decision and consequences, so the decision is clear on its own.

### Who should write the record?

The person who proposed or owns the decision, with input from the people consulted. Ownership matters more than authorship: someone should be responsible for keeping the record current and for marking it superseded when things change.

### Is this only for software developers?

No. The practice comes from software architecture, but any business that configures accounting, CRM, stock or integration tools makes decisions of the same kind. The template works just as well for a choice about data ownership or sync frequency as for a choice about code.
