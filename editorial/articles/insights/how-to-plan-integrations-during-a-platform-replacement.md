---
hub: insights
record_id: INS-365
slug: how-to-plan-integrations-during-a-platform-replacement
title: How to Plan Integrations During a Platform Replacement
description: When a core platform is replaced, every connection to it must be found and decided on. A method for listing hidden integrations, choosing rebuild, bridge or retire, and sequencing cutover.
lead: When a core platform is replaced, every connection to it must be found and decided on. A method for listing hidden integrations, choosing rebuild, bridge or retire, and sequencing cutover.
category: Systems Integration
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: Systems Integration
sources:
  - Overcome integration challenges in Dynamics 365 projects - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/integrate-other-solutions-challenges
  - Anti-Corruption Layer Pattern - Azure Architecture Center | https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer
  - Transitional Architecture | https://martinfowler.com/articles/patterns-legacy-displacement/transitional-architecture.html
related:
  - How to integrate a new platform into an existing business | /insights/how-to-integrate-a-new-platform-into-an-existing-business/
  - How to handle failed integrations without losing work | /insights/how-to-handle-failed-integrations-without-losing-the-work-in-flight/
  - How to Keep Old and New Systems in Sync During Transition | /insights/how-to-keep-old-and-new-systems-in-sync-during-transition/
summary: When a core platform is replaced, every connection to it must be found and decided on. A method for listing hidden integrations, choosing rebuild, bridge or retire, and sequencing cutover.
layout: plain
---
Plan integrations for a platform replacement by listing every flow of data into and out of the old platform, including the informal ones, then deciding for each whether it will be rebuilt on the new platform, bridged temporarily, replaced by something else, or retired. Give each flow an owner on both sides, test it with the people who depend on it, and sequence the cutover so no flow is left pointing at a system that has been switched off.

Replacing a core platform, whether it is the accounting package, the ERP, the online store or the CRM, is rarely just a swap. Over the years other systems and people have attached themselves to it. The bank feed, the payroll export, the stock file a key customer collects every night, the spreadsheet that finance refreshes every Monday from a report. The new platform's sales demo will not mention any of these, and the project plan often does not either.

## Find every connection, not just the official ones

Start with an inventory. The formal integrations, such as an API connection to the online store or a bank feed, are usually known. The informal ones are the ones that cause go-live surprises. Look for:

- **Scheduled exports and imports:** files produced or collected on a timer, often by a script nobody remembers writing.
- **Reports feeding other work:** a report exported to Excel and used to load another system, update a price list or prepare a submission.
- **Email-based flows:** invoices or statements sent automatically, or inbound orders parsed from emails.
- **Partner connections:** customers, suppliers, couriers or medical aids that send or collect data in a set format.
- **Direct database access:** a reporting tool or another application reading the old system's tables directly.
- **People as integrations:** someone who re-keys data from one screen to another every day.

Two sources find most of them. Ask every team what they would be unable to do if the old system disappeared overnight. Then ask whoever manages the server or cloud account for scheduled tasks, service accounts and API keys linked to the old platform. Microsoft's guidance on [integration challenges](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/integrate-other-solutions-challenges) warns that people who own or use dependent applications often get involved too late, leading to missed deadlines, scope changes and poor quality, and advises identifying and including all affected applications in the integration design.

## Record what each flow actually does

For every item in the inventory, capture a short entry: what data moves, in which direction, how often, triggered by what, which system is the source of truth for that data, who owns each end, and what happens when it fails. If the existing connections were never written down, this is the moment to do it properly, using the approach in [how to document integrations so someone else can maintain them](/insights/how-to-document-integrations-so-someone-else-can-maintain-them/).

The same Microsoft guidance lists the technical choices each flow needs: synchronous or asynchronous, single record or batch, frequency and direction, message reliability, data volume, time expectations, and error management and retries. Capturing the current answers gives you the requirement for the replacement, and often reveals that a flow assumed to be real-time actually runs nightly and could stay that way.

## Decide the fate of each flow

Each flow gets one of four decisions:

- **Rebuild:** the flow is still needed and will connect to the new platform, often using its native connector or API.
- **Replace:** the need remains, but it is met differently, for example a manual export replaced by a direct feature in the new platform.
- **Bridge:** the flow must keep working during a transition period while some work still runs on the old platform, so a temporary connection or translator is built.
- **Retire:** nobody needs it any more. Confirm this with the people at the receiving end before switching it off.

