---
title: "Agents, Apps, and OS: Rethinking Software Architecture in the AI Age"
date: 2026-12-28
slug: "rethinking-software-architecture-in-the-ai-age"
tags: ["AI", "AI agents", "software architecture", "operating systems", "UI"]
categories: ["technology"]
description: "Some thoughts on how agents, applications, and operating systems might work together in the AI age."
draft: false
---

For the past forty years, personal computing has been largely organized around applications. We open Word to write a document, Photoshop to edit an image, and Excel to analyze data. Each application provides its own environment, bundling functionality, data, internal state, and user interface into a single product.

Most of us use only a small fraction of the features these applications provide. Yet software companies spend considerable resources designing interfaces for millions of users, and we spend considerable time learning how to work within them.

With AI agents becoming increasingly capable of understanding intent and using tools, I wonder whether the application should still be the fundamental unit of personal computing.

## From Applications to Capabilities

Suppose I want to prepare a technical report that involves data analysis, image processing, visualization, and document editing.

My objective is to complete the report, not to use four different applications. The fact that I have to open these applications and coordinate their outputs is largely a consequence of how software is organized today.

An AI agent could approach the same problem differently. It could discover the capabilities it needs and compose them into a workflow.

Photoshop becomes a collection of image-processing capabilities. Excel becomes a collection of data-processing capabilities. Word becomes a collection of document-processing capabilities.

These tools can still maintain their own internal states and domain-specific representations. What changes is that the overall task and its workflow are no longer owned by any individual application.

In a way, this resembles functional programming at a much higher level, where the functions being composed are sophisticated software capabilities, potentially with their own internal states.

The application becomes a capability provider rather than the environment in which the user must work.

## Standardized Contracts

One of the most important foundations of this architecture, in my opinion, is standardization.

This does not mean that every application needs to adopt the same data structure. A Photoshop layer, a financial ledger, and a video timeline are fundamentally different things.

What needs to be standardized is how software capabilities expose themselves to the outside world: what they can do, what inputs they accept, what outputs they produce, how their state can be accessed, and what constraints apply to their operations.

MCP is one step in this direction.

An image-processing tool does not need to understand why its output will eventually become part of a financial report. That relationship exists at a higher level of abstraction, where the agent understands the task and determines how different capabilities should be connected.

Similarly, when two tools provide comparable capabilities, the agent can decide which one to use and translate between their contracts when necessary and feasible.

Not every tool will be interchangeable, and not every conversion will be lossless. But interoperability should increasingly become a responsibility of the orchestration layer rather than something every software vendor must implement independently.

The more clearly these contracts are defined, the easier it becomes to build higher-level abstractions on top of them.

## What Should Follow a Task Across Devices?

Suppose I finish the analysis for my report on a server, edit the report on my laptop, and review it on my phone the following morning. Looking at one of the figures, I have a simple question.

*Did I regenerate this figure after I corrected the input data?*

I could synchronize every file across all three devices and still have trouble answering that question. The figure might have been copied into the report this morning and generated a week ago.

What I really want to know is which revision of the data went into the calculation that produced this particular figure.

I think this suggests a second kind of contract. A capability contract tells an agent what a tool can do. An activity record could tell another agent, perhaps on another device a week later, what the tool actually did.

A small common record might identify who performed an operation, on which device, when, as part of which task, and which revisions it consumed and produced. The analysis tool could keep its own representation of the calculation. My phone might only need the references connecting the figure to that calculation and its inputs.

One design I would like to explore is to keep a journal of authorized events and build a graph of relationships from them. The journal gives me a history of the work. The graph lets me start with a figure in a particular draft and trace it back to the data. If a tool failed to record which input it used, I would want the agent to tell me that the answer is unknown. A timestamp alone is a poor substitute for that missing link.

## The Operating System as a Security Boundary

When agents can autonomously execute code, access files, invoke services, and create other agents, security becomes a fundamental architectural concern.

I think this responsibility should largely belong to the operating system or a trusted system-level runtime.

An agent operates within a restricted environment. When it needs to perform a task, it can generate an execution plan, identify the required resources, and request a task-specific sandbox or a set of scoped permissions.

The agent can manage and delegate permissions within its authorized scope, but it should not be able to grant itself additional authority.

Think of the agent as a project manager. It understands what resources are needed to complete a project, but the company's security infrastructure determines which resources it is actually allowed to access.

Containers, virtual machines, sandboxes, and capability-based security are all existing technologies that could contribute to this architecture.

The important distinction is that the intelligence responsible for planning a task should not be the ultimate authority responsible for enforcing its security boundaries.

## What Should the System Remember?

If I give an agent permission to read a dataset to prepare a report, have I also given it permission to remember what it learned from that dataset and use it on my next project?

I would like to make those decisions separately. In a private session, for example, the system should skip optional recording at the source. And if I later revoke access to a project, the agent should check that restriction when retrieving summaries derived from it. Otherwise, the summary becomes a way around the original restriction.

There is also a subtle difference between remembering what I did and understanding why I did it.

