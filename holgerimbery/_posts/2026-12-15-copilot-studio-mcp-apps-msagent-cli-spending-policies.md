---
layout: post
canonical_url: https://holgerimbery.blog/copilot-studio-mcp-apps-msagent-cli-spending-policies
title: "Copilot Studio in December: MCP Apps, a Real CLI and Budget Controls in One Release"
description: "The December 2026 Copilot Studio update adds MCP apps, the msagent CLI, spending policies in the Microsoft 365 admin center, and memory as a GA feature. What it means for enterprise architects who want to build, review, and budget agents like software."
date: 26-12-15
author: admin
slug: copilot-studio-mcp-apps-msagent-cli-spending-policies
image: /images/2026/12/karthik-balakrishnan-Y4zNMW3pQAs-unsplash.jpg
image_caption: Photo by <a href="https://unsplash.com/@karthikb351?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Karthik Balakrishnan</a> on <a href="https://unsplash.com/photos/man-and-woman-laughing-at-smartphone-Y4zNMW3pQAs?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>
tags:
  - agentaccounts
  - alm
  - copilotstudio
  - finops
  - governance
  - mcp
  - memory
  - msagent
  - powerplatform
featured: true
toc: true
---

{: .q-left }
> In my article on [multi-agent orchestration and harnesses](https://holgerimbery.blog/multi-agent-orchestration-copilot-studio-harnesses) I said the harness is the first thing to decide when you build a serious Copilot Studio agent. The December update adds three things around that decision. MCP apps let a tool show its own interface in the chat. The msagent CLI puts agent source files into Git and pull requests. Spending policies put cost limits into the Microsoft 365 admin center. In this article I go through each of them, the questions I still have, and how I plan to use them with my enterprise customers.

## Introduction

I read the Copilot Studio update every month. Usually I note two or three items for customers and move on. This month I spent more time on it.

The [December post on the Microsoft Copilot Blog](https://www.microsoft.com/en-us/copilot/blog/copilot-studio/new-and-improved-mcp-apps-msagent-cli-and-other-powerful-agent-capabilities-in-microsoft-copilot-studio/) was written by Jason Moore and published on December 9, 2026. When I put its items next to each other, I see Copilot Studio moving closer to a platform that engineering teams can work with in the way they are used to.

Copilot Studio has always been good at getting a first agent running quickly. It was weaker at what comes after that first agent. How do you review a change? How do you see what changed last month? How do you control what each team spends? Which identity does the agent use when it acts? In my projects, these questions decide whether an agent goes live or stays a pilot.

Three items in this release deal with exactly these questions:

* **MCP apps.** A connected tool can show its own interface inside the conversation.
* **The msagent CLI.** Developers can build, test, evaluate, and deploy agents from the terminal, with version control and pull request reviews in GitHub.
* **Spending policies.** Admins can set cost limits per agent or per environment in the Microsoft 365 admin center.

If a team uses all three, they can build, review, and budget agents much like they do with other software. If they use only one, gaps remain. I come back to those gaps later.

Not everything here is ready for production. Some items are generally available, some are in preview, and one is in Frontier preview. When a customer asks me "can we use this now?", the status table below is the first thing I show them.

## What Microsoft announced

The blog post covers more than the three items above. Here is the full list with the status Microsoft gives for each one.

| Capability | Status | What it does |
|---|---|---|
| MCP apps | Preview | Agents show interactive interfaces from connected MCP servers in Microsoft Copilot conversations |
| Memory | Generally available | Agents keep useful context across conversations and automated runs |
| Agent accounts | Frontier preview | An agent gets its own Microsoft 365 identity in Teams and Outlook |
| Browser-based computer use | Available on the Microsoft Copilot harness | Agents use Microsoft Edge to work in web applications |
| Customer conversation harness | Generally available | A harness for agents that talk to external audiences |
| msagent CLI | Preview | Build, test, evaluate, and deploy agents from the terminal |
| Power Platform Admin plugin for Cowork | Preview | Admins ask questions about their Power Platform estate in natural language |
| Copilot Studio spending management | Opt-in | Spending policies per agent or environment, with limits, alerts, and Copilot Credit monitoring in the Microsoft 365 admin center |

Some details matter for the rest of this article, so here they are in a bit more depth.

**MCP apps.** The post says app content "runs in a sandboxed environment". Tool access stays under the existing connection and authentication controls. Makers can test the app in Copilot Studio before they publish the agent.

**Memory.** Makers can guide what an agent remembers, based on what the agent is for. Users keep control over their personal memories.

**msagent CLI.** A developer can start with an empty project folder and end with a deployed agent, all from the terminal. The CLI runs multiturn tests and evaluations and works with coding assistants like GitHub Copilot. Agent source files can go into a remote repository, and changes can be reviewed in GitHub pull requests.

**Spending policies.** This is opt-in. Admins can set policies for agents or environments, set limits and alerts, and watch Copilot Credit consumption in the Microsoft 365 admin center.

**The AMA.** Microsoft is running an Ask Me Anything on the Power Platform Community forum from December 9 to December 16, 2026. If you read this on the day it comes out, you still have one day to post questions. Mine are near the end of this article.

The blog post shows the state on one day. For the current status of each feature, I check the [What's new in Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/whats-new) page on Microsoft Learn, because Microsoft updates it when features change stage.

## Why it matters

I look at this release from the side of the people who have to run agents once the demo is over.

### Maker tools and engineering practice

At most of my customers, Copilot Studio agents start in a business team. Someone builds an agent in the browser, it works, and colleagues start using it. A few weeks later people ask: who changed the instructions? Why does the agent answer differently now? Can we go back to the old version? Did anyone look at the new knowledge source before it went live?

Power Platform answers some of this with solutions, environments, and pipelines. But the agent itself was mostly edited in the web designer. The "review" was usually one person clicking through the designer and saying it looked fine. A software team would not call that a review.

With the msagent CLI, agent source files can live in a repository. Then every change shows up as a diff, and a diff can be reviewed, commented on, approved, or rejected. This matters a lot once more than one person works on the same agent.

### Tools with their own interface

Until now, a tool call returned data, and the agent turned that data into text, a card, or a table. The person who built the agent decided how things looked.

With MCP apps, part of that decision moves to whoever owns the MCP server. The tool can bring its own interactive interface into the conversation. Microsoft's example is a project manager who looks at milestones and charts inside the chat, instead of switching between the chat, a project tool, and a dashboard.

Users will like this. For architects, it raises a question: who owns the user experience of the agent now? If three MCP servers each bring their own interface, the agent ends up hosting front ends built by other teams. I go into this in the architecture section.

### Cost control in the admin center

This change is more about organization than technology. Copilot Studio consumption came up with almost every enterprise customer I talked to this year. I wrote about the pricing model in [Copilot pricing, licenses, and credits](https://holgerimbery.blog/copilot-pricing-licenses-and-credits) and about cost management in [Agent FinOps in the Microsoft ecosystem](https://holgerimbery.blog/agent-finops-microsoft-ecosystem). The problem was rarely the price per credit. The problem was that nobody could say which agent spent what, and there was no simple way to stop one agent from using up another team's budget.

Spending policies per agent or environment, with limits and alerts, give admins that control. They sit in the Microsoft 365 admin center, which Microsoft 365 admins use every day. Many of them rarely open the Power Platform admin center, so this location helps.

### Memory is now GA

An agent that remembers things across conversations and runs keeps state. State has to be planned, governed, and sometimes deleted. Now that memory is generally available, customers will use it in production, so these questions need answers today.

## Architecture implications

This is where most of my customer time goes, so I take the items one by one.

### MCP apps: when a tool brings its own interface

Most architects have seen an MCP server as a back-end topic so far. You expose tools, the agent calls them, and you think about authentication, rate limits, and which data the tools can reach. With MCP apps, the server also delivers a piece of user interface that runs inside Microsoft Copilot.

Microsoft says the app content runs in a sandbox and tool access follows the connection and authentication controls. That is a good start, but I still want to review more. These are the questions I am adding to the checklist for every MCP app a customer wants to turn on:

* **Who hosts the MCP server, and who can change it?** The interface comes from the server. So if the server changes, users see something different in your agent, even though nobody touched the agent. You depend on a release you do not control.
* **What can the sandboxed content reach?** I want to know which network calls the app content can make, and whether data a user types into the app can leave the tenant that way. The blog post does not go into this, so I will test it and ask.
* **Which identity do the tool calls use?** "Connection and authentication controls" can mean different setups. For each app I check whether the tool calls run with the user's own credentials or with a shared connection set up by the maker. With a shared connection, users may see data they should not see.
* **How does context flow from the app to the agent?** The post says the app can retrieve information, call tools, and share context with the agent. So content from the app ends up in what the agent works with. I treat that content like any other outside input: I do not trust it by default.
* **How is the app tested before publishing?** Makers can test in Copilot Studio before they publish. I want that test to be repeatable, not a manual click-through. This is one place where the CLI and MCP apps fit together.

I think MCP apps fit best for internal business systems, where the same organization owns the agent and the MCP server. With third-party MCP servers, the interface adds more risk and more change on top of what the tool already brings. While the feature is in preview, I will be careful there.

There is also a usability point. If one agent hosts several MCP app interfaces, users get several different designs and ways of working in one chat. For an agent with a broad audience, decide early which tasks get an app interface and which stay in normal conversation. A tool does not need its own interface just because the option exists.

### The msagent CLI and existing Power Platform pipelines

The CLI is the item I am most interested in. It also leaves the most open questions for enterprise ALM.

Many of my customers already have ALM for Power Platform in place. Solutions carry the components, separate environments are used for dev, test, and production, and Power Platform pipelines, Azure DevOps, or GitHub Actions move solutions between them. Copilot Studio agents fit into this as solution components.

The msagent CLI adds a second way of working: agent source files in Git, changed locally, reviewed in pull requests, and deployed from the terminal. Both ways can work. I expect problems when a team uses both for the same agent without a clear rule.

These are the questions I am working on:

* **What is the source of truth?** If a maker edits the agent in the designer and a developer edits the files in Git, which version wins? I want one written answer per agent.
* **How does a CLI deployment fit with solutions?** I need to see how agents deployed with the CLI show up in environments that are managed with solutions and pipelines. That includes connection references and environment variables. Until I have tested this, I will not use both deployment paths for the same agent.
* **Where do evaluations run?** The CLI can run multiturn tests and evaluations, so they could run in a CI pipeline and block a pull request that fails. I want to know which credentials and which environment those runs use, and what they cost.
* **What does a reviewer see?** A pull request only helps if the diff is readable. If a change to the instructions or a topic shows up as a clean diff, reviews will work. If it shows up as large generated files, people will approve without reading.

Which way a team works depends more on the team than on the agent. This is the rough split I use:

| Criterion | Designer and solution pipelines | msagent CLI and Git |
|---|---|---|
| Who builds | Makers in a business team | Developers or a platform team |
| Change review | Manual check in the designer | Pull request with a diff |
| Testing | Test pane, manual | Multiturn tests and evaluations in a pipeline |
| Release status | Established | Preview |
| Good fit | Department agents, frequent small changes | Business-critical agents, several contributors |

One more thing. The blog post mentions coding assistants like GitHub Copilot working through the CLI. That is useful. It also means an AI assistant can now suggest changes to an agent's instructions. In that case a human review in a pull request is something I require.

### Memory as a design decision

Now that memory is GA, "does this agent remember things?" is a fixed question in every agent design I write.

Microsoft's example is a procurement agent that remembers a buyer's evaluation preferences and carries decisions forward in an ongoing purchasing case. That makes sense. The same feature in an HR or customer service agent raises questions about what gets stored, for how long, and who can see it.

Microsoft says makers can guide what an agent remembers, and users keep control over their personal memories. For each agent I now write down three things. What should it remember? What must it never remember? How does a user or admin delete a memory? If a team cannot answer these, the agent runs without memory until they can.

Memory also makes testing harder. With memory, the same input can lead to a different answer, depending on what the agent remembered before. Evaluations have to handle that. You either test with a clean memory state or include memory in the test setup.

### Agent accounts, computer use, and the harness choice

With agent accounts, a supported agent gets its own Microsoft 365 identity and can work in Teams and Outlook. With browser-based computer use, agents on the Microsoft Copilot harness can use web applications through Microsoft Edge. The customer conversation harness is now generally available for agents that talk to external audiences.

All three make the harness choice more important. What an agent can do depends more and more on the harness it runs on. That is why I still pick the harness first and design the agent after that. An agent on the customer conversation harness and an agent on the Microsoft Copilot harness with computer use are different systems with different risks.

A short note on computer use. It lets an agent work with systems that have no API, which helps with older applications. But it breaks easily. A renamed button or a new page layout can stop the process. I use computer use as a temporary solution until an API or MCP server exists, not as the long-term design.

## Governance implications

I expect most of the internal discussion at customers to happen here, because these topics are about roles and responsibilities more than technology.

### Who owns the budget, IT or the business

Admins can now set spending limits per agent or per environment. The open question is who decides on the numbers.

In most organizations, IT runs the Microsoft 365 admin center. But the business team that uses an agent knows what the agent is worth and whether it is worth its cost. If IT sets the limit alone, the number looks random to the business, and they will see it as a blocker. If the business sets it alone, nobody watches the total for the tenant.

This is how I split the work with customers:

* **IT owns the setup.** IT turns on spending management, decides how policies are structured, sets alerts, and watches Copilot Credit consumption across the tenant.
* **The business owns the number.** Each agent or environment has a named business owner who agrees to a limit and gets the alerts.
* **Finance owns the allocation.** Whoever handles internal charging decides if a team pays from its own budget or from a central pool.

Choosing between per-agent and per-environment policies is also an architecture decision. If one environment holds agents from several teams, a policy per environment cannot separate their costs. That is another reason to give each business unit its own environment. I already do this for other governance reasons.

I also want to know what happens when a limit is reached. Does the agent stop answering, show a message, or fall back to something else? The blog post talks about limits and alerts but not about what users see at the limit. I will test this in a dev environment before I set a limit on any production agent. An agent that stops in the middle of a customer conversation can do more harm than going over budget.

Spending management is opt-in, so nothing changes until an admin turns it on. I don't see a reason to wait, but someone has to make that call.

{: .caution }
Before you set a limit on a production agent, find out what users see when the limit is reached. A hard stop in a customer-facing agent can cost more than the overspend it prevents.

### Agent identities need the same lifecycle as user identities

Agent accounts give an agent its own Microsoft 365 identity in Teams and Outlook. That helps for agents that take part in shared processes. It also gives the identity team a new type of account to manage.

I ask identity teams the same questions they ask for any other account:

* Who owns the agent account, and who is responsible when it sends a message?
* What can the account access, and is that access reviewed regularly?
* What happens to the account when the agent is retired?
* How can someone who gets an email or Teams message tell that it came from an agent?

Agent accounts are in Frontier preview. That gives organizations time to agree on these rules before wider release. With my customers, I am using this time to add agent accounts to their access reviews and their joiner, mover, and leaver processes, on paper first, before the first account exists.

### GA, preview, and Frontier in production

A feature's status decides what I build on. My rules are simple:

| Status | How I use it |
|---|---|
| Generally available | Production, with normal testing and change management |
| Preview | Pilots and non-critical use, with a fallback and no hard dependency |
| Frontier preview | Early tests with a small group, outside business-critical processes |

For this release, that means I will use memory and the customer conversation harness in production projects now. MCP apps, the msagent CLI, and the Power Platform Admin plugin for Cowork are in preview, so I use them in pilots and internal engineering work. I keep them away from processes that cannot handle a change in behavior. Agent accounts are in Frontier preview, so they stay in testing.

The msagent CLI is a bit different. It is a development tool, so preview status is less risky than for a runtime feature. If the CLI changes, the build process changes, but the deployed agent keeps running. I am more willing to use a preview tool in development than a preview feature in production.

{: .warning }
Preview features can change or be removed before general availability. Check the What's new page on Microsoft Learn before you plan a production dependency on any preview item from this release.

### Admin tooling in Cowork

The Power Platform Admin plugin for Cowork lets admins ask questions about their Power Platform estate in natural language, including ownership, sharing, capacity, and licensing. That is helpful when you are trying to find something out. For governance actions, I still want admins to use the documented admin tools and processes, at least while the plugin is in preview. I am fine with asking questions in natural language. Before I make an access decision based on the answer, I check it in the admin tools.

## Practical recommendations

This is what I am doing with this release now, and what comes next.

**Spending management in a test tenant.** I am turning on Copilot Studio spending management in a test tenant first. I want to see how policies are structured, set a low limit on a test agent, and watch what happens when it is reached. After that, I will add the per-agent and per-environment options to the cost governance workshops I run with customers.

**A source-of-truth rule for every agent.** Before anyone on a project uses the msagent CLI, each agent gets one written rule. Either the designer and solution pipelines are the source of truth, or the Git repository is. Until I understand how the two paths work together, nobody edits the same agent both ways.

**One agent through the full CLI path.** I am taking one internal agent through every step: empty folder, local build, multiturn tests, evaluations, commit, pull request review, and deployment. I want to see how readable the diffs are and how the deployment fits with our solution-based ALM.

**MCP apps on the tool review checklist.** Every MCP server a customer wants to connect already gets a review. I am adding a part for MCP apps: who hosts the interface, what the sandboxed content can reach, which identity the tools use, and how context moves from the app into the agent.

**A memory section in every agent design.** Each design now says what the agent remembers, what it must not remember, and how memories get deleted.

**Agent account rules on paper.** For customers in the Frontier program, I am working with the identity team on ownership, access reviews, and retirement of agent accounts before the first one is created.

**Questions for the AMA.** The AMA runs until December 16, 2026. These are my questions:

1. What do users see when an agent reaches its spending limit?
2. How do agents deployed with the msagent CLI relate to Power Platform solutions and pipelines?
3. What network access does MCP app content have inside the sandbox?
4. How does memory work with evaluations and test runs?

If a team asks me where to start, I say cost first, then ALM, then MCP apps. Spending policies help from the first day and need no change to existing agents. The CLI needs a decision about how you develop. MCP apps need a review of every server you connect. So the order goes from least work to most work.

## Conclusion

Copilot Studio is not a full engineering platform yet, and several of the most interesting items are still in preview. But with this release, agents get source control and pull requests through the msagent CLI. Tools can bring their own interfaces through MCP apps, inside a sandbox and under the existing authentication controls. Costs get limits and alerts through spending policies in the Microsoft 365 admin center. Memory is generally available, and agents can get their own identities.

Each item helps on its own. Used together, they let enterprise teams handle agents like their other software. Agents are built in a repository, reviewed before release, tested with evaluations, and run on a budget that a named person owns. I expect the organizations that settle ownership early to get the most out of it. Someone has to review changes, someone has to own the budget, and someone has to own each agent's identity.

Next, I am setting up the test tenant. I will turn on spending management, take one agent through the CLI path, and run the first MCP app through the review checklist. I will write about the results here.

## Sources

* Microsoft Copilot Blog, [New and improved: MCP apps, msagent CLI, and other powerful agent capabilities in Microsoft Copilot Studio](https://www.microsoft.com/en-us/copilot/blog/copilot-studio/new-and-improved-mcp-apps-msagent-cli-and-other-powerful-agent-capabilities-in-microsoft-copilot-studio/), Jason Moore, December 9, 2026: MCP apps preview, sandbox and authentication controls, memory GA, agent accounts in Frontier preview, browser-based computer use on the Microsoft Copilot harness, customer conversation harness GA, msagent CLI preview, Power Platform Admin plugin for Cowork preview, opt-in spending management in the Microsoft 365 admin center, AMA dates
* Microsoft Learn, [What's new in Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/whats-new): current release status of Copilot Studio features
* Previous articles on this blog: [Multi-agent orchestration and harnesses](https://holgerimbery.blog/multi-agent-orchestration-copilot-studio-harnesses), [Copilot pricing, licenses, and credits](https://holgerimbery.blog/copilot-pricing-licenses-and-credits), and [Agent FinOps in the Microsoft ecosystem](https://holgerimbery.blog/agent-finops-microsoft-ecosystem)
