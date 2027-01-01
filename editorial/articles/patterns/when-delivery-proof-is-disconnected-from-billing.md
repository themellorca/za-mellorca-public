---
hub: patterns
record_id: PAT-418
slug: when-delivery-proof-is-disconnected-from-billing
title: When Delivery Proof Is Disconnected From Billing
description: Signed delivery slips ride around in a cab folder while invoices wait. When proof sits outside the order record, billing slows, disputes drag on and some deliveries are never billed.
lead: Signed delivery slips ride around in a cab folder while invoices wait. When proof sits outside the order record, billing slows, disputes drag on and some deliveries are never billed.
category: Orders, Fulfilment & Logistics
published_date: 2027-01-01
updated_date: 2027-01-01
eyebrow: Orders, Fulfilment & Logistics
pattern_family: Orders, Fulfilment & Logistics
observable_condition: Signed delivery slips return with drivers days after delivery; invoices are held until the slip is matched by hand, and disputes start with a search through paper files.
primary_identification: Evidence disconnected from the transaction: proof of delivery is captured on paper outside the shipment and invoice records, so billing is gated by a manual matching step instead of a delivery status.
commercial_value_dimensions: Billing speed, cash flow, dispute resolution, revenue completeness and tax invoice compliance
sources:
  - How to combine shipments on a single invoice - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-to-combine-shipments-on-a-single-invoice
  - Manage Attachments, Links, and Notes on Cards and Documents - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/ui-how-add-link-to-record
  - Tax Invoices - South African Revenue Service | https://www.sars.gov.za/businesses-and-employers/tax-invoices/
related:
  - When customers know their order is late before your team does | /patterns/when-customers-know-their-order-is-late-before-your-team-does/
  - The Pattern Behind Repeated Delivery Status Enquiries | /patterns/the-pattern-behind-repeated-delivery-status-enquiries/
  - When Order Exceptions Are Managed in Email | /patterns/when-order-exceptions-are-managed-in-email/
summary: Signed delivery slips ride around in a cab folder while invoices wait. When proof sits outside the order record, billing slows, disputes drag on and some deliveries are never billed.
layout: plain
---
## Observable condition

A Durban distributor of catering supplies runs six delivery vehicles across KwaZulu-Natal. Drivers leave each morning with printed delivery notes, and customers sign the bottom copy when the boxes are offloaded. The signed slips come back in a cab folder at the end of the route, sometimes days later if a driver stays out on a long run to the Midlands.

In the office, the accounts clerk will not invoice a delivery until the signed slip is in hand, because two large hospitality customers have refused to pay invoices they say do not match what arrived. So invoices wait for the folder. When a slip is missing, smudged or signed by someone the customer does not recognise, the clerk phones the driver, the driver phones the site, and the invoice sits in a pile. At month end, a stack of deliveries has been made but not billed, and the debtors book is thinner than the trucks were busy.

## Realisation

The realisation is that proof of delivery is treated as a piece of paper that travels separately from the sale, not as an event that the billing process depends on. The business has two records of the same delivery: the sales order and shipment in the system, and the signed slip in a folder. Billing cannot move until a person brings the two together by hand.

That gap is not only an administrative delay. Proof of delivery is the evidence the business relies on when a customer disputes a quantity, a short delivery or a damaged item. When that evidence is held on paper, outside the invoice, it is slow to retrieve exactly when it matters most.

**Realisation prompt:** if a customer queried an invoice from six weeks ago, how long would it take your team to find the signed proof that the goods arrived?

## Identification

This is a pattern of evidence that is disconnected from the transaction it supports. The visible symptoms are deliveries waiting to be invoiced, a clerk chasing slips, disputes that drag on because nobody can quickly show what was signed for, and month-end totals that understate what was delivered. The common assumption is that the accounts team is slow. The structural cause is that the delivery confirmation is captured on paper, outside the order and shipment records, so the system cannot tell billing that a delivery is complete and proven.

It is related to the broader condition described in [invoicing that waits for timesheets, approvals and delivery proof](/patterns/what-it-costs-when-invoicing-waits-for-timesheets-approvals-and-delivery-proof/). What makes this version distinct is the physical journey of the evidence: the proof exists from the moment the customer signs, but it is trapped in a vehicle and a folder until someone carries it back.

## Diagnosis

- **The confirmation is paper only.** The signature exists on a slip, not as a status or attachment on the shipment record.
- **Billing is gated by hand.** The rule "do not invoice without proof" is applied by a person checking a folder, not by the system checking a status.
- **Exceptions are discovered late.** Short deliveries, refused items and damaged stock are written on the slip and only reach the office when the slip does, after the invoice may already be wrong.
- **Proof is not stored with the invoice.** Once an invoice is sent, the slip goes into a box file, so dispute handling starts with a search.
- **Partial deliveries complicate everything.** When an order arrives in two drops, the clerk must match each slip to the right part of the order before billing.

