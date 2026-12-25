---
layout: post
canonical_url: https://holgerimbery.blog/claude-5-6-copilot-foundry-github-data-retention
title: "One Model Family, Four Sets of Rules: What Claude 5.6 in Copilot, Foundry and GitHub Means for Your Data"
description: Claude Opus 5.6 and Claude Sonnet 5.6 now show up in Microsoft 365 Copilot, Copilot Studio, Microsoft Foundry, and GitHub Copilot, and the data protection terms are not the same everywhere. What that means for architects, admins, DPOs, and works councils, and why enabling a model is now a governed change.
date: 26-12-29
author: admin
slug: claude-5-6-copilot-foundry-github-data-retention
image: https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/2026/12/armina-arhm-ZfoNCY3kX74-unsplash.jpg
image_caption: Photo by <a href="https://unsplash.com/@a__arhm?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">armina arhm</a> on <a href="https://unsplash.com/photos/a-group-of-black-pieces-of-metal-sitting-on-top-of-a-table-ZfoNCY3kX74?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>
tags:
  - copilotstudio
  - githubcopilot
  - governance
  - microsoft365copilot
featured: true
toc: true
---

{: .q-left }
> Claude Opus 5.6 and Claude Sonnet 5.6 arrived in Microsoft 365 Copilot, Copilot Studio, Microsoft Foundry, and GitHub Copilot within two days of each other. It is one model family, but it does not come with one set of data protection terms. In this article I map out which rules apply where, explain "subprocessor" and "data retention opt in" in words a works council can work with, and describe why I now handle enabling a model as a governed change and not as a switch in an admin center.

## Introduction

For most of the last two years, picking a model in Copilot was a quality question. You tried a few prompts, compared the answers, maybe looked at speed, and moved on. The contract underneath did not move, because Microsoft was the party processing your data no matter which model name sat in the dropdown.

With Claude 5.6 that is no longer true in every case. Which model you pick, where you pick it, and what kind of organization you are now decide which data protection terms apply. Sonnet 5.6 in Microsoft Copilot runs under Microsoft's Data Protection Addendum, with Anthropic acting as a subprocessor. Opus 5.6 runs under the same arrangement only for eligible organizations. Everyone else has to opt in to data retention before Opus 5.6 can be used at all. GitHub Copilot has its own default again, and the Foundry announcement does not speak to retention for this release.

I read the three announcements side by side, and my conclusion is easy to say and harder to put into practice. Enabling a model is now a change that needs a data protection review. It is not a feature toggle you flip because a handful of power users asked for the "smart model" in the picker.

This article is for the people who will be asked "can we turn this on?" in January. In my projects that is usually a mix of an enterprise architect, a Microsoft 365 admin, a GitHub org admin, the data protection officer (DPO), and, in Germany, very often the works council. They all need the same picture, and right now that picture is spread across three blogs.

## What Microsoft announced

There were three announcements, published on December 21 and December 22, 2026. I go through them one by one, because the details differ in ways that matter.

### Microsoft 365 Copilot and Copilot Studio

On December 22, the Microsoft Copilot Blog announced that Claude Opus 5.6 and Claude Sonnet 5.6 are rolling out to eligible users in Copilot Cowork, Copilot Studio, Copilot Chat, Word, Excel, and PowerPoint. Microsoft adds that availability may vary by region and organization, so "rolling out" does not mean every tenant sees both models on the same day.

Both models are connected to Work IQ, which gives them access to files, meetings, chats, and business data. This is the part that makes the data protection discussion real. These are not models answering general questions in a sandbox. They work on the content your employees produce every day.

Admins control access to Anthropic models from the Microsoft 365 admin center. That is the switch. What sits behind the switch depends on the model:

* **Sonnet 5.6.** Available with Anthropic acting as a Microsoft subprocessor. That means no data is retained by Anthropic, and Microsoft's Product Terms and Data Protection Addendum apply.
* **Opus 5.6.** Available with Anthropic as subprocessor for eligible organizations. All other organizations must explicitly opt in to data retention to enable Opus 5.6.

Data retention is off by default for all customers. So nobody ends up with retention by accident. But if you are not in the eligible group and you want Opus 5.6, someone in your organization has to make a conscious decision to switch retention on.

### GitHub Copilot

