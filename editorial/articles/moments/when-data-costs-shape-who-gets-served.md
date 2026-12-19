---
hub: moments
record_id: STORY-ANGLE-000182
slug: when-data-costs-shape-who-gets-served
title: When Data Costs Shape Who Gets Served
description: A heavy web page, a video-only guide or a long upload is a minor delay on fibre. On a small prepaid bundle it is a real expense. How the data weight of a business's digital channels decides which customers can afford to use them.
lead: A heavy web page, a video-only guide or a long upload is a minor delay on fibre. On a small prepaid bundle it is a real expense. How the data weight of a business's digital channels decides which customers can afford to use them.
category: Inclusion and Access
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Inclusion and Access
thematic_domain: inclusion_and_access
human_situation: A customer on a small prepaid bundle must choose between finishing a video-and-photo warranty claim on a heavy website and keeping data for the rest of the week.
human_dividend: Financial breathing room: light pages, small uploads and low-data routes let customers complete tasks for a fraction of their bundle.
trade_off: Lighter design looks plainer; lower-quality evidence may slow some claims; call-back routes cost staff time; rebuilding a website costs money.
epistemic_state: HYPOTHESISED: reasoned from the 2019 Competition Commission data inquiry findings and web performance guidance, not from current data prices or measured customer data use; the worked example is illustrative.
sources:
  - https://www.compcom.co.za/wp-content/uploads/2019/12/Data-Market-Inquiry-SUMMARY.pdf | https://www.compcom.co.za/wp-content/uploads/2019/12/Data-Market-Inquiry-SUMMARY.pdf
  - Why does speed matter? - web.dev | https://web.dev/articles/why-speed-matters
related:
  - Why Language Barriers Show Up in Software Choices | /moments/why-language-barriers-show-up-in-the-software-a-business-chooses/
  - When rural connectivity decides who can work remotely | /moments/when-a-weak-signal-decides-who-gets-flexible-work/
  - When Information Lives Only in One Person's Language | /moments/when-key-information-exists-only-in-one-persons-language/
summary: A heavy web page, a video-only guide or a long upload is a minor delay on fibre. On a small prepaid bundle it is a real expense. How the data weight of a business's digital channels decides which customers can afford to use them.
layout: plain
---
A customer wants to submit a warranty claim. The business asks for a short video of the fault and three photos, uploaded through a web form that loads a large image carousel before the form even appears. On office fibre it is a two-minute job. On a small prepaid bundle, bought a few hundred megabytes at a time, it is a choice between finishing the claim and having data left for the rest of the week.

This piece looks at how the data cost of using a business's digital channels can decide who gets served, and what a small or mid-sized business can do about it. It is a hypothesis reasoned from published competition findings on data pricing and web performance guidance, not a measurement of any business's customers or their data use.

## Data is not free, and not equally priced

In South Africa, the cost of mobile data has been studied in depth. The Competition Commission's [Data Services Market Inquiry final report summary](https://www.compcom.co.za/wp-content/uploads/2019/12/Data-Market-Inquiry-SUMMARY.pdf) found that data prices were too high and that pricing structures were anti-poor: lower-income consumers buying smaller bundles faced much higher costs per megabyte than those buying larger bundles, a difference the Commission said could not be explained by cost. The inquiry also recommended zero-rating of content from public benefit organisations and educational institutions, and pointed to public Wi-Fi as an important part of affordable access.

Prices and bundles have changed since that report, and this piece does not claim current figures. The structural point still matters for businesses: customers who buy data in small amounts often pay more for each megabyte, so every heavy page or large upload costs them proportionally more.

## Where business channels quietly spend customers' data

- **Heavy websites.** Large images, auto-playing video and tracking scripts that load before the useful content.
- **Video-only help.** Instructions available only as videos, with no short written version.
- **Large uploads.** Requests for high-resolution photos or videos where a small photo would do.
- **App-only services.** Requiring a large app download for a task that a simple page could handle.
- **Fragile forms.** Long forms that lose everything if the connection drops, so the customer pays for the same data twice.

