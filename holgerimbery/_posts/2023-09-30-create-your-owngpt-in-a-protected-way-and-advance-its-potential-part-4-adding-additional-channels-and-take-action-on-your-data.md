---
layout: post
title: Create Your ownGPT in a Protected Way and Advance Its Potential (Part 4) - adding additional channels and take action on your data
date: 2023-09-30
author: admin
slug: create-your-owngpt-in-a-protected-way-and-advance-its-potential-part-4-adding-additional-channels-and-take-action-on-your-data
canonical_url: https://holgerimbery.blog/create-your-owngpt-in-a-protected-way-and-advance-its-potential-part-4-adding-additional-channels-and-take-action-on-your-data
tags:
  - copilotstudio
  - generativeai
  - archive
image: ./images/archive.jpg
featured: false
toc: true
# 2023-09-30-create-your-owngpt-in-a-protected-way-and-advance-its-potential-part-4-adding-additional-channels-and-take-action-on-your-data

---

{: .caution }
**Archived post for reference**: This article remains available because it may still provide useful context or historical insight. However, technologies, features, and recommendations may have changed since it was published.

 ***Third part of a series  
 building the foundation -*** [***part 1***](https://the.cognitiveservices.ninja/create-your-owngpt-in-a-protected-way-and-advance-its-potential-part-2-incorporating-your-own-data-to-create-unique-experiences) ***&  
 adding your own data -*** [***part 2***](https://the.cognitiveservices.ninja/create-your-owngpt-in-a-protected-way-and-advance-its-potential-part-1-a-simple-web-chat-experience-targeting-chatgpt-through-aoai) ***&***  
 ***adding a chat history -*** [***part 3***](https://the.cognitiveservices.ninja/create-your-owngpt-in-a-protected-way-and-advance-its-potential-part-3-activate-chat-history-for-adding-a-more-convenient-way-to-work)
 
 ***were published before***

## Motivation

You can deploy your model to Power Virtual Agents directly from Azure OpenAI Studio, allowing you to provide conversational experiences across various Microsoft Teams, websites, Power Platform solutions, Dynamics 365 Customer Service, and other Azure Bot Service channels. Power Virtual Agents serve as a conversational and generative AI platform, simplifying the process of creating, publishing, and deploying a bot to any number of channels.

Although Power Virtual Agents offer features that utilize Azure OpenAI, such as generative answers, deploying a model based on your data enables you to create a chatbot that responds using your information and connects it to the Power Platform. The tenant used in the Azure OpenAI service and Power Platform should be the same.

## Create a new Power Virtual Agents bot

In the same way, we added data to our "ownGPT" we will create the link to a new Power Virtual Agents bot.

* Go to Azure OpenAI Playground
    
* Choose "Chat" in the "Playground" and "Add own Data" utilizing the resources we already created in the step before (part 2 of this series)
    

![](https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/cln5owko6000l08lg21efg745.md/a9eb6b03-da9a-4bd5-9d4f-5e30d946b72c.png)

![](https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/cln5owko6000l08lg21efg745.md/70918b21-a834-4e07-84e9-8c5fb50fcfab.png)

![](https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/cln5owko6000l08lg21efg745.md/af25c2fe-82ed-4fc3-97e1-b15b810227e2.png)

* and then we click on "Deploy to" and choose "A new Power Virtual Agent bot"
    

![](https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/cln5owko6000l08lg21efg745.md/75338bc6-5b68-498a-9857-8fdf8105b389.png)

* We give our consent by clicking "Continue in Power Virtual Agents"
    

![](https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/cln5owko6000l08lg21efg745.md/5f6de7d7-ed89-41fe-a11d-11ff9dc50330.png)

> Note
> 
> Deploying to Power Virtual Agents from Azure OpenAI is only available to US regions.

## Work with the newly created bot

A conversational boosting system topic is automatically generated when the bot is created using Azure OpenAI Studio.

![](https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/cln5owko6000l08lg21efg745.md/d0640205-1ca7-4cb7-b037-6b1640d73201.png)

In Power Virtual Agents, open the Data Source Configuration panel for your topic's generative answers node:

Open the Properties panel for the Create Generative Answers node and select Data Source.

On the Create Generative Answers node, select Edit under Data Sources.

![](https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/cln5owko6000l08lg21efg745.md/3d51dbb1-4e88-4aae-908c-ebc1ce1c378d.png)

Edit the connection to the Azure OpenAI Service.

![](https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/cln5owko6000l08lg21efg745.md/45d9053e-7dfe-445f-826b-ca3f160c309c.png)

Once you have finished entering sources, close the menu. Be sure to save any changes made to your topic.

The topic will now generate answers based on the information sources defined by your Azure OpenAI connection. You can add more nodes to the topic and work with the answers generated by the Azure OpenAI Connection. You might consider using the output in conjunction with a Power Automate Flow to perform actions such as sending emails, updating records, and so on.

> The information sources specified in the Generative Answers node will take precedence over those defined at the bot level, which will then serve as a fallback.

## Conclusion

Integrating your "ownGPT" with Power Virtual Agents allows you to create a tailored chatbot experience using your data and resources. By deploying your model directly from Azure OpenAI Studio, you can provide conversational experiences across various channels and platforms. With the addition of Power Automate, you can further enhance your chatbot's capabilities by automating tasks and actions based on the generated responses.