On December 21, the GitHub Changelog announced that both models are generally available in GitHub Copilot. The retention story here is phrased differently. Opus 5.6 requires data retention by default, for Anthropic's safety classifiers. Zero data retention (ZDR) is available for eligible enterprises. For organizations without ZDR, Opus is off by default, and an admin has to review a retention notice before enabling it.

Plan availability is also split:

| Model | GitHub Copilot plans |
|---|---|
| Opus 5.6 | Pro+, Max, Business, Enterprise |
| Sonnet 5.6 | Pro, Pro+, Max, Business, Enterprise |

Both models are billed at the provider's list price under usage-based billing.

### Microsoft Foundry

Also on December 21, the Microsoft Foundry Blog announced both models in Foundry. Microsoft's guidance is to route the hardest problems to Opus 5.6 and the routine steps at scale to Sonnet 5.6. Sonnet 5.6 comes with expanded safeguards in biology and cryptanalysis, and developers can set up fallbacks, so that a flagged request is retried on a different Claude model.

I am deliberately not going to describe the retention terms for Foundry deployments of these models. The announcement does not cover them in the part I am working from, and a data protection article is the wrong place to guess. If you plan a Foundry deployment, get those terms for your own subscription and deployment type in writing before you go to production.

## Why it matters

### The model picker now has contract consequences

Until now, a user choosing a model in Word or Copilot Chat was making a quality choice. With Opus 5.6 in a tenant that is not eligible for the subprocessor setup, the same choice only exists because the organization accepted data retention. The user does not see that. They see a model name and maybe a short description. The decision that matters was made earlier, in the admin center, and it should have been made by people who understand what they agreed to.

This is the core shift. The admin center switch is no longer purely a product setting. For Opus 5.6 outside the eligible group, it is the technical side of a data protection decision.

### "Eligible" carries a lot of weight

Both the Copilot and the GitHub announcements use the word eligible. Eligible organizations get Opus 5.6 with Anthropic as subprocessor in Microsoft Copilot. Eligible enterprises get zero data retention in GitHub Copilot. Your users have no idea which group you are in, and in my experience many admins will not know it offhand either.

So the first job is not to enable anything. It is to find out where your organization stands on both surfaces, separately. Being eligible on one does not tell you anything about the other, because the announcements describe them as separate programs. Ask your Microsoft and GitHub contacts directly and write the answer down.

### Same vendor, different defaults

Line up the two Opus defaults and you see the problem:

* In Microsoft Copilot, data retention is off by default, and Opus 5.6 is simply not available to a non-eligible organization until it opts in.
* In GitHub Copilot, Opus 5.6 requires retention by default for safety classifiers, and it stays off for non-ZDR organizations until an admin reviews the retention notice.

Both end up "off until someone acts". The path to "on" is different, the admin who acts is different, and the reason given for retention is spelled out in one place (safety classifiers in GitHub) and not in the other. A developer who uses Copilot Chat in the morning and GitHub Copilot in the afternoon may work with the same model family under two different arrangements on the same day. That is fine if it was decided on purpose. It is a problem if it just happened.

### Work IQ raises the stakes

Because Work IQ connects both models to files, meetings, chats, and business data, the content flowing through Claude in Microsoft 365 is real business content. If you opt in to retention to get Opus 5.6, that is the kind of content the decision is about. Not demo prompts. Meeting content, customer files, internal chats. Anyone who reviews the opt in should picture a normal working day in your tenant, not a test prompt.

### Plain words for the DPO and the works council

When I explain this to non-technical stakeholders, I avoid the product language and use the following.

**What "subprocessor" means here.** Microsoft stays your processor. Microsoft's Product Terms and the Data Protection Addendum, the contract you already signed for Microsoft 365, continue to apply. Anthropic works on Microsoft's behalf and under Microsoft's rules, a bit like a subcontractor on a building site who works under the general contractor's contract. Per Microsoft's announcement, Anthropic does not retain the data in this setup. For most DPOs this is a familiar pattern, because Microsoft already uses subprocessors for other services.

**What "opt in to data retention" means here.** Your organization explicitly agrees that data can be kept, beyond simply processing the request, so that Opus 5.6 can be offered to you. That is a different processing situation from the subprocessor case, and it is a decision your organization owns. In GitHub's case the stated purpose is Anthropic's safety classifiers. Before anyone signs off, a DPO will want answers to the usual questions: what data is kept, for how long, where, for which purpose, who can access it, and whether the record of processing activities or an existing data protection impact assessment has to change. Get those answers from the official documentation and keep them with the decision.

