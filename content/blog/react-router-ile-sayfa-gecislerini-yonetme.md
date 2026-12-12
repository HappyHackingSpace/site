---
title: "React Router ile Sayfa Geçişlerini Yönetme"
summary: "Managing Page Transitions with React Router What is React Router? Since React has a component-based structure, it is very easy to develop single page applications . However, in large-scale projects, React Router is used…"
publishedAt: "2025-03-12"
author: "Rohat Filitoglu"
icon: "code"
topic: "code"
tags: []
---

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/react-router-ile-sayfa-gecislerini-yonetme-01.webp)

### Managing Page Transitions with React Router

### What is React Router?

Since React has a component-based structure, it is very easy to develop **single page applications**. However, in large-scale projects, React Router is used to redirect to different pages and manage access to specific routes. For example, let’s consider an e-commerce application. The user may want to view products, add them to their cart or see their orders. If the page is refreshed every time, the user experience is negatively affected. However, with React Router, these transitions can be made without refreshing the page, so the user has a fast and seamless experience when switching between products.

### How to Install React Router?

In order to use React Router, you first need to install the relevant package in your project.

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/react-router-ile-sayfa-gecislerini-yonetme-02.webp)

Once the installation is complete, we can create the Router structure.

### Basic Usage: Router and Routes

In order to do routing with React Router, we first need to put our application in a container using the **BrowserRouter** component.

**Example:**

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/react-router-ile-sayfa-gecislerini-yonetme-03.webp)

Here, specific routing is defined for each page with **Route** elements in the **Routes** component.

- **path=”/”** → The **home page** widget will be shown.
- **path=”/about”** → The **About page** widget will be shown.
- **path=”/contact”** → The **contact page** widget will be shown.

!!! **path=""**, is the expression that specifies which URL path (route) a component will be displayed on.

### Switching with the <Link> Component

React Router provides a performant experience by only changing the relevant component during page transitions instead of a full page refresh. For this, the **<Link>** component is used instead of the **<a>** tag.

**Example:**

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/react-router-ile-sayfa-gecislerini-yonetme-04.webp)

With this method, only the required component is updated when users click on a link.

### Programmatic Routing with useNavigate( )

Sometimes it may be necessary to automatically redirect users to another page after an action. For this, **useNavigate** is used.

**Example:**

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/react-router-ile-sayfa-gecislerini-yonetme-05.webp)

Here, **useNavigate( )** is used to redirect to the home page when the login process is successful.

### Dynamic Routes and Parameters

In some cases, dynamic URL parameters may be needed. For example, variable parameters such as **:id** can be used to show the detail page of a blog post.

**Example:**

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/react-router-ile-sayfa-gecislerini-yonetme-06.webp)

Route Definition:

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/react-router-ile-sayfa-gecislerini-yonetme-07.webp)

When the user navigates to a URL like **/blog/5**, the **id** value will be taken as **5** and the related content will be shown.

### 404 Page (Not Found)

To show a special **404 page** when navigating to an undefined URL, a structure like the one below can be created:

**Example:**

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/react-router-ile-sayfa-gecislerini-yonetme-08.webp)

Here path="\*" is used to display the **NotFound** component for all routes that are not defined.

!!! path="\*" should be added at the end. Because React Router matches from top to bottom. So you can show an appropriate error message when the user enters a wrong URL.

### **Protected Routes**

Special redirects can be used to ensure that only authorized users can access some pages.

**Example:**

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/react-router-ile-sayfa-gecislerini-yonetme-09.webp)

Using this component, we can make certain pages accessible only to logged-in users:

![](https://github.com/HappyHackingSpace/site/releases/download/blog-image-assets/react-router-ile-sayfa-gecislerini-yonetme-10.webp)

This structure redirects the user to the login page if the **userLoggedIn** variable is **false**.

---
