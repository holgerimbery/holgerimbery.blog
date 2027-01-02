---
layout: post
canonical_url: https://holgerimbery.blog/agent-operations-center-copilot-studio
title: Who Runs Your Agents After Go-Live? Notes on the Agent Operations Center Architecture
description: Building Copilot Studio agents is now the easy part. Microsoft's new agent operations center reference architecture, the Agent Change Tracker, and the capacity guidance show that agent estates need the same operations discipline as any production system. Notes for architects, CoE leads, and IT operations.
date: 27-01-05
author: admin
slug: agent-operations-center-copilot-studio
image: /images/2027/01/danist-soh-dqXiw7nCb9Q-unsplash.jpg
image_caption: Photo by <a href="https://unsplash.com/@danist07?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Danist Soh</a> on <a href="https://unsplash.com/photos/gray-concrete-building-covered-trees-dqXiw7nCb9Q?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>
tags:
  - architecture
  - copilotstudio
  - governance
  - powerplatform
featured: true
toc: true
---

{: .q-left }
> Building a Copilot Studio agent takes days now. Running fifty of them for two years is a different job, and most organizations have not staffed it yet. In December 2026 Microsoft added three pieces of guidance that point at exactly that job: a reference architecture for an agent operations center, the Agent Change Tracker in the Copilot Agent Kit, and an updated article on validating performance and capacity before you scale. This article is my reading of them, what they mean for architecture and governance, and what I am changing in my own customer projects because of them.

## Introduction

Most agent workshops I run spend almost all of their time on building. Which harness, which knowledge sources, which tools, which channel. That is understandable. The maker experience in Copilot Studio has become good enough that a motivated team can get a useful agent in front of users in a short time, and that first demo is where the energy is.

The question that usually comes up late, often after go-live, is a different one. Who gets the call when the agent starts giving wrong answers on a Monday morning? In many organizations the honest answer is "the person who built it". Sometimes that is a business user who built it next to their real job. Sometimes it is a consultant whose contract ended last quarter. Neither is an operations model.

I have seen this pattern with Power Apps and Power Automate for years. A solution starts small, becomes important, and nobody notices the moment it turned into a production system. With agents the same thing happens faster, because agents are easier to build and they talk directly to people. When a flow fails, a process stops. When an agent fails quietly, it keeps talking, and it can keep giving confident answers that are no longer right.

So my thesis for this article is simple. Building agents is now the easy part. Running them is the part that decides whether an agent program survives its second year. Microsoft's December guidance is the clearest sign so far that the product team sees it the same way.

## What Microsoft announced

The announcements are small entries on two Microsoft Learn "What's new" pages. They are easy to miss, so here they are in one place.

