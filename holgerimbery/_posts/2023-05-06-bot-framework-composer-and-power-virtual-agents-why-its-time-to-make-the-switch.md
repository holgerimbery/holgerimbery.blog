---
layout: post
title: "Bot Framework Composer and Power Virtual Agents: Why It's Time to Make the Switch"
date: 2023-05-06
author: admin
slug: bot-framework-composer-and-power-virtual-agents-why-its-time-to-make-the-switch
canonical_url: https://holgerimbery.blog/bot-framework-composer-and-power-virtual-agents-why-its-time-to-make-the-switch
tags:
  - copilotstudio
  - archive
image: ./images/archive.jpg
featured: false
toc: true
# 2023-05-06-bot-framework-composer-and-power-virtual-agents-why-its-time-to-make-the-switch

---
{: .caution }
**Archived post for reference**: This article remains available because it may still provide useful context or historical insight. However, technologies, features, and recommendations may have changed since it was published.


 Important!  
 This article contains information about features that are currently in preview.  
 It is subject to change and should not be used in production environments.  
 Power Virtual Agents provides early access to these features, enabling customers to gain insight prior to an official product release.

Are you tired of using Bot Framework Composer for creating bots?  
It's time to switch to Power Virtual Agents! With the latest preview version of it, the time to change is here. Although some aspects of Power Virtual Agents may differ from what you're used to, this article provides a helpful table highlighting the core concepts and where to find similar functions in the preview.  
With the use of Power Fx and Power Automate, creating bots has never been easier and more streamlined, all with 100% low code.  
Remember that with Power Virtual Agents, you can enjoy the freedom of SaaS, while with Bot Framework Composer, you must take care of your infrastructure.

| Composer concept | Power Virtual Agents concept | Description |
| --- | --- | --- |
| Dialogs and triggers | [Topics](https://learn.microsoft.com/en-us/power-virtual-agents/preview/authoring-create-edit-topics) | Use topics to organize conversation flow or paths. A topic has a set of *trigger phrases* that indicate when the bot should start the topic and a bunch of *nodes* that describe the topic's conversation path. |
| Intents | [Trigger phrases](https://learn.microsoft.com/en-us/power-virtual-agents/preview/authoring-create-edit-topics) | Add trigger phrases to a topic for the phrases, keywords, and questions a customer will type related to a specific issue. Power Virtual Agents uses natural language understanding to parse customers' types and find the most appropriate topic. |
| Actions and prompts | [Nodes](https://learn.microsoft.com/en-us/power-virtual-agents/preview/authoring-create-edit-topics) | Use nodes, such as messages, questions, and conditional branches, to create a topic's conversation path on the authoring canvas. |
| Bot response variation | [Response variations](https://learn.microsoft.com/en-us/power-virtual-agents/preview/authoring-send-message#use-message-variations) and [question variations](https://learn.microsoft.com/en-us/power-virtual-agents/preview/authoring-send-message#use-message-variations) | Use response and question variations to add variety to your bot's messages and questions. |
| Suggested actions | [Quick replies](https://learn.microsoft.com/en-us/power-virtual-agents/preview/authoring-send-message#use-quick-replies) | Use quick replies to provide default reply options to the customer. |
| Entities | [Entities](https://learn.microsoft.com/en-us/power-virtual-agents/preview/advanced-entities-slot-filling) | Define and use entities to extract semantic information from what a customer types. |
| State, storage, and properties | [Variables](https://learn.microsoft.com/en-us/power-virtual-agents/preview/authoring-variables) | Use variables to track state. |
| Formulas and expressions | [Power Fx](https://learn.microsoft.com/en-us/power-virtual-agents/preview/advanced-power-fx) | Use Power Fx to create expressions. |

## Conclusion

In conclusion, if you're tired of using Bot Framework Composer for creating bots, it's time to switch to Power Virtual Agents. With the latest preview version, creating bots has never been easier and more streamlined, all with 100% low code. Although some aspects of Power Virtual Agents may differ from what you're used to, the article provides a helpful table to highlight the core concepts and where to find similar functions in the preview. With the use of Power Fx and Power Automate, everything that was possible with Composer should be possible with Power Virtual Agents, but in a more efficient way.
