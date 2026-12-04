---
layout: post
title: Revolutionizing Teamwork - Unleashing the Power of Copilot Pages for Seamless Document Collaboration with Links for IT-Admins
description: 
date: 2024-11-03
author: admin
slug: revolutionizing-teamwork-unleashing-the-power-of-copilot-pages-for-seamless-document-collaboration-with-links-for-it-admins
canonical_url: https://holgerimbery.blog/revolutionizing-teamwork-unleashing-the-power-of-copilot-pages-for-seamless-document-collaboration-with-links-for-it-admins
image: ./images/revolutionizing-teamwork-unleashing-the-power-of-copilot-pages-for-seamless-document-collaboration-with-links-for-it-admins.jpeg
tags:
  - microsoft365copilot
  - integration
  - productivity
featured: false
toc: true

---
{: .caution }
Heads up: Technology moves fast. Parts of this article may no longer reflect current features or best practices.

In recent weeks, we've gained the ability to collaborate in groups and teams on documents using Copilot. This new feature, Copilot Pages, has quickly become one of the most potent collaborative tools introduced. It allows multiple users to work together seamlessly on the same document, enhancing productivity and ensuring everyone stays on the same page—literally and figuratively. Integrating Copilot Pages into our workflow has revolutionized how we handle document collaboration, making it more efficient and cohesive.

Here are some of its standout features:

1. **Real-Time Collaboration**: Multiple users can work on the same document simultaneously, seeing each other's changes in real time. This ensures everyone stays on the same page and reduces the need for back-and-forth emails.
    
2. **Integrated AI Assistance**: Copilot Pages leverages AI to provide intelligent suggestions, automate repetitive tasks, and offer insights based on the content. This helps streamline workflows and improve efficiency.
    
3. **Version Control**: It keeps track of all changes made to a document, allowing users to revert to previous versions if needed. This feature is crucial for maintaining the document's integrity and ensuring no critical information is lost.
    
4. **Commenting and Feedback**: Users can leave comments and feedback directly on the document, making it easy to discuss changes and improvements. This fosters a collaborative environment and ensures all team members' voices are heard.
    
5. **Templates and Customization**: Copilot Pages offers a variety of templates to help users get started quickly. These templates can be customized to fit the specific needs of the team or project, saving time and ensuring consistency.
    
6. **Security and Compliance**: Built with enterprise-grade security, Copilot Pages ensures that all documents are protected and compliant with industry standards. This is essential for organizations that handle sensitive information.
    
7. **Integration with Microsoft 365**: Seamlessly integrates with other Microsoft 365 applications, such as Teams, Outlook, and OneDrive. This integration enhances the overall user experience and makes it easier to manage documents across different platforms.
    

## Start collaboration on a document with a few mouse clicks

