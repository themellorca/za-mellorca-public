---
hub: moments
record_id: STORY-ANGLE-000159
slug: when-the-fastest-route-is-still-a-spreadsheet
title: When the Fastest Route Is Still a Spreadsheet
description: The business has an accounting package, a booking system and an online store, yet every monthly report still starts with exporting everything into a spreadsheet. Why the spreadsheet keeps winning, and how to make it repeatable.
lead: The business has an accounting package, a booking system and an online store, yet every monthly report still starts with exporting everything into a spreadsheet. Why the spreadsheet keeps winning, and how to make it repeatable.
category: Relief from Friction
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Relief from Friction
thematic_domain: relief_from_friction
human_situation: An office manager spends most of a day each month exporting, cleaning and combining four systems' data in a spreadsheet, and is the only one who knows how.
human_dividend: Time: recorded cleaning steps and a second trained person turn the monthly rebuild into an hour of refresh and checking.
trade_off: Query tools take time to learn; source format changes break queries; spreadsheets eventually hit limits; automated refresh can hide bad source data.
epistemic_state: HYPOTHESISED: reasoned from vendor documentation and operations engineering practice, not from measured reporting time in South African businesses; the worked example is illustrative.
sources:
  - About Power Query in Excel - Microsoft Support | https://support.microsoft.com/en-us/office/about-power-query-in-excel-7104fbee-9e62-4cb9-a02e-5bfb1a6c536a
  - Google SRE - What is Toil in SRE: Understanding Its Impact | https://sre.google/sre-book/eliminating-toil/
related:
  - The Relief of One Place for Everything About a Customer | /moments/the-relief-of-one-place-for-everything-about-a-customer/
  - Why every new hire starts with a week of waiting | /moments/why-the-first-week-of-a-new-job-is-spent-waiting/
  - The Relief of Not Having to Ask Where Something Is | /moments/the-relief-of-not-having-to-ask-where-something-is/
summary: The business has an accounting package, a booking system and an online store, yet every monthly report still starts with exporting everything into a spreadsheet. Why the spreadsheet keeps winning, and how to make it repeatable.
layout: plain
---
The business has invested in proper systems. There is an accounting package, a point-of-sale system and an online store. Each has its own reports. Yet at the end of every month, the person responsible for reporting still exports data from all three, pastes it into a spreadsheet, cleans it by hand and builds the summary the owner actually wants. It takes most of a day. It is still the fastest way to get the answer.

This piece looks at why spreadsheets remain the real reporting tool in so many small businesses, what that costs the people who maintain them, and how to keep their flexibility while removing the repeated manual work. It is a hypothesis reasoned from vendor documentation and operations practice, not a measurement of reporting time in any business.

## Why the spreadsheet keeps winning

Spreadsheets win because they answer the question the owner is actually asking. Built-in reports show what each system knows. The owner wants to know something that spans several systems: margin by product line across shop and online sales, or revenue per staff member after refunds. No single system holds that view, and building it inside the systems would require integration work nobody has time for. The spreadsheet is flexible, familiar and immediately available.

An illustrative example, not a real case: a garden centre in George with a shop, an online store and a landscaping service. The monthly management report combines sales from the till, orders from the online store, landscaping invoices from the accounting package and wage costs from payroll. The office manager exports four files, removes duplicates, fixes date formats, matches product codes and builds pivot tables. She is the only one who knows the steps. The pattern is close to [the report someone rebuilds by hand every Friday](/moments/the-report-someone-rebuilds-by-hand-every-friday/).

## The human tax: time and attention

The time cost recurs every month. A day spent rebuilding the same report is a day not spent analysing it, or doing anything else. The attention cost is just as real. Manual cleaning needs close concentration, because a single pasted row in the wrong place can distort the result. Errors are hard to spot and easy to make late in the day, as in [the late night spent reconciling two spreadsheets](/moments/the-late-night-spent-reconciling-two-spreadsheets/).

Google's site reliability engineering book describes this kind of work in its chapter on [eliminating toil](https://sre.google/sre-book/eliminating-toil/): work that is manual, repetitive, automatable, tactical and without enduring value, and that grows as the business grows. The book argues that toil should be kept to a limited share of anyone's time so that the rest can go on work that improves things. The same idea applies well beyond software teams.

There is also a dependency cost. When one person holds the method, the business cannot report without her. If she is ill at month-end, the owner decides without numbers or waits, a situation explored in [the owner who can't decide without the spreadsheet wizard](/moments/the-owner-who-cant-decide-without-the-spreadsheet-wizard/).

## Keeping the spreadsheet, losing the manual work

The answer is not necessarily to abandon spreadsheets. They are a reasonable tool for a small business's management reporting. The problem is the manual, repeated preparation. Microsoft's guide to [Power Query in Excel](https://support.microsoft.com/en-us/office/about-power-query-in-excel-7104fbee-9e62-4cb9-a02e-5bfb1a6c536a) describes a feature that connects to data sources, applies transformations such as removing columns, changing data types and filtering rows, and records each step so it can be viewed and edited. When the data is refreshed, the recorded steps run again automatically, pulling in additions and changes from the source. Other spreadsheet tools offer comparable features.

In practice, that means the cleaning the office manager does by hand each month can be recorded once and replayed. The exports still happen, or better still the query connects directly to the source, and the cleaned table updates with a refresh. The pivot tables and charts built on it update too.

## What could realistically change

- **Write down the steps.** Even before any automation, a written list of the monthly steps reduces dependency on one person.
- **Standardise the exports.** Use the same export settings, file names and folder each month, so queries can find the files.
- **Record the cleaning once.** Use a query tool to capture the cleaning steps, so they run the same way every time.
- **Separate data from presentation.** Keep the raw data, the cleaned tables and the report on different sheets, so changes in one do not break the others.

## Practical next actions

1. **Time this month's report.** Record how long each stage takes: exporting, cleaning, building and checking.
2. **Document the method.** Write the steps down in enough detail that a colleague could follow them.
3. **Automate the cleaning first.** Use a query feature to record the steps that take longest and are the same every month.
4. **Train a second person.** Make sure at least one other person can refresh and check the report.
5. **Review what the report shows.** Once time is freed, ask whether the report answers the right questions, and adjust it.

## The business outcome

Repeatable reporting means management figures arrive faster and more reliably, often within hours of month-end rather than days. Fewer manual steps mean fewer errors in the numbers decisions rest on. The business is no longer exposed to one person's absence, and the time freed can go into analysing results rather than assembling them. The difference shows most when numbers are needed in a hurry, as in [the hour before the board meeting spent finding numbers](/moments/the-hour-before-the-board-meeting-spent-finding-numbers/).

## The human dividend

The dividend is time. The office manager's reporting day shrinks to an hour of refreshing and checking. She keeps the flexibility of the spreadsheet she knows, without the repeated drudgery. With the rest of the day, she can look at what the numbers mean, or simply do the other work that month-end used to push aside.

## The trade-offs

- **Learning takes time.** Query tools have a learning curve, and the first setup takes longer than doing the report manually once.
- **Source changes break queries.** If a system changes its export format, the recorded steps may need adjusting.
- **Spreadsheets have limits.** As the business grows, a proper reporting tool may eventually be needed.
- **Automation can hide errors.** A refreshed report looks finished even when the source data was wrong, so checks still matter.

## Why it matters

When the fastest route is still a spreadsheet, that tells you something useful: the business needs a combined view its systems do not provide. Rather than fighting that, a business can make the spreadsheet route repeatable, keeping its flexibility and giving back the hours people spend rebuilding the same thing every month.
