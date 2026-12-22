---
hub: patterns
record_id: PAT-221
slug: the-difference-between-storing-information-and-making-it-usable
title: The Difference Between Storing Information and Making It Usable
description: A business can keep every agreement and instruction yet still need hours to answer a simple question. Here is why storage and usability differ, and how to close the gap.
lead: A business can keep every agreement and instruction yet still need hours to answer a simple question. Here is why storage and usability differ, and how to close the gap.
category: Knowledge, Documents & Information Retrieval
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Knowledge, Documents & Information Retrieval
pattern_family: Knowledge, Documents & Information Retrieval
observable_condition: Every agreement, instruction and quote is kept, but answering which rate applied or which agreements expire soon requires someone to open and read documents.
primary_identification: Stored but unusable information: documents are saved without attributes such as type, client, status and expiry, so they cannot be filtered, compared or trusted.
commercial_value_dimensions: Staff time, decision quality, renewal revenue and POPIA retention compliance
sources:
  - Introduction to managed metadata - SharePoint in Microsoft 365 | https://learn.microsoft.com/en-us/sharepoint/managed-metadata
  - Section 14 Retention and restriction of records - POPIA | https://popia.co.za/section-14-retention-and-restriction-of-records/
related:
  - The Cost of Knowledge That Cannot Be Found at the Point of Work | /patterns/the-cost-of-knowledge-that-cannot-be-found-at-the-point-of-work/
  - Why Procedure Knowledge Disappears When Someone Leaves | /patterns/why-procedure-knowledge-disappears-when-someone-leaves/
  - When Policies Are Searchable but Still Hard to Use | /patterns/when-policies-are-searchable-but-still-hard-to-use/
summary: A business can keep every agreement and instruction yet still need hours to answer a simple question. Here is why storage and usability differ, and how to close the gap.
layout: plain
---
## Observable condition

A clearing and forwarding agency in Durban keeps everything. Client rate agreements, standing shipping instructions, customs paperwork, supplier quotes and correspondence are saved to the document system or kept in email. Nothing is thrown away, and the owner is proud that the business can produce any file when asked.

But producing a file is not the same as answering a question. When a client queries an invoice, an operator spends the afternoon working out which rate agreement applied to that shipment. When a new controller asks which importers have a standing instruction to hold cargo until duties are confirmed, the honest answer is that someone would have to open every client folder. When a director wants to know which agreements expire this quarter, there is no list, only documents.

The information is all there. It just cannot be used without a person reading it first.

## Realisation

The realisation is that storing information and making it usable are two different achievements. Storage answers the question "do we have it?" Usability answers "can we act on it quickly, correctly and without asking someone?"

A business can be excellent at the first and poor at the second. In fact, a habit of keeping everything can make usability worse, because every search returns old versions, drafts and duplicates alongside the one document that matters.

**Realisation prompt:** think of three questions your managers asked last month that needed someone to open and read documents to answer. Was the information missing, or was it stored in a form nobody could query?

## Identification

This is a pattern of stored but unusable information. The visible symptom is slow answers to questions the business ought to answer in minutes. The common assumption is that the document system is too weak or staff are poor at searching. The structural cause is that documents are saved without the descriptive information that would let them be filtered, compared and trusted: what type of document it is, which client it belongs to, whether it is current and when it expires.

It sits alongside [the difference between having data and having visibility](/patterns/the-difference-between-having-data-and-having-visibility/), which deals with figures and reports. This pattern is about documents and records, where the key facts are buried in text.

## Diagnosis

- **Documents carry no attributes.** A rate agreement is a PDF with a file name, not a record with a client, a start date, an end date and a status.
- **Current and superseded copies look the same.** Nothing marks which version is in force, so every reader must work it out.
- **Key facts live inside the text.** The rate, the expiry date and the special instruction are written in paragraphs, so they cannot be listed or compared.
- **Classification is personal.** Each person files in their own way, so the same type of document ends up in many places.
- **Nothing is ever retired.** Old material stays mixed with live material because no retention rule exists.

## Commercial impact