Accounting and ERP software already separates shipping from invoicing in a way that suits proof-led billing. [Microsoft's Business Central guidance on combining shipments on a single invoice](https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-to-combine-shipments-on-a-single-invoice) describes posting shipments first and invoicing them later, either by pulling posted shipment lines into an invoice or by running a batch job that invoices shipped orders for a customer. That means the invoice can be built from confirmed shipments, not from what was planned. Microsoft's guidance on [attachments, links and notes on documents](https://learn.microsoft.com/en-us/dynamics365/business-central/ui-how-add-link-to-record) explains that files such as images or PDFs can be attached to documents and can follow a document as it moves from sales order to posted sales invoice, which is one way to keep a photographed or scanned delivery confirmation with the transaction instead of in a box file.

There is also a compliance dimension. [SARS guidance on tax invoices](https://www.sars.gov.za/businesses-and-employers/tax-invoices/) sets out that a VAT vendor must issue a tax invoice within 21 days of the supply and lists the details a valid tax invoice must contain, including an accurate description and the quantity or volume supplied. When invoicing waits on paper slips, both the timing and the accuracy of those details depend on a folder arriving on time.

## Commercial impact

The commercial value at stake is billing speed, cash flow, dispute resolution, revenue completeness and compliance.

Every day a delivery waits for its slip is a day added to the cash cycle. The customer's payment terms start when the invoice is issued, so late invoices mean late payment even when the customer pays on time.

Lost or illegible slips create revenue leakage. Some deliveries are invoiced late, some are invoiced at the wrong quantity, and a few are never invoiced at all because the evidence was never matched.

Disputes take longer and cost more goodwill. When a customer queries an invoice, the business that can send the signed proof the same day settles the matter quickly. The business that has to search a box file looks disorganised and gives the customer a reason to delay payment.

Office capacity is consumed by matching. The clerk's time goes on chasing and pairing paper, not on credit control or customer accounts.

## Common misidentification

The usual response is to tell drivers to bring slips back sooner. That helps on short routes and fails on long ones, and it leaves the evidence on paper.

Another response is to invoice on dispatch and deal with disputes later. That speeds up billing but increases credit notes and arguments, and it removes the control the business introduced for good reason.

A third is to buy a driver app and assume billing will follow. A digital signature that lands in a separate app, with no link to the shipment or invoice, simply moves the folder from the cab to a server.

## Possibility

In a better state, the moment a customer signs for a delivery, the confirmation becomes part of the shipment record: who signed, when, what was accepted and what was refused. Shipments confirmed this way are ready to invoice, and the invoice is built from what was actually delivered. Short deliveries and returns are captured at the door and adjust the invoice before it is sent. The proof is attached to the transaction, so anyone answering a query can open it in seconds. The related pattern on [late invoices](/patterns/the-pattern-behind-late-invoices/) shows how much of the delay in billing sits in steps like this one.

## Intervention

Begin by measuring the gap. For each delivery last month, compare the delivery date with the invoice date and note how many were held for proof. Then decide what counts as proof and where it must live in your system. The [finance and revenue operations](/topics/finance-and-revenue-operations/) topic page collects related patterns, and our [business automation service](/services/business-automation/) helps businesses connect delivery confirmation to shipment and invoice records so billing follows delivery automatically.

## Practical next actions

1. **Measure the delay.** Calculate the average number of days between delivery and invoice, and how many deliveries were held for missing proof.
2. **Define acceptable proof.** Agree what a valid confirmation is: signature, name, photo, quantities accepted and exceptions noted.
3. **Capture proof at the door.** Record the confirmation digitally at delivery, against the specific shipment, instead of on a slip.
4. **Attach proof to the transaction.** Make sure the confirmation is stored with the shipment and carried to the invoice.
5. **Invoice from confirmed shipments.** Build invoices from shipments marked delivered, using batch invoicing where your system supports it.
6. **Handle exceptions before billing.** Route short deliveries and refusals to a person who adjusts the invoice before it is sent.

## Common questions

### Is a digital signature good enough as proof of delivery?

For most commercial disputes, a timestamped signature with the signer's name and the accepted quantities is far easier to produce than a paper slip. Check your customer contracts for any specific requirements and confirm with your legal adviser if a contract demands a particular form.

### What if some customers will only sign paper?

Photograph the signed paper slip at the door and attach the image to the shipment. The paper can still go back to the office, but billing no longer waits for it.

### Should we invoice on dispatch instead of delivery?

Some businesses do, but if disputes about quantities are common, invoicing from confirmed delivery usually reduces credit notes. The aim is to make confirmation fast enough that waiting for it no longer delays billing.

## Diagnostic questions

- How many days pass, on average, between a delivery and its invoice?
- Where is the signed proof for last month's deliveries stored right now?
- Can someone answering an invoice query open the proof without leaving their desk?
- Do short deliveries and refusals reach the office before or after the invoice is sent?
- How many deliveries in the past quarter were never invoiced, or invoiced at the wrong quantity?

## Article summary

When proof of delivery travels on paper and billing waits for it, delivered goods go unbilled, cash arrives later, disputes take longer and some revenue is lost altogether. Capturing confirmation at the door, attaching it to the shipment and invoicing from confirmed deliveries lets billing follow the truck instead of the folder. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine how delivery proof reaches your invoices and how Mellorca may be able to help.