Write the decision, the owner and the target date against every line. Expect several flows to change ownership: a file that the old vendor produced may now be your responsibility.

## Use a translation layer when old and new must coexist

Where the replacement happens in stages, some systems will need to keep talking to the old platform while others move to the new one. The Azure Architecture Center's [anti-corruption layer pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer) describes placing a translation layer between subsystems that do not share the same meaning, so the new system is not forced to adopt the legacy system's data model or outdated interfaces. It lists staged migrations that need integration between new and legacy systems as a reason to use the pattern, and it asks teams to decide whether the layer is permanent or will be retired once all legacy functionality has moved.

For a small business, that layer may be an integration platform flow, a small script or a middleware service. The point is that translation between old codes and new codes lives in one place, not scattered across every connection. A partner who expects the old order file format can keep receiving it while the data behind it now comes from the new platform.

Martin Fowler's article on [transitional architecture](https://martinfowler.com/articles/patterns-legacy-displacement/transitional-architecture.html) makes the uncomfortable point clearly: some of the work done to let old and new run side by side will be thrown away, and those temporary components must be removed once the target state is reached. Budget for building the bridges and for taking them down. Give every bridge an end date in the plan.

## Test with the people at the other end

Integration tests often pass on the technical side and fail in use. The file arrives, but the customer's system rejects a changed date format. The bank feed connects, but references no longer match invoices, so allocation becomes manual. Test each rebuilt or bridged flow end to end with the owner of the receiving process, using real examples. Microsoft's guidance also recommends separate development and test environments for every connected application, and a business continuity plan for what happens to data and processes if a connected system is unavailable.

## Sequence the cutover

Cutover order matters. Inbound flows into the new platform need to be live before work starts there. Outbound flows from the old platform must be switched off or redirected at the right moment, or partners will receive duplicates or stale data. Draw a simple cutover timeline with every flow on it, the time it switches and who confirms it worked. Where the replacement is staged, the approach in [how to migrate systems in stages](/insights/how-to-migrate-systems-in-stages/) shows how to decide which work moves first.

## A hypothetical example

Consider a hypothetical Gqeberha automotive parts distributor replacing its on-premises ERP. The vendor's plan lists three integrations: the online store, the bank feed and payroll. The inventory workshop finds eleven. Among them are a nightly price file collected by two large workshop customers, a courier booking export, a stock report that the purchasing clerk re-keys into a supplier portal, and a reporting tool reading ERP tables directly. Two are retired, four are rebuilt on the new ERP's API, the supplier portal re-keying is replaced by the supplier's own upload facility, and the two customers' price files are bridged through a small translation script for three months while those customers move to a new format. Each bridge has an end date, and the script is switched off on schedule.

Our [integration and disconnected systems](/topics/integration-and-disconnected-systems/) topic covers related problems, and our [systems implementation and integration service](/services/systems-implementation-integration/) can run the inventory and cutover planning with your team.

## Practical next actions

1. Run an inventory workshop asking each team what would stop if the old platform disappeared, and collect scheduled tasks, service accounts and API keys.
2. Record each flow's data, direction, frequency, trigger, source of truth, owners and failure handling.
3. Decide for every flow whether to rebuild, replace, bridge or retire it, with an owner and target date.
4. Put any translation between old and new data models in one layer, and give every temporary bridge an end date.
5. Test every rebuilt or bridged flow end to end with the owner of the receiving process, using real examples.
6. Draw a cutover timeline showing when each flow switches and who confirms it worked.

## Common questions

### Why do vendors miss so many integrations?

They usually see only the formal connections listed in the requirements. Informal flows such as scheduled exports, report-based workarounds and partner files are known to the people doing the work, which is why an inventory needs input from every team.

### Do we need middleware for a small replacement?

Not always. A translation layer can be as simple as one well-documented script or integration platform flow, as long as the mapping between old and new lives in one place and has an owner.

### How long should temporary bridges stay in place?

Only as long as some work still depends on the old platform or format. Set an end date for each bridge when it is built, and treat removing it as part of the project rather than a later clean-up.