**What it means for a works council.** If your works agreement for Microsoft 365 Copilot describes the processing setup, check whether opting in to retention changes what it describes. A works agreement that was written around "Microsoft processes the data under the DPA" may not cover "a model provider retains data". That is a conversation to have before the switch is flipped, not after a user mentions it in a team meeting.

## Architecture implications

### A matrix you can put on one slide

This is the matrix I use to explain the situation. It covers only what the three announcements state. The empty spots are deliberate.

| Surface | Model | Retention default | Who switches it on |
|---|---|---|---|
| Microsoft 365 Copilot and Copilot Studio | Sonnet 5.6 | Anthropic as subprocessor, no retention by Anthropic, Microsoft DPA applies | Admin in the Microsoft 365 admin center |
| Microsoft 365 Copilot and Copilot Studio | Opus 5.6 (eligible orgs) | Anthropic as subprocessor | Admin in the Microsoft 365 admin center |
| Microsoft 365 Copilot and Copilot Studio | Opus 5.6 (all other orgs) | Retention off, Opus needs an explicit retention opt in | The organization opts in, then the admin enables it |
| GitHub Copilot | Opus 5.6 | Retention required by default for safety classifiers, ZDR for eligible enterprises | Admin, after reviewing the retention notice (non-ZDR orgs) |
| GitHub Copilot | Sonnet 5.6 | Not stated in the changelog | GitHub admin, by plan |
| Microsoft Foundry | Opus 5.6, Sonnet 5.6 | Not covered in this article | Owner of the Foundry project or deployment |

Two things stand out when I put this in front of a customer team. First, there are at least three different admin roles involved, and they rarely sit in the same team. Second, the row that causes the most discussion is the third one, because it is the only place where getting a model means accepting a change in terms.

### Model choice in Copilot Studio agents

Copilot Studio is where I expect most of the trouble. In Microsoft 365 Copilot, an individual user picks a model for their own work. In Copilot Studio, the person building the agent usually decides which model the agent uses, and that agent may then run for hundreds or thousands of people who never see that choice.

That raises two questions I now ask in every agent review:

* **Who picked the model, and why?** "It gave the best answers in testing" is a valid reason, but it is only half the story.
* **Does the agent owner know the terms of that model?** In a non-eligible organization that opted in to retention for Opus 5.6, an agent built on Opus inherits that retention decision for every conversation it handles. The maker may not know this. The users of the agent certainly do not.

I treat the model as part of the agent's design, written down next to the knowledge sources, the connectors, and the authentication setup. When an agent moves from a maker's environment to a shared or production environment, the model and its terms are part of that review. If your organization has not opted in, the question answers itself for Opus. If it has, the question becomes whether this particular agent, with this particular data, should be the one using it.

### Safety fallbacks change what you tested

The Foundry announcement describes fallbacks: if a request is flagged, it can be retried on a different Claude model. From a user's point of view that is a good thing. They get an answer instead of an error. From an architecture point of view, it means the answer may come from a model you did not primarily test against.

That has practical consequences:

* **Testing.** Your evaluation set has to cover the fallback path, not only the main model. If Sonnet 5.6 is the primary model and a request falls back to another Claude model, the quality, tone, and format of that answer need to be acceptable too.
* **Audit.** When someone asks later "why did the system say this?", you need to know which model answered. Build your logging so that every response records the model that actually produced it, not the model you configured first.
* **Terms.** The fallback target should sit inside the same approved set as the primary model. A fallback chain that crosses into a model you have not reviewed is a governance gap, even if it is technically convenient.

The expanded safeguards in Sonnet 5.6 for biology and cryptanalysis matter here. Most enterprise workloads will never touch those areas. But if you work in life sciences, or your security team uses AI around cryptography, plan for more flagged requests than you are used to, and therefore for the fallback path being used more often. Test with realistic content from those teams before you promise them anything.

Fallbacks are something developers set up, so they are a design decision, not a hidden platform behavior. That is good news. It means you can document them, test them, and review them like any other part of the design.

### Routing by difficulty crosses a line in some tenants

Microsoft's guidance in the Foundry post is to send the hardest problems to Opus 5.6 and routine steps at scale to Sonnet 5.6. From a cost and speed point of view, that is a sensible pattern, and I use similar routing in my own designs.