The [What's new in Copilot Studio guidance](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/whats-new) page lists three related items for December 2026:

* A new article on tracking agent changes with the **Agent Change Tracker** in the Copilot Agent Kit.
* An updated article, **Validate agent performance and capacity before you scale**.
* A new reference architecture in the Power Platform and Copilot Studio Architecture Center: **Build an agent operations center for Copilot Studio agents with Power Platform**.

The [What's new in the Power Platform Architecture Center](https://learn.microsoft.com/en-us/power-platform/architecture/whats-new) page lists the same agent operations center reference architecture for December 2026. Next to it sits a second new reference architecture that is not about agents at first sight: **Integrate host systems with Dataverse by using Azure Service Bus and Logic Apps**.

| Item | Listed on | Type |
|---|---|---|
| Agent operations center for Copilot Studio agents | Both pages | New reference architecture |
| Agent Change Tracker in Copilot Agent Kit | Copilot Studio guidance | New article |
| Validate agent performance and capacity before you scale | Copilot Studio guidance | Updated article |
| Host systems with Dataverse via Azure Service Bus and Logic Apps | Architecture Center | New reference architecture |

{: .note }
Both pages show the month, December 2026, not an exact publication day. The entries name the articles. They do not describe their content, so for the detailed component list of the reference architecture, read the article itself. What follows in this post is my interpretation and my own practice, not a summary of Microsoft's diagram.

## Why it matters

Each of these items on its own is a normal documentation update. Together they tell a story. Most of the Copilot Studio guidance I used in projects so far was about building: how to design an agent, how to ground it, how to connect tools. An operations center, change tracking, and capacity validation are about something else. They are about the day after go-live, and the two years after that.

I think this shift is overdue, and there is a technical reason why agents need it more than classic apps.

**Agents change behavior without a deployment.** In a classic application the behavior changes when someone deploys new code. Operations teams built their whole discipline around that assumption: change requests, release windows, rollback plans. An agent breaks the assumption in several ways. Someone edits the instructions in the portal. A knowledge source gets a new document, or loses an old one. A connector or an API behind a tool changes its response. The underlying model changes. None of these has to pass through a pipeline, and all of them can change what the agent says to users.

**Agents fail softly.** A broken flow throws an error. A degraded agent still answers. It might answer from an outdated policy document, or it might route more conversations to "I can't help with that" than last month. Classic uptime monitoring will show green the whole time.

**Agent estates grow sideways.** In most tenants I look at, agents are not one big program. They are many small ones, built by different teams in different environments, each with its own owner or no owner at all. You cannot run that with the "one app, one support team" model.

There is also some healthy skepticism to add. A reference architecture is a pattern, not a product. Nobody gets an operations center by reading an article. Someone has to build it, someone has to look at it every day, and someone has to act on what it shows. The title says the operations center is built **with Power Platform**. That has clear advantages, because the people who build agents already know the tools. It also means you use the platform to watch the platform. I want to know what my monitoring does when the environment it lives in has a bad day, and I will look for that answer when I map the reference architecture to a customer tenant.

## Architecture implications

This is where I want to get concrete. I break the topic into four questions: what to monitor, where the data lives, how changes are controlled, and how capacity is proven.

### What an operations center for agents actually monitors

An operations center that only counts sessions is a reporting dashboard, not an operations center. The test I use is simple. For every signal, there must be a person who acts when it moves. If nobody acts, the signal is decoration.

This is the signal set I work with. It is my own list, built from project experience, not Microsoft's component list.

| Signal area | Question it answers | Who acts |
|---|---|---|
| Availability and errors | Are tools, flows, connectors, and sign-ins failing? | IT operations |
| Answer quality | Are answers still correct, and is the share of unresolved or escalated conversations moving? | Business owner |
| Usage and consumption | Who uses which agent, and what does it consume? | CoE, FinOps |
| Change | What changed, when, where, and by whom? | CoE, release owner |
| Capacity and latency | Are response times and throughput still inside what we tested? | IT operations |
| Dependencies | Did a knowledge source, API, or back-end system change or go stale? | Agent owner, system owner |

Two of these rows deserve a comment.

**Answer quality is the hard one.** Errors and latency are easy to measure. Quality is not. In practice I use proxies: escalation rate, the share of conversations that end without resolution, thumbs-down feedback, and a fixed set of test questions that runs on a schedule and compares answers against expected ones. None of these is perfect. Together they catch most regressions before users complain loudly.

**Dependencies are the most underrated row.** In my experience most agent incidents are not caused by the agent. They are caused by something the agent depends on. A SharePoint library gets restructured. An API gets a new version. A back-end system is slow at month end. An operations center that watches only the agent will keep finding symptoms and never the cause.

### Where the operations data lives

An operations center needs data from many environments in one place. That forces a few decisions early.

**Central or per environment.** A central operations environment gives you one view across the estate and one place to set permissions. It also becomes a high-value target, because it collects telemetry, and possibly conversation content, from everywhere. Per-environment monitoring keeps data close to its source but never gives you the estate view. I prefer a dedicated operations environment with strict access, and I treat it like any other production system, with its own ALM and its own owner.

**What you collect.** Conversation transcripts are the richest signal and the most sensitive data. They contain whatever users typed, including personal data they should not have typed. Before I collect transcripts centrally, I want the data protection officer in the room, a clear retention period, and a documented purpose. In Germany, anything that can be used to monitor employee behavior usually needs the works council as well. Plan for that in the project timeline, not at the end.

**Retention and volume.** Agent telemetry grows fast. Decide up front how long you keep detailed data and what you aggregate. Dataverse storage is not free, and an operations center that fills up capacity becomes its own incident.

### Change tracking as an audit and release control

I am most interested in the Agent Change Tracker, because change is where agent operations differ most from classic operations. I have not yet used it in a customer tenant, so I will not describe its features here. What I can describe is what I need from change tracking for agents, and what I will test it against.

I need to answer five questions for any agent in production, at any time:

1. What changed (instructions, topics, knowledge, tools, settings, model)?
2. When did it change?
3. In which environment?
4. Who changed it?
5. Did the change go through the release process, or was it made directly in production?

The fifth question is the important one. Makers can edit agents directly in the portal, and in production that happens more often than anyone admits. A change tracker turns this from a suspicion into a fact. That gives it two different uses.

**As an audit control,** it produces evidence. When an auditor, a regulator, or an internal risk team asks what the agent was instructed to do on a given date, you have an answer. For agents in regulated processes, I expect this question to come up more often, not less.

**As a release control,** it becomes a tripwire. My rule in projects is that every change in production must be traceable to a pipeline run. A change that shows up in the tracker without a matching release is treated as an incident, not as a curiosity. That sounds strict. In practice it is the only way I know to keep "quick fixes in prod" from turning into an agent nobody can explain.

There is a tradeoff. Strict release control slows down the business teams who like the speed of editing in the portal. I accept that for agents that are customer-facing, act autonomously, or touch regulated data. For a team-internal helper agent, it is overkill, and I do not enforce it there.

### Capacity and performance testing before scale-out

The updated article title, "Validate agent performance and capacity before you scale", is a sentence I would put on the wall of every agent program.

The pattern I keep seeing goes like this. A pilot runs with a small, friendly group. Response times are fine, nobody complains, and the rollout to the whole company gets approved. Then the first Monday morning, or the first payroll day, or the first big IT outage, sends many times the pilot load at the agent in a few minutes. That is when you find out where the limits are.

A pilot proves that the agent is useful. It does not prove that the agent holds under load. These are the points I look at before any scale-out step:

* **Realistic conversation mix.** Load tests with one simple question repeated thousands of times tell you nothing. Real traffic mixes short questions, long multi-turn conversations, and conversations that call tools.
* **Peaks, not averages.** Test the worst hour of the busiest day you can predict, not the average day.
* **The back end.** In my experience the agent is rarely the bottleneck. The HR system, the ticketing API, or the on-premises database behind a tool usually is. Those systems were sized for human users clicking through forms, not for an agent calling them on behalf of thousands of people.
* **Degradation behavior.** Decide what the agent should say when a back end is slow or down, and test that it actually says it.

This is where the second December reference architecture, on integrating host systems with Dataverse through Azure Service Bus and Logic Apps, becomes interesting for agent teams too. I have not mapped its content to agent scenarios yet, but the general idea of putting a queue between a fast-moving front end and a slow host system is a well-known way to protect the host system. When agents start to generate real load on old back ends, that kind of decoupling moves from "nice to have" to "needed".

## Governance implications

The organizational question is harder than the technical one. Who owns agent operations: the CoE, IT operations, or the business?

I have seen all three tried as the single owner. Each has a typical failure mode.

| Owner | Strength | Typical failure |
|---|---|---|
| Center of Excellence | Knows the platform and the agents | Small team, no on-call, becomes a bottleneck |
| IT operations | Processes, on-call, incident management | Treats soft failures as "not an incident" and does not understand answer quality |
| Business | Knows what a correct answer is | Loses interest after launch, no operations skills |

My view is that none of them can own it alone, and that the split should follow the signal areas from the table above. This is the model I use with customers.

**The CoE owns the platform.** That means the operations center itself, the standards, the signal definitions, the change tracking, the release process, and the tier model that decides which rules apply to which agent.

**IT operations owns the run** for agents above a defined criticality. That means monitoring availability, errors, capacity, and dependencies, with the normal incident and on-call processes. Agents go into the service catalog like any other service.

**The business owns the content and the answer quality.** Every production agent has a named agent owner in the business. That person is accountable for whether the answers are right, reviews quality signals on a fixed schedule, and approves content changes.

The tier model is what makes this workable. Not every agent needs IT operations on call. The criteria I use to place an agent in a tier are:

* **Audience.** Internal team, whole company, or external customers.
* **Autonomy.** Does it only answer, or does it take actions in other systems?
* **Data sensitivity.** Does it touch personal, financial, or regulated data?
* **Business impact.** What happens if it is wrong or unavailable for a day?

An internal FAQ agent for a team of twenty stays with its business owner and the CoE standards. A customer-facing agent that creates orders goes into IT operations with full change control and capacity testing. Most agents end up somewhere in between, and that is fine, as long as the tier is decided on purpose and written down.

{: .important }
An agent without a named business owner should not go to production. When the owner leaves, the agent needs a new owner or a retirement date. Orphaned agents are the single most common governance gap I find in tenant reviews.

## Practical recommendations

This is what I do in customer projects, and what I am adding now that the December guidance is out.

**Start with an inventory.** Before anyone designs an operations center, I want a list of every agent in production: name, environment, owner, audience, and what it connects to. In most tenants this list does not exist, and building it is already a useful result.

**Assign tiers and owners.** Every agent gets a tier based on the criteria above and a named business owner. Agents without an owner get a deadline.

**Define a minimum signal set per tier.** The lowest tier gets usage and error monitoring. The highest tier gets the full set, including scheduled quality tests and dependency checks. Each signal has a named person who acts on it.

**Turn on change tracking and make production edits the exception.** For the higher tiers, every production change must come from a pipeline. The Agent Change Tracker is the first thing I will test against the five questions above.

**Run a capacity test before every scale-out step.** Not just before go-live. Every time the audience grows significantly, the test runs again, including the back-end systems.

**Build the operations center in its own environment.** With its own ALM, its own owner, restricted access, and a clear retention policy for telemetry and transcripts. Involve data protection and, in Germany, the works council early.

**Review monthly.** A short monthly review with the CoE, IT operations, and the agent owners of the top-tier agents: incidents, changes, quality trends, capacity. This meeting is where the operations center earns its cost.

Next, I am mapping the Microsoft reference architecture against the signal set and ownership model in this article, and I will run the Agent Change Tracker against a test environment with deliberate direct edits in production to see what it catches. I will write about both.

## Conclusion

None of this is a big launch. It is a handful of entries on two documentation pages, and together they say something that experienced operations people already know: anything that real users depend on needs monitoring, change control, capacity planning, and clear ownership. Agents are no exception. They need this more, because they change without deployments and fail without errors.

The technical building blocks are arriving: a reference architecture for the operations center, a change tracker in the Copilot Agent Kit, and guidance on capacity validation. The harder part is organizational. Someone has to own the run, and that decision is better made before the first incident than during it.

A good next step is to pick your most important production agent and answer three questions for it today: who gets the call when it gives wrong answers, what changed in it during the last month, and how much load it was tested for. If any of those answers is "I don't know", that is where your agent operations center starts.

## Sources

* Microsoft Learn, [What's new in Copilot Studio guidance](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/whats-new), December 2026 entries: the new article on the Agent Change Tracker in the Copilot Agent Kit, the updated article on validating agent performance and capacity before scaling, and the new reference architecture for an agent operations center for Copilot Studio agents with Power Platform
* Microsoft Learn, [What's new in the Power Platform Architecture Center](https://learn.microsoft.com/en-us/power-platform/architecture/whats-new), December 2026 entries: the agent operations center reference architecture and the new reference architecture on integrating host systems with Dataverse by using Azure Service Bus and Logic Apps
