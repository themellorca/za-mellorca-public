---
hub: insights
record_id: INS-409
slug: how-to-design-a-simple-business-database
title: How to Design a Simple Business Database
description: When a spreadsheet becomes a database, a little design goes a long way. How to choose tables, keys, relationships, field types and rules for a small business database that stays clean.
lead: When a spreadsheet becomes a database, a little design goes a long way. How to choose tables, keys, relationships, field types and rules for a small business database that stays clean.
category: Data Management
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Data Management
sources:
  - Database design basics - Microsoft Support | https://support.microsoft.com/en-us/office/database-design-basics-eb2159cf-1e30-401a-8084-bd4f9c9ca1f5
  - Database normalization description | https://learn.microsoft.com/en-us/office/troubleshoot/access/database-normalization-description
related:
  - How to Choose Where Business Data Should Live | /insights/how-to-choose-where-business-data-should-live/
  - How to design retries without creating duplicate work | /insights/how-to-design-retries-without-creating-duplicate-work/
  - Why Required Fields Do Not Automatically Create Good Data | /insights/why-required-fields-do-not-automatically-create-good-data/
summary: When a spreadsheet becomes a database, a little design goes a long way. How to choose tables, keys, relationships, field types and rules for a small business database that stays clean.
layout: plain
---
A Stellenbosch events company tracked its bookings in a spreadsheet. Each row was a booking, with columns for the client's name, phone, email, company, venue, venue address, date, package, three add-on columns, total price and payment status. It worked for the first hundred bookings. By the thousandth, the same client appeared under four spellings, venue addresses differed between rows, a fourth add-on had nowhere to go, and nobody trusted the totals. The owner decided to move to a proper database, and asked a sensible question: how should it be designed?

You do not need to be a database specialist to design a simple business database well. A handful of principles, applied before you start building, prevents most of the problems that make spreadsheets painful. They apply whether you use Microsoft Access, Airtable, a low-code platform, or a database your developer sets up.

## Start with the purpose

Microsoft's guide to [database design basics](https://support.microsoft.com/en-us/office/database-design-basics-eb2159cf-1e30-401a-8084-bd4f9c9ca1f5) sets out a sequence that holds for any small database: determine the purpose, find and organise the information you need, divide it into tables, turn information items into columns, specify primary keys, set up relationships, refine the design and apply normalisation rules. The first step is the one most often skipped.

Write down what the database is for, in a sentence or two, and the questions it must answer. For the events company: "Manage bookings from enquiry to payment, and tell us which clients book repeatedly, which venues are busiest and what we are owed." Those questions will guide every later decision.

## Identify the things you keep information about

Each table should represent one kind of thing. A good test is to list the nouns in your business process: clients, contacts, venues, bookings, packages, add-ons, payments. Each noun that has its own details and appears more than once is a candidate table.

In the events spreadsheet, clients, venues and bookings were all crammed into one row. Splitting them means a client's details are stored once, a venue's address is stored once, and each booking simply refers to them.

## Record each fact once

This is the principle that solves most spreadsheet problems. Microsoft's design guide warns that repeating information, such as a supplier's address on every product row, wastes space and invites inconsistent updates; the remedy is to move repeated information into its own table and link the tables. Its [explanation of normalisation](https://learn.microsoft.com/en-us/office/troubleshoot/access/database-normalization-description) adds a practical example: store a customer's address only in the customer table, not in orders, invoices and shipping records, so a change is made in one place.

Our article on [one source of truth per fact](/insights/how-to-eliminate-repeated-data-entry-one-source-of-truth-per-fact/) applies the same idea across systems.

## Give every record a stable key

Every table needs a primary key: a value that uniquely identifies each row and never changes. The design guide advises against using names, because two people can share one, and recommends an automatically generated number that carries no meaning that might change later. Client names, email addresses and phone numbers all change; a client ID does not.

## Link tables with relationships

Once tables have keys, link them. A booking stores the client ID and the venue ID rather than copying their details. Three common relationships cover most small business needs:

- **One to many:** one client has many bookings. Store the client ID on each booking.
- **Many to many:** one booking can have many add-ons, and each add-on can appear on many bookings. Use a linking table, booking add-ons, with one row per add-on per booking.
- **One to one:** rare in small databases; usually a sign that two tables should be one.

The many-to-many pattern is what fixes the "add-on 1, add-on 2, add-on 3" columns. The normalisation guidance calls these repeating groups and recommends a separate table instead, because a fourth item should not require changing the design.

## Break information into its smallest useful parts

Store first name and surname separately if you ever need to sort or address people by surname. Store street, suburb, city and postal code separately if you ever filter by area. The design guide gives exactly this advice. But do not go further than you need; if you will never sort by street number, it does not need its own field.

## Choose field types and allowed values

Use the right type for each field: dates as dates, amounts as currency, quantities as numbers, yes or no as a true or false field. Where a field should only hold certain values, such as booking status or package type, use a pick-list rather than free text. This single choice prevents a large share of data quality problems. Our piece on [what data should be required at the point of capture](/insights/what-data-should-be-required-at-the-point-of-capture-and-what-can-wait/) helps decide which fields to make mandatory.

## Do not store what you can calculate

The design guide recommends not storing calculated results such as subtotals; calculate them when needed. A booking's total should be computed from its package and add-ons, not typed in. Stored totals drift out of step with the items they summarise as soon as anyone edits one without the other.

## Plan for history and status

Business data changes over time. A booking moves from enquiry to confirmed to completed to paid. Decide whether you need to know when each change happened. If you do, add a simple status history table, or at least date fields for key milestones, so you can answer questions like "how long from enquiry to confirmation?" later.

## Decide who can change what

Even in a small database, not everyone should be able to edit everything. Decide which roles can create, edit and delete records in each table. Pricing, payment status and client banking details usually need tighter control than enquiry notes.

## Know when to get help

A simple database is within reach of a capable business user. Get help when the database needs to connect to other systems, handle many simultaneous users, hold sensitive personal or financial data, or support processes where errors are costly. Our article on [when a spreadsheet should become a database](/insights/when-a-spreadsheet-should-become-a-database/) covers the warning signs.

## What the events company built

The company ended up with seven tables: clients, contacts, venues, packages, add-ons, bookings and booking add-ons, plus a payments table linked to bookings. Totals were calculated, statuses came from a pick-list, and each booking recorded the date of each status change. Duplicate clients were merged once during migration and did not reappear, because staff now selected existing clients rather than retyping them.

## Practical next actions

1. Write a two-sentence purpose for the database and list the ten questions it must answer.
2. List the nouns in your process and create one table for each kind of thing you keep details about.
3. Give every table an automatically generated primary key and link tables by storing keys rather than copying details.
4. Replace repeating columns, such as numbered add-on fields, with a linking table.
5. Set field types and pick-lists for every field that drives decisions, and calculate totals instead of storing them.
6. Decide which roles can edit each table, and record the date of key status changes.