The catch shows up when you carry that pattern into Microsoft 365. For a non-eligible organization, Sonnet 5.6 and Opus 5.6 do not sit under the same terms there. A router that sends "hard" requests to Opus is then also a router that sends those requests into a retention setup. Whether a request counts as hard is decided by a prompt or a classifier, not by your DPO. My rule is simple: a routing design should stay inside one set of approved terms. If both models are approved for the same data, route freely. If they are not, the routing logic has become a data protection control, and it needs to be treated as one.

### Cost: two meters for one model family

Cost runs on different meters depending on the surface. In GitHub Copilot, both models are billed at the provider's list price under usage-based billing. In Microsoft 365 Copilot and Copilot Studio, Claude usage sits in the Copilot Credits world that I covered in my [article on Copilot pricing, licenses, and credits](https://holgerimbery.blog/copilot-pricing-licenses-and-credits) and in the [Agent FinOps follow-up](https://holgerimbery.blog/agent-finops-microsoft-ecosystem).

I am not going to put numbers on this here, because the announcements do not give any. The architectural point is that the same model family shows up in at least two budgets, owned by different teams. A developer team that leans on Opus 5.6 in GitHub Copilot will see it on a usage bill. A business unit that builds Copilot Studio agents on Claude will see it in credit consumption. If your FinOps reporting looks at only one of those, you are missing part of the picture. And the "hardest problems to Opus" routing advice has a cost side too: the share of traffic you classify as hard drives the bill.

## Governance implications

### Enabling a model is a change, not a setting

The biggest governance change is a mindset change. In most organizations I work with, enabling a new model in Copilot has so far been handled like enabling a new feature. Someone reads the message center post, checks that nothing breaks, and switches it on.

For Claude 5.6, I handle it the way I would handle onboarding a new service that processes company data. The change request names the surface, the model, the terms that apply in your tenant, the retention status, and who approved it. That is a short document, not a project. But it has to exist, and it has to be signed by someone who is allowed to make data protection decisions.

### Three switches, three owners

Looking at the matrix, there is no single "Claude switch" in a typical enterprise. There is the Microsoft 365 admin center, there is the GitHub organization or enterprise settings, and there is whoever owns the Foundry projects. These are often three different teams with three different reporting lines.

Nobody owns "Claude" as a whole. That is the gap I see most often in governance setups: each team makes a reasonable local decision, and nobody looks at the combined result. A light fix is to agree that all three switches go through the same review, with the same DPO contact, using the same matrix.

### The GitHub retention notice deserves a real reader

The GitHub Changelog says admins must review a retention notice before enabling Opus 5.6 in non-ZDR organizations. In practice, that admin is often a platform engineer who wants to unblock developers. That is not a criticism. It is just not the person who should decide on data retention alone. Make sure the notice reaches the DPO, and keep a copy of what was accepted and when.

### Keep the paperwork in step

If you opt in to retention anywhere, check whether the following need an update:

* the record of processing activities,
* an existing data protection impact assessment for Copilot or GitHub Copilot,
* the works agreement, where one exists,
* the internal guidance that tells employees which tools are approved for which data.

The last point is easy to forget. If Opus 5.6 is approved in GitHub Copilot under retention but not in Microsoft 365 Copilot, developers need to know that. One sentence in the internal guidance is enough, but it has to be there.

### Plan for the next wave

Claude 5.6 is the first model wave where I see this split clearly. I do not expect it to be the last. Eligibility can change, terms can change, and the next model may come with its own rules. A review process that you set up now will pay for itself with the next release, because you will only need to update one row in the matrix instead of starting the discussion from scratch.

## Practical recommendations

This is the order I am working through with teams in January. None of it is complicated. Most of it is about doing things in the right sequence.

**1. Find out your eligibility on each surface.** Ask whether your organization is eligible for Opus 5.6 with Anthropic as subprocessor in Microsoft 365 Copilot, and whether you are eligible for zero data retention in GitHub Copilot. Write both answers down. They decide which rows of the matrix apply to you.

**2. Start with Sonnet 5.6 in Microsoft 365 Copilot.** Here the terms are the clearest: Anthropic as subprocessor, no data retained by Anthropic, Microsoft's Product Terms and DPA apply. If your organization has already approved Anthropic models under that setup, Sonnet 5.6 is the low-friction starting point. I still let the DPO confirm it, because "it is under the DPA" is a statement they should own, not me.