Suppose I replace a high-resolution figure with a smaller one to meet a submission limit. The replacement is an observation. The conclusion that I prefer low-resolution figures is a guess. I certainly wouldn't want my software to gradually learn that preference.

A more useful thing to remember might be the submission limit, along with the instructions it came from and the particular publication it applies to. When those instructions change, the system should be able to find and revisit the assumption.

I suspect that deciding what to forget, and when to ask me, will be one of the harder problems in personalizing software.

## From On-Demand UI to Evolving Software

An agent does not need a graphical user interface to invoke a function. Humans, however, still need interfaces to understand information, inspect results, and interact with complex systems.

I don't think UI will disappear in the AI era. I think the way we create UI will fundamentally change.

Instead of software vendors designing a comprehensive interface for every possible use case, an agent could generate an interface specifically for the task at hand.

If I only need to adjust a few properties of an image, why should I navigate through hundreds of unrelated features?

But generating a new interface every time is probably not the right approach either.

Imagine that I ask an agent to help me process receipts. It generates a simple interface that allows me to review extracted information, correct errors, and organize the results.

A few weeks later, I need to process another type of document. Rather than generating an entirely new interface, the agent could retrieve the previous one and determine whether it is suitable for the new task.

One possible implementation is to create vector embeddings representing the purpose, functionality, and structure of previously generated interfaces. When a new task arrives, its semantic representation can be used to retrieve similar interfaces. The agent can then determine whether an existing interface is sufficient or needs modification.

If I find something missing, I can simply ask the agent to add it.

I would expect the interface to remember how I like to review documents. Opening it for a new project should still require a fresh check of which documents it can access.

The modified interface becomes a new version, with its own embedding. We could even introduce concepts from version control, allowing interfaces to branch, evolve, and revert to earlier versions.

Over time, what started as a simple receipt-processing interface might gradually evolve into a personalized document-processing application.

The interesting thing here is that I never explicitly decided to develop an application. It grew naturally out of the work I was doing.

This is more than on-demand UI generation. It is a different way for software to evolve.

## Managing Complexity Through Abstraction

As agents take on increasingly complex tasks, how should humans interact with them?

I like to think about this through the analogy of a CEO managing a company.

A CEO does not need to read every document, inspect every spreadsheet, or review every line of code. Doing so would make it impossible to manage a large organization.

Instead, the CEO needs a sufficiently accurate high-level representation of what is happening, with the ability to drill down into details whenever necessary.

The interaction between humans and agents should be similar.

Sometimes I only need to understand the overall progress of a task. Sometimes I want to inspect an intermediate result. And sometimes I want direct control over a particular operation.

A dynamically generated UI should allow me to navigate between these different levels of abstraction.

This architecture also naturally extends across devices. Different machines can provide different capabilities without necessarily replicating the same application environment.

The details of distributed task execution are a separate research problem, but the architectural principle remains the same: capabilities are resources available to agents, rather than isolated environments that users must manually navigate.

## Another Dimension of Productivity

When people discuss the productivity improvements brought by AI, they often think about producing more things.

But if our productivity increases by a hundred times, do we really need a hundred televisions? Can we read a hundred times more books or watch a hundred times more videos?

Our physical space, time, and cognitive bandwidth are limited.

I think one of the more interesting dimensions of AI productivity is customization.

Traditionally, software is expensive to develop. To justify that investment, companies need to build products that serve large populations. Individual users inevitably have to adapt to compromises made for the average customer.

As AI drives down the marginal cost of generating and modifying software, this economic constraint begins to change. Validation, maintenance, and security will still have costs, but creating software tailored to an individual or even a particular task becomes increasingly practical.

Rather than producing more identical software, we can produce software that better fits each individual.

## Software and Mental Models

Everyone has a different mental model of how things work.

If two designers were asked to independently design Photoshop from scratch, they might come up with very different applications. One might organize everything around layers, while another might think in terms of objects, relationships, and transformations.

Today, both designers have to learn the abstraction chosen by the software developer.

What if software could instead adapt to the abstractions that already exist in their minds?

I think this is where personalized software becomes particularly interesting. The closer a tool matches someone's mental model, the less cognitive effort is required to translate an idea into an action.

And as people use these tools, their mental models can evolve as well. Their software can evolve alongside them.

As I discussed in my previous article on human intelligence in the AI era, the ability to understand problems, construct abstractions, and effectively leverage intelligence may become increasingly important as the cost of execution decreases.

## Looking Forward

Many of the technologies needed for this vision already exist in some form. What interests me is how we might reorganize them into a different computing paradigm.

An AI-native operating system could provide the security and execution infrastructure, while standardized contracts allow software capabilities to be discovered and composed. Agents could organize those capabilities around human intentions, and user interfaces could be generated, reused, and gradually evolved through everyday work.

One test I would give such a system is to open my report a month later, with a different agent, and ask which figures need to be regenerated. How much of my work would I have to explain all over again?

For decades, we have been learning to work with the abstractions provided by computers.

Perhaps it is time for computers to start working with ours.