The commercial value at stake is time, decision quality, revenue protection and compliance.

Time is the most obvious cost. Every question that needs someone to read documents consumes skilled hours, and the same reading is repeated the next time the question comes up.

Decision quality suffers when people act on the first document they find rather than the right one. Quoting from an expired agreement or missing a standing instruction leads to disputes, credit notes and unhappy clients.

Revenue is at risk when renewal dates and price reviews are invisible. Agreements that expire unnoticed often roll on at old rates.

Compliance becomes harder as well. South Africa's privacy law sets limits on how long personal information may be kept. [Section 14 of POPIA](https://popia.co.za/section-14-retention-and-restriction-of-records/) requires that records of personal information are not retained longer than necessary for their purpose, with exceptions such as legal or contractual requirements, and that they are destroyed or de-identified when retention is no longer authorised. A business that keeps everything without classifying it cannot easily show what it holds or why.

## Common misidentification

The first misreading is that the business needs more storage or a new document platform. Moving unclassified files to a better system produces the same results in a nicer interface.

The second is to blame search. Search can only work with what is there. If nothing says which document is current or which client it belongs to, search cannot say it either.

The third is to launch a large tidy-up project. Clean-ups without rules decay within months because the habits that created the mess are unchanged.

## Possibility

The possibility is a document system where important documents behave like records. A rate agreement is saved with its client, type, effective date, expiry date and status. Standing instructions are tagged so they can be listed per client. Superseded versions are marked and kept out of everyday views. A manager can filter for agreements expiring this quarter instead of commissioning a search.

[Microsoft's introduction to managed metadata in SharePoint](https://learn.microsoft.com/en-us/sharepoint/managed-metadata) explains the mechanism. Terms from a controlled list become attributes of documents, applied consistently across sites, which makes content easier to find through search refiners and metadata-based views. The same idea, a small set of agreed attributes applied consistently, works in other document platforms too.

## Intervention

Begin with the questions, not the files. List the questions the business repeatedly struggles to answer from its documents, and identify the document types those questions depend on.

For each important document type, agree a short set of attributes: typically client or supplier, document type, effective date, expiry or review date, status and owner. Keep the list small enough that people will actually complete it.

Apply the attributes to new documents first, using required fields or templates so they cannot be skipped. Then back-fill only the live documents that matter, such as current agreements and active instructions, rather than the whole archive.

Add a retention rule per document type, and assign an owner to review what is held and why.

## Practical next actions

1. Write down ten questions managers asked last quarter that required someone to read documents to answer.
2. Identify the three document types those questions depend on most.
3. Agree five or six attributes for each type, including status and an expiry or review date.
4. Make those attributes required when new documents of that type are saved.
5. Back-fill attributes for current, in-force documents only.
6. Set a retention period for each document type and review it with whoever is responsible for privacy compliance.

## Common questions

### Is this just better folder organisation?

No. Folders put a document in one place, while attributes let the same document be found by client, type, date and status at once. That is what turns a file into something you can query.

### Do we need to tag every old document?

Usually not. Tag new documents consistently and back-fill only live documents that drive current decisions, then let older material age out under a retention rule.

### Can AI tools read our documents instead?

AI tools can help extract facts from text, but they still need to know which documents are current and authoritative. Clear attributes and status make any search or AI tool more reliable.

## Diagnostic questions

- Which recurring management questions still require someone to read documents?
- Can you list every agreement that expires in the next 90 days without opening files?
- How would a new employee know which copy of a document is in force?
- Does your business know how long each type of record should be kept?

## Bottom line

Keeping everything is not the same as knowing what you have. When documents are saved without the few attributes that describe them, every question becomes a reading exercise. Adding agreed attributes to the documents that matter turns stored information into something the business can filter, trust and act on.

## Article summary

If your business can produce any document but struggles to answer simple questions from them, the gap is between storage and usability. Closing that gap is part of how Mellorca approaches [data, reporting and visibility](/topics/data-reporting-and-visibility/), often starting with a [digital systems audit](/services/digital-systems-audit/). If this sounds familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can look at which of your documents should behave like records.