**3. Hold Opus 5.6 until the retention question is answered.** For eligible organizations, Opus 5.6 sits under the subprocessor setup and can follow the same path as Sonnet. For everyone else, the opt in is a decision for the DPO and, where relevant, the works council. I do not let a pilot group's enthusiasm make that decision.

**4. In GitHub Copilot, route the retention notice to the right people.** Check which plans your developers are on, since Opus 5.6 is not on Pro. Then get the retention notice reviewed by someone with data protection authority before enabling Opus in a non-ZDR organization. Set a budget expectation for usage-based billing at the same time, so nobody is surprised by the first invoice.

**5. Make the model part of every Copilot Studio agent's design.** The model, the reason for picking it, and the terms that apply are documented with the agent. The publishing review checks them. If an agent uses Opus 5.6 under a retention opt in, the agent owner signs off that they understand what that means for the data the agent handles.

**6. In Foundry, design and test the fallback chain on purpose.** Write down which model falls back to which. Test the fallback path with realistic content, especially for teams working near biology or cryptanalysis. Log the model that actually answered. And clarify the retention terms for your Foundry deployment in writing before anything goes to production, since I am not assuming them.

**7. Give the works council and the DPO one page per surface.** Not the full matrix with every footnote. One page that says: this surface, these models, these terms, this is what changes for employees. In my experience, that page does more for approval speed than any slide deck about model quality.

## Conclusion

Claude Opus 5.6 and Claude Sonnet 5.6 are a welcome addition. Having more than one model family available inside Microsoft 365, Copilot Studio, Foundry, and GitHub Copilot gives architects real options, and Microsoft's own advice to split hard and routine work between Opus and Sonnet makes sense.

What changed is not the quality bar. It is the fact that the model choice now carries terms with it. Sonnet 5.6 in Microsoft Copilot stays under Microsoft's DPA. Opus 5.6 does so only for eligible organizations, and everyone else has to opt in to retention. GitHub Copilot has its own default and its own retention notice. Foundry needs its own clarification. Four surfaces, and they do not share one rulebook.

The next step I am taking is simple: put the matrix from this article on one page, fill in the column for your own tenant, and walk the DPO and the works council through it before anyone switches Opus 5.6 on. That conversation takes an hour. Undoing a retention decision that nobody owned takes a lot longer.

## Sources

* Microsoft Copilot Blog, [Available today: Anthropic's Claude Opus 5.6 and Claude Sonnet 5.6 in Microsoft Copilot](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-anthropics-claude-opus-5-6-and-claude-sonnet-5-6-in-microsoft-co/4584239), December 22, 2026: rollout to Copilot Cowork, Copilot Studio, Copilot Chat, Word, Excel, and PowerPoint; regional and organizational availability; Work IQ grounding; admin control in the Microsoft 365 admin center; Sonnet 5.6 with Anthropic as subprocessor under Microsoft's Product Terms and DPA; Opus 5.6 eligibility and the retention opt in; retention off by default
* Microsoft Foundry Blog, [Claude Opus 5.6 and Claude Sonnet 5.6 now available in Microsoft Foundry](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/claude-opus-5-6-and-claude-sonnet-5-6-now-available-in-microsoft-foundry/4583401), December 21, 2026: availability in Foundry; routing guidance for Opus 5.6 and Sonnet 5.6; expanded safeguards in biology and cryptanalysis; fallbacks to a different Claude model for flagged requests
* GitHub Changelog, [Claude Opus 5.6 and Claude Sonnet 5.6 in GitHub Copilot](https://blog.github.com/changelog/2026-12-21-claude-opus-5-6-and-claude-sonnet-5-6-in-github-copilot/), December 21, 2026: general availability; Opus 5.6 retention default for safety classifiers; zero data retention for eligible enterprises; retention notice for non-ZDR organizations; plan availability; usage-based billing at provider list price
* Earlier articles on this blog, [Copilot pricing, licenses, and credits](https://holgerimbery.blog/copilot-pricing-licenses-and-credits) and [Agent FinOps in the Microsoft ecosystem](https://holgerimbery.blog/agent-finops-microsoft-ecosystem): background on Copilot Credits and agent cost management