Google's web.dev article on [why speed matters](https://web.dev/articles/why-speed-matters) notes that sites shipping a lot of code use megabytes of a visitor's data plan, that mobile devices have limited processing power, and that people will only tolerate poor conditions on a site for so long before leaving. The same weight that slows a page also costs the visitor money.

## An illustrative example

An illustrative example, not a real case: an appliance repair business in East London runs its bookings and warranty claims through a website built by an agency. The homepage features a full-screen video. The claim form asks for a video of the fault. Customers in town on home Wi-Fi complete claims easily. Customers in outlying areas who rely on prepaid bundles often phone instead, wait for a call back, or let the warranty lapse. The business sees fewer online claims from those areas and assumes the customers are less interested in digital service.

## The human tax: access and financial resilience

The first cost is access. A customer who cannot afford the data to complete a task is excluded as surely as one without a device. The second is financial resilience. For a household on a tight budget, data spent on a heavy website is data not available for school work, job applications or calls to family. The customer may complete the task, but the cost lands somewhere else in their week.

The pattern connects to [a mobile-only customer meeting a desktop-only process](/moments/when-a-mobile-only-customer-meets-a-desktop-only-process/) and to [load-shedding as an access problem](/moments/why-load-shedding-turns-into-an-access-problem/). In each case the customer is willing to use the digital channel, but its design assumes conditions they do not have.

## The human dividend: financial breathing room

The dividend is a little financial breathing room. When a business makes its digital channels light, customers can complete what they need for a fraction of the data. The saving on any one visit is small, but for someone budgeting data carefully it keeps the rest of the bundle for the rest of their life. It also widens who the business can serve, because the digital route stops being a premium option.

## What could realistically change

Most of the improvement comes from restraint rather than new technology. Compress and resize images. Remove auto-playing video from key pages, or replace it with a still image and a link. Offer short written instructions alongside any video. Ask for photos at a modest resolution, and say what quality is enough. Make forms save progress so a dropped connection does not mean starting again. Where possible, let customers complete simple tasks through channels that cost them little, such as a reply by SMS or a call-back request.

Businesses can also check what a page weighs. Browser developer tools and free performance tests show how many megabytes a page transfers. Setting a simple limit for key pages, and checking it when the site changes, keeps weight from creeping back.

Not every business can offer zero-rated access, and this piece does not suggest that is a realistic step for most. The practical lever is the weight of what the business itself asks customers to load and send.

## Practical next actions

1. **Weigh your key pages.** Check how much data your homepage, booking page and most-used form transfer, and note anything over a few megabytes.
2. **Remove auto-play.** Replace auto-playing video on customer-facing pages with an image and an optional link.
3. **Add a light version of help.** For each how-to video, write a short text version with a few small images.
4. **Right-size uploads.** Tell customers the smallest photo or video that will do, and accept compressed images.
5. **Offer a low-data route.** Give customers a call-back or SMS option for common tasks, and make it visible.

## The business outcome

Lighter pages load faster for everyone, which tends to reduce abandonment, the pattern described in [the tiny delays that make customers give up](/moments/the-tiny-delays-that-make-customers-give-up/), and can improve search visibility. More customers complete tasks online, reducing calls and manual work. The business also gains a clearer view of demand from customers it may have been losing without knowing. The size of these effects varies and is worth measuring before and after changes.

## The trade-off

Lighter design can look plainer, and some owners value rich visuals for marketing. Video sometimes explains a fault better than photos, and accepting lower-quality evidence may slow some claims. Offering call-back routes shifts cost back to the business in staff time and airtime. Rebuilding an agency-built website may cost money a small business does not have. The goal is to make the heavy route optional rather than the only route.

## Why it matters

When a business builds digital channels on fast, cheap connections, it can forget that its customers pay for every megabyte, and that some pay more than others. Designing for the customer with the smallest bundle is not charity. It is a way of making sure the service reaches the people it was built for.
