---
layout: post
canonical_url: https://holgerimbery.blog/copilot-without-microsoft-365
title: "Copilot Without Microsoft 365: What You Buy and What You Leave Behind"
description: "Since December 1, Copilot can be bought without a Microsoft 365 subscription. For architects, this is more about data access and governance than about price. This article explains what is in the offer, what stays with Microsoft 365, and when standalone makes sense."
date: 26-12-08
author: admin
slug: copilot-without-microsoft-365
image: /images/2026/12/dean-mcquade-BpvC0E1gtx8-unsplash.jpg
image_caption: Photo by <a href="https://unsplash.com/@diempic?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Dean McQuade</a> on <a href="https://unsplash.com/photos/man-in-black-jacket-wearing-black-headphones-BpvC0E1gtx8?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>
tags:
  - agent365
  - copilot
  - copilotcredits
  - entra
  - googleworkspace
  - governance
  - licensing
  - microsoft365
  - purview
  - workiq
featured: true
toc: true
---

{: .q-left }
> In my article on [Copilot pricing, licenses, and credits](https://holgerimbery.blog/copilot-pricing-licenses-and-credits) I described how the licensing pieces fit together inside a Microsoft 365 estate. Since December 1, there is a new piece that sits outside that estate: Copilot without a Microsoft 365 subscription. This article looks at what you get, what stays with Microsoft 365, and how I plan to discuss the decision with customers. In short, I see it as a decision about data access and governance first, and about price second.

## Introduction

Until now, my first licensing talk with a customer was always the same. You needed a Microsoft 365 plan, and then you added Copilot on top. That rule shaped every rollout plan I have worked on. It decided who could get a license, which tenant the pilot ran in, and which governance team had to sign off.

On December 1, 2026, Microsoft changed that rule. Customers can now buy Copilot without a Microsoft 365 subscription.

The first reason is commercial. Microsoft wants to sell Copilot to organizations that use other tools, for example Google Workspace. It also wants to reach people at existing customers who never had a Microsoft 365 license. That is true, but it does not help much when you design a solution.

For architects, two other questions matter more. If you take Copilot out of Microsoft 365, what does it still know about your organization? And who controls what it does? The answers decide whether standalone Copilot is useful for your users.

In this article I go through the announcement and show what Microsoft said and what it left open. Then I look at the effects on architecture and governance. At the end, I list the questions I will use when customers ask me whether the standalone offer fits them.

## What Microsoft announced

The source is a post on the Microsoft Copilot Blog, [Expanding the availability of Copilot](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/expanding-the-availability-of-copilot/4578077), published on December 1, 2026. The main point: starting December 1, customers can purchase Copilot without a Microsoft 365 subscription.

Microsoft calls it the same Copilot. According to the post, the standalone offer includes:

* Models from OpenAI and Anthropic
* Excel, PowerPoint, and Word in Copilot
* Chat
* Access to Copilot Cowork, Code, and Autopilot
* Enterprise-grade security

For customers who work with Google Workspace data, Microsoft points to plugins for Google Drive, Sheets, Tasks, Calendar, and Contacts. These are offered through the Copilot Plugin Catalog.

The post then describes what a Microsoft 365 license adds on top. With Microsoft 365, customers get Work IQ, which grounds Copilot in the organization's work data, plus Copilot in Outlook, Teams, and the Office apps. Microsoft 365 also brings Microsoft Purview, Microsoft Entra, and Microsoft Agent 365 for data protection, identity, and agent governance.

This table puts both options side by side, based only on the post:

| Capability | Standalone Copilot | Copilot with Microsoft 365 |
|---|---|---|
| OpenAI and Anthropic models | Yes | Yes |
| Excel, PowerPoint, and Word in Copilot | Yes | Yes |
| Chat | Yes | Yes |
| Copilot Cowork, Code, and Autopilot | Access included | Access included |
| Google Workspace plugins | Via Plugin Catalog | Not stated in the post |
| Work IQ grounding in work data | No | Yes |
| Copilot in Outlook, Teams, and Office apps | No | Yes |
| Purview, Entra, and Agent 365 | Not part of the offer | Part of Microsoft 365 |

Two more points from the post matter for the rest of this article.

**A vendor-cited cost comparison.** The post cites a GigaOm report saying Copilot is 84% cheaper than Claude and 63% cheaper than ChatGPT for an everyday AI user. Microsoft cites this comparison in its own announcement. I have not seen how GigaOm calculated it, so I do not use these numbers in a business case.

**No price.** The post does not state a price for the standalone offer. This matters. Every decision below needs a price at some point, and the post does not give one.

{: .note }
The comparison table above is built only from the announcement. Where the post is silent, the table says so. It does not mean the capability is missing, only that the post does not cover it.

## Why it matters

Most of my customer work in the last two years started from a Microsoft 365 tenant that already existed. Identity was in Entra, files were in SharePoint and OneDrive, mail was in Exchange, and the compliance team had Purview policies in place, at least on paper. Copilot was added on top of that base. Much of the work in those projects was cleaning up the base: files shared too widely in SharePoint, missing sensitivity labels, and old Teams nobody used.

With standalone Copilot, that base is no longer part of the purchase. This has three effects.

### The buyer changes

Until now, Copilot was bought by organizations that had already made the Microsoft 365 decision. Now it can be bought by a business unit, a subsidiary, or a company that runs on Google Workspace. In practice, Copilot can now come into an organization without central IT or the governance team knowing about it. I have seen this before with other AI tools sold as SaaS. A department buys licenses, people like the tool, and the architecture and compliance questions come months later, when many people already use it.

### The reason to buy changes

Inside Microsoft 365, the main reason to buy Copilot was not the model. It was access to your work data: Copilot could see your mail, your meetings, your files, and your chats, within your permissions. The standalone offer has a different focus. It offers models from two providers, document creation in Excel, PowerPoint, and Word, and agent features like Cowork, Code, and Autopilot. That makes it more similar to ChatGPT and Claude, the tools named in the GigaOm comparison.

For many tasks, this is enough. They need a good model and good document creation, but no company data. It does change what you test, though. A pilot of standalone Copilot tells you how good the assistant is. It does not tell you how good Copilot is on your organization's data.

### Customers compare it with other AI tools

Customers who never had Microsoft 365 will compare standalone Copilot with ChatGPT, Claude, and Gemini, not with Microsoft 365 Copilot. The GigaOm numbers in the post show that Microsoft expects this. For architects, it means you should use the same criteria for every tool: models, data handling, identity, admin controls, and cost. Without a published price, the cost part stays open for now.

## Architecture implications

### Work IQ is the real dividing line

For architecture, the most important part of the announcement is about Work IQ. With a Microsoft 365 license, Copilot gets grounding in the organization's work data. Without it, it does not.

Grounding means that Copilot bases its answers on your organization's own data. How well this works depends on where that data lives. An assistant can only answer questions about your organization if it can reach the data behind them. Inside Microsoft 365, Work IQ does this job. Standalone Copilot does not have Work IQ.

This leads to a simple test I will use in workshops. List the ten tasks your users most want help with. For each one, write down where the data for that task lives. If most of the answers are "in Outlook", "in Teams meetings", or "in SharePoint", standalone Copilot is a poor fit for those users, because it cannot use that data through Work IQ. If most of the answers are "general knowledge", "on the web", or "in a document I will paste in", standalone can work well.

| Where the task's data lives | Standalone Copilot | Copilot with Microsoft 365 |
|---|---|---|
| Public web or general knowledge | Good fit | Good fit |
| Content the user brings to the chat | Good fit | Good fit |
| Google Workspace | Via plugins | Not stated in the post |
| Exchange, Teams, SharePoint, OneDrive | Not grounded through Work IQ | Grounded through Work IQ |

### Google Workspace plugins versus built-in grounding

The plugins for Google Drive, Sheets, Tasks, Calendar, and Contacts are the part of the announcement I expect to get the most attention from Google Workspace customers. They are also the part I will test most carefully.

A plugin works differently from built-in grounding. Work IQ is part of Microsoft 365 and grounds Copilot in the organization's work data. A plugin is a connection to another service, which Copilot uses to get data from that service. The post does not explain how the Google plugins work in detail, so I cannot say how they behave in practice. These are the questions I will ask before using them for real work:

* **Which identity does the plugin use?** Does it act with the signed-in user's Google permissions, or with something broader?
* **Who approves the plugin?** Can an admin control which plugins are available, or does each user add them?
* **What does the plugin retrieve?** Does it search across Drive, or only open files the user points to?
* **Where does the retrieved content go?** Is it processed under the same terms as the rest of Copilot?

The announcement does not answer these questions. That is normal for a launch post. It means you should test the plugins in a pilot and not assume how they work. In my experience, connectors work well for narrow requests ("summarize this sheet", "what is on my calendar Thursday") and less well for broad questions that need many sources ("what did we decide about the supplier contract last month"). Users often expect the most help with the broad questions.

### Mixed estates need a clear rule for who gets what

Many of my enterprise customers do not live in one suite. They have a Microsoft 365 core, a subsidiary on Google Workspace, contractors with their own tools, and some teams that never had a Microsoft 365 seat. Standalone Copilot fits into that picture, but it also makes it more complex.

The risk I see is two Copilot experiences in one organization that look similar and behave differently. A user with Microsoft 365 Copilot asks about a meeting and gets an answer. A colleague with standalone Copilot asks the same question and will likely get a weaker answer, because standalone Copilot has no Work IQ grounding on that tenant. Both users call it "Copilot", and the help desk gets the complaint.

If you run a mixed estate, set a rule before the first purchase. A simple version: users whose daily work data is in Microsoft 365 get Copilot with Microsoft 365. Users whose data is elsewhere can get standalone. Exceptions need an owner. Write it down and tell the help desk.

### The data flow question does not go away

Moving Copilot outside Microsoft 365 does not remove questions about data flows. The questions are just different. Inside Microsoft 365, the data stays where it is and Copilot reaches it within the existing permission model. With standalone Copilot, users will bring data to it: they paste text, upload files, or connect plugins. You need to know about each of these data flows.

The post states that the standalone offer comes with enterprise-grade security. It does not describe what that means in detail for data handling, residency, or retention. For a German or EU customer, those details are the first thing the data protection officer will ask about. I will ask Microsoft for these details in writing before a pilot starts.

## Governance implications

### What leaves with Microsoft 365

The post is clear that Purview, Entra, and Agent 365 come with Microsoft 365. They are how Microsoft covers data protection, identity, and agent governance. In a Microsoft 365 Copilot rollout, these three products cover governance:

* **Data protection.** Purview sensitivity labels and policies travel with the content Copilot reads and creates.
* **Identity.** Entra decides who the user is, what they can access, and under which conditions.
* **Agent governance.** Agent 365 gives a place to see and control the agents in the organization.

With standalone Copilot, none of these are part of the same purchase. That does not mean you have no governance. It means governance is not included, and you have to plan how to provide it.

### Agents make governance more important

The governance gap matters more because of what is in the standalone offer. It includes access to Cowork, Code, and Autopilot. These features do more than chat. They carry out work for the user.

When Copilot was mostly a chat assistant, a governance gap meant the risk of a user pasting the wrong document into a prompt. With agents, there are more questions. Which agents run? On whose behalf? With which access? Who can stop them? Inside Microsoft 365, Agent 365 is Microsoft's answer to those questions. In the standalone offer, the post does not say what the equivalent is.

In my projects, customers often underestimate agent governance. The first agents are built by a few keen users, they work, and nobody keeps a list of them. Without Agent 365 in the same suite, keeping that list gets harder.

### How to close the gap

I see three ways. The right one depends on the organization.

**Keep the identity in Entra anyway.** Many organizations that run Google Workspace for productivity still have Entra for identity, for example because of Azure workloads or other Microsoft services. Whether and how the standalone offer can be tied to an existing Entra setup is not covered in the post. It is the first question I would ask Microsoft, because it decides how much of the existing access policy carries over.

**Use the governance stack you already have.** A Google Workspace customer has its own data protection and admin controls. Standalone Copilot sits next to that stack, not inside it. The plugins are the link between the two. Treat them as an integration that needs a security review, the same way you would review any third-party app that gets access to Drive or Calendar.

**Accept the gap for a limited scope.** For a short pilot with a small group, non-sensitive data, and clear rules, weaker governance can be acceptable. The limits are what make it acceptable. Write down which data is allowed, who takes part, and when the pilot ends. Without an end date, a pilot slowly turns into a rollout.

Whatever you choose, I want these questions answered before a standalone purchase goes beyond a few licenses:

| Question | Why it matters |
|---|---|
| How do users sign in? | Decides whether your access policies apply |
| Who can enable plugins? | Plugins are where business data enters |
| How are agents inventoried and stopped? | Cowork, Code, and Autopilot act on the user's behalf |
| What data handling terms apply? | Residency and retention are first questions in the EU |
| Who owns the service internally? | Without an owner, nobody reviews any of the above |

{: .warning }
The announcement does not answer the questions in this table. Treat each one as open until Microsoft gives you an answer for your contract and your region.

## Practical recommendations

### Plan the Copilot Credits side, not only the license

I expect many buyers to miss this part. Cowork, Code, and Autopilot are usage based. The license gives access to them. Usage is a separate cost line, paid in Copilot Credits. I covered the mechanics of that in my [Agent FinOps article](https://holgerimbery.blog/agent-finops-microsoft-ecosystem), and Microsoft documents the meters in the [Copilot Credits Guide](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/ai/CopilotCreditsGuide.pdf).

For standalone Copilot, this matters even more than inside Microsoft 365. The buyer may be a business unit that has never managed a usage-based AI budget. It approves the license, and later the agent usage shows up as a second cost nobody planned for. The more people use the agents, the higher that cost gets.

{: .caution }
A standalone Copilot business case that contains only the license cost is incomplete. Budget for Copilot Credits from the start, name someone who owns that budget, and review usage early, before agent use grows.

Since the post does not state a price for the standalone offer, I cannot put real numbers into this article. But I can describe how I will build the business case. It has three cost lines: the license, Copilot Credits for the expected agent usage, and internal work for the governance and integration tasks described above. The third line often decides whether standalone is really cheaper.

### When standalone makes sense

From what the post describes, I see three scenarios where standalone Copilot fits well.

**Pilots outside the Microsoft 365 tenant.** If you want to test the models, document creation, and agent features with a team that has no Microsoft 365 seat, standalone is now the direct route. Be clear about what the pilot shows. It tests the assistant, not grounding in your work data.

**Mixed estates.** Subsidiaries, contractors, or teams on Google Workspace can get Copilot without a Microsoft 365 rollout. That is useful where the alternative is a separate AI tool from another vendor, with its own contract and its own governance gaps.

**Acquisitions.** After an acquisition, the acquired company often runs on a different stack for months or years. Standalone Copilot can give its people the same assistant as the parent company while the tenant migration is still being planned. When the migration is done, the users move to Copilot with Microsoft 365 and gain Work IQ.

### When standalone does not make sense

Standalone is a poor fit in these cases.

**Users whose work lives in Microsoft 365.** If someone has their mail, meetings, and files in Microsoft 365, standalone Copilot gives them the assistant without the context. For that user, Copilot with Microsoft 365 is the better choice.

**Organizations that need one governance model.** If your compliance requirements need labels, identity policies, and agent governance applied consistently, splitting Copilot across two purchase models creates exceptions you will have to manage.

**Cost-only decisions.** If the only reason for standalone is that it looks cheaper per seat, wait for the price, then add credits and governance effort before you compare. The vendor-cited comparison in the post is not a substitute for your own numbers.

### A short decision checklist

These are the questions I will walk through with customers, in this order:

1. Where does the data for the top ten user tasks live?
2. Do the affected users have Microsoft 365 today, or will they soon?
3. Which identity provider will they sign in with?
4. Who approves and reviews the Google Workspace plugins, if used?
5. Who owns agent governance for Cowork, Code, and Autopilot usage?
6. What is the Copilot Credits budget, and who watches it?
7. What is the price of the standalone offer for your contract?

If question 1 points to Microsoft 365, the answer is usually Copilot with Microsoft 365. Until question 7 has an answer, you cannot finish the business case.

## Conclusion

Copilot without Microsoft 365 changes how organizations can buy Copilot. Teams and companies without Microsoft 365 can now get it, and architects get a new option for pilots, mixed estates, and acquisitions.

The announcement is also clear about what stays with Microsoft 365. Work IQ, Copilot in Outlook, Teams, and the Office apps, and the Purview, Entra, and Agent 365 stack are not part of the standalone offer. With standalone, you get the assistant and its agent features. You do not get grounding in your Microsoft 365 work data or the governance tools that come with it.

That is why I look at data access and governance first. If your users' data lives outside Microsoft 365 and you have answers to the governance questions, standalone is a good option. If their data lives in Microsoft 365, Copilot with Microsoft 365 is the better choice.

Once Microsoft publishes the standalone price, I will add it to my [Copilot pricing article](https://holgerimbery.blog/copilot-pricing-licenses-and-credits) and calculate the costs, license plus credits, for a mixed-estate scenario. Until then, I will use the checklist above when customers ask me about it.

## Sources

- Microsoft Copilot Blog, [Expanding the availability of Copilot](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/expanding-the-availability-of-copilot/4578077), December 1, 2026: availability of Copilot without a Microsoft 365 subscription from December 1, contents of the standalone offer, Google Workspace plugins in the Copilot Plugin Catalog, what Microsoft 365 adds (Work IQ, Copilot in Outlook, Teams, and the Office apps, Purview, Entra, and Agent 365), the cited GigaOm cost comparison, and the absence of a stated price
- Microsoft, [Copilot Credits Guide](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/ai/CopilotCreditsGuide.pdf), December 2026: reference for Copilot Credits and usage-based billing
- GigaOm report as cited in the Microsoft Copilot Blog post above: the 84% and 63% cost comparison. **Not an independent source in this article**, the figures are vendor-cited and the underlying report was not reviewed
- Previous articles on holgerimbery.blog: [Copilot pricing, licenses, and credits](https://holgerimbery.blog/copilot-pricing-licenses-and-credits) and [Agent FinOps in the Microsoft ecosystem](https://holgerimbery.blog/agent-finops-microsoft-ecosystem)