Open your copilot chat [https://www.microsoft365.com/chat](https://www.microsoft365.com/chat), ask a question, and integrate some documents.

![](https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/cm31fkzxo000209mj2900huyy.md/76b86106-f72b-4e51-94be-8af2d40b8ced.png)

* Refine your prompt and give it a try.
    

![](https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/cm31fkzxo000209mj2900huyy.md/d2b882bf-c20e-456a-8c22-374cb9225ce0.png)

* See the result Copilot created for you.
    

![](https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/cm31fkzxo000209mj2900huyy.md/493c26c8-4e62-4870-b982-86fc258cb49d.png)

* Scroll to the bottom and click on "Edit in Pages."
    

![](https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/cm31fkzxo000209mj2900huyy.md/4d4f0f94-7065-4da8-a1bc-31bb04ffbb1b.png)

* A new canvas will open side by side, and you will see your Copilot page and a chat window.
    

![](https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/cm31fkzxo000209mj2900huyy.md/b9d00580-e5b2-4f33-a9eb-be5ec2d2ecd4.png)

* Select the shared element at the top right and share the page with a teammate.
    

![](https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/cm31fkzxo000209mj2900huyy.md/236874e9-134a-431e-83a3-2d69874f725e.png)

* Your teammate will be able to edit the Copilot Pages and can also use Copilot (when licensed) as an assistant.
    

![](https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/cm31fkzxo000209mj2900huyy.md/02e2b126-8acf-4722-b528-1702e731ae6f.png)

![](https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/cm31fkzxo000209mj2900huyy.md/32fce5b2-1db6-43b4-936c-f9606596a5ed.png)

* You will see the highlighted additions and can use the collaborative work result in any way.
    

![](https://raw.githubusercontent.com/holgerimbery/holgerimbery.blog/main/holgerimbery/images/cm31fkzxo000209mj2900huyy.md/6a9b644e-37d8-4f8e-964c-87cceebefba8.png)

## What is behind it?

Copilot Pages is built on advanced AI and integrates seamlessly with Microsoft Loop, creating a dynamic, persistent canvas for collaborative work. It leverages the Microsoft Graph to collect and organize data from various sources, such as documents, emails, and calendar events, turning them into actionable insights. This technology ensures that AI-generated content is durable and editable, fostering a more interactive and efficient collaboration environment.

### **What happens when a user creates a Copilot Page?**

A Copilot Page is created in your file system as a .loop file within a new user-owned SharePoint Embedded container. Loop is based on two main concepts: files and containers.

* **Files**: Loop pages and components are .loop files. Copilot Pages appear to the right of a Copilot Business Chat. When shared as a component, they appear as small interactive boxes in Microsoft 365 apps, which is how Loop components work. IT admins manage these .loop files like others (.docx, .pptx, .xlsx, etc.). They support all the features of the SharePoint file system, including everything detailed [here](https://learn.microsoft.com/en-us/microsoft-365/loop/loop-compliance-summary?view=o365-worldwide). 
    

* **Containers**: Copilot Pages are stored in a new user-owned SharePoint Embedded container, with one container per user. All content Loop stores in these containers are against the tenant's SharePoint quota. Your governance and compliance processes apply just as they would to a user's OneDrive. Management and graph APIs for these containers will soon be available to tools like AvePoint, ShareGate, and your in-house tools.
    

For IT admins, here are some valuable resources:

* [**Copilot Pages for IT Admins - Sep 2024 update**](https://techcommunity.microsoft.com/t5/microsoft-365-copilot/copilot-pages-for-it-admins-sep-2024-update/ba-p/4241521)
    
* [Loop components settings management in Cloud Policy](https://learn.microsoft.com/en-us/microsoft-365/loop/loop-components-configuration?view=o365-worldwide#settings-management-in-cloud-policy)
    
* [Loop components: Pureview and Compliance](https://learn.microsoft.com/en-us/microsoft-365/loop/loop-compliance-summary?view=o365-worldwide)
    
* [**Manage Microsoft 365 Copilot settings**](https://learn.microsoft.com/en-us/microsoft-365/loop/loop-components-configuration?view=o365-worldwide#settings-management-in-cloud-policy)
    
* [**Copilot for Microsoft 3**](https://learn.microsoft.com/en-us/microsoft-365/loop/loop-components-configuration?view=o365-worldwide#settings-management-in-cloud-policy)[**65 admin**](https://learn.microsoft.com/en-us/copilot/microsoft-365/copilot-for-microsoft-365-admin)
    
* [**Manage Copilot (preview) - Power Platform**](https://learn.microsoft.com/en-us/power-platform/admin/copilot/copilot-hub)
    
* [**Introducing: Copilot Page in Power Platform Admin Center (Preview)**](https://www.microsoft.com/en-us/power-platform/blog/power-apps/introducing-copilot-page-in-power-platform-admin-center-preview/)
    

## Conclusion

Copilot Pages has transformed the document collaboration landscape by offering a robust platform that enhances teamwork and productivity. Features like real-time collaboration integrated AI assistance, and seamless integration with Microsoft 365 provides a comprehensive solution for teams to work more efficiently and cohesively. The added benefits of version control, security, and customization ensure that Copilot Pages meets the diverse needs of modern organizations, making it an indispensable tool for effective document management and collaboration. Copilot Pages is a pivotal innovation that fosters a more connected and productive work environment as we continue to embrace these technological advancements.