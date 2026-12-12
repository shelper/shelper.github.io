---
title: "From Fractal Intelligence to Abstraction-Aware Looped Transformers"
date: 2026-12-11
slug: "from-fractal-intelligence-to-abstraction-aware-looped-transformers"
tags: ["intelligence", "abstraction", "fractals", "transformers", "reasoning", "graphs", "LLMs"]
categories: ["technology"]
series: ["AI Beyond the Model"]
description: "A fractal-inspired neural architecture that learns to navigate abstraction levels, regulate recurrent computation, and construct reusable operations."
---

*Can a neural network learn to navigate and construct its own layers of abstraction?*

## TL;DR

This article proposes a fractal-inspired AI architecture with three core components:

- **Abstraction-Aware Looped Transformer:** a shared neural reasoning engine trained to perform recursive operations, recognize abstraction levels, and decide when, where, and why to continue computation.
- **Hierarchical Graph Memory:** a graph representing knowledge (World Graph), reusable capabilities (Operation Graph), and current reasoning state (Execution Graph) across abstraction levels.
- **Adaptive Graph Engine:** an interface that exposes APIs for querying, navigating, expanding, constructing, and updating abstractions, and dynamically linearizes relevant subgraphs into input sequences for the Transformer.

The central hypothesis is that intelligence can grow by recursively applying shared computational mechanisms to increasingly sophisticated abstractions, while partially decoupling memory from reasoning.

## 1. Intelligence as Memory and Operations

In my previous articles, [Recursive Abstraction: Could Intelligence Be Fractal?](/posts/recursive-abstraction-could-intelligence-be-fractal/) and [Graph-Constrained Micro-Agents](/posts/graph-constrained-micro-agents/), I explored how intelligence might grow through recursive abstraction and how graphs could represent such structures. Here, I want to explore the neural architecture that could make this possible.

Part of my inspiration comes from the Buddhist concept of dependent origination (缘起):

> When this exists, that exists; when this arises, that arises. When this does not exist, that does not exist; when this ceases, that ceases.

The philosophical intuition is that phenomena arise through relationships and conditions. Transformers also construct contextual representations through interactions between tokens. Although attention does not establish causality, this inspires me to reconsider the connection between relationships and operations.

Consider the relationship `a + b = c`. Given `a` and `b`, we derive `c`; given `a` and `c`, we derive `b`. Addition and subtraction are different ways of resolving the same relationship under different conditions.

Relationships describe constraints; operations resolve or transform them. The two may be described within a common computational framework.

From this perspective, much of intelligence can be described through **memory and operations**. Memory represents knowledge, relationships, and constraints. Operations derive, transform, and construct relationships.

Even abstraction, planning, reflection, and control can be understood as operations. Most importantly, operations themselves can become the objects of other operations.

## 2. Why Intelligence Might Be Fractal

Imagine planning a delivery. You first decide which destinations to visit and in what order. You do not immediately examine every road. But if a route is blocked, you investigate its individual road segments, find an alternative, and return to the overall plan.

| Operation | Road level | Route level | Delivery level |
| --- | --- | --- | --- |
| Compare | Road segments | Routes | Plans |
| Compose | Roads into routes | Routes into trips | Trips into schedules |
| Evaluate | Travel time | Route efficiency | Delivery performance |

The objects change, but similar computational patterns recur at each level. Their concrete implementations need not be identical.

Software engineering follows the same principle: instructions become functions, functions become modules, and modules become systems. A useful composition can be encapsulated as a single reusable operation and become a building block for the next level.

This is what I mean by fractal-like intelligence—not an exact mathematical fractal, but structural self-similarity across abstraction levels.

**Could the same learned computational mechanism operate across these levels and recursively construct new abstractions?**

## 3. Making Looped Transformers Abstraction-Aware

A conventional Transformer typically applies independently parameterized layers. A Looped Transformer instead repeatedly applies a shared computational block:

```text
Conventional: Input → F₁ → F₂ → F₃ → Output
Looped:       Input → Fθ → Fθ → Fθ → Output
```

Shared recurrent computation can increase effective computational depth without proportionally increasing parameter count [1–3]. But repeating computation is not the same as constructing or navigating abstractions.

I envision two interacting dimensions:

- **Horizontal recurrence:** reasoning repeatedly within the current abstraction scope.
- **Vertical recursion:** constructing, expanding, and navigating abstractions across scopes.

```text
Delivery plan    Fθ → Fθ → Fθ
                       ↕
Routes           Fθ → Fθ → Fθ
                       ↕
Road segments    Fθ → Fθ → Fθ
```

When comparing delivery plans, the model might recognize that a route needs further investigation, expand it into road segments, resolve the problem, and return to the original decision.

The key is that the model learns to control both dimensions. It can reason, reflect on progress, request more context, abstract a useful composition, expand an existing abstraction, or halt. Since reflection and control are themselves operations, the same shared neural mechanism could potentially learn them.

I tentatively call this an **Abstraction-Aware Looped Transformer (AALT)**. Awareness means that the model uses an explicit representation of its current scope, objective, and reasoning progress to regulate its computation; it does not imply consciousness.

The Universal Transformer explores adaptive recurrent computation [4], while the Hierarchical Reasoning Model explores interactions between two recurrent computational levels [5]. My question is whether a shared neural mechanism can learn to navigate and construct semantic abstraction levels dynamically, rather than being limited to a predefined hierarchy.

## 4. Graph Memory and the Graph Engine

A graph can represent a road, an entire route, or a delivery plan. It can also represent an operation composed of other operations:

```text
PlanDelivery
    ├── SelectDestinations
    ├── FindRoutes
    ├── EvaluateCosts
    └── OptimizeSchedule
```

Once encapsulated with an appropriate interface, `PlanDelivery` can become a single operation in a higher-level graph, such as a fleet-management plan.

I envision three semantic views of a unified hierarchical graph:

| Graph | Memory role | Represents |
| --- | --- | --- |
| World Graph | Knowledge memory | Facts, concepts, relationships, and constraints |
| Operation Graph | Capability memory | Primitive and composite operations, interfaces, and reusable abstractions |
| Execution Graph | Working memory | Active goals, subgoals, intermediate results, dependencies, and current reasoning scope |

```text
        Abstraction-Aware Looped Transformer
         Reason · Reflect · Abstract · Control
                    │             ▲
               API requests   Linearized context
                    ▼             │
              Adaptive Graph Engine
                         ↕
        ┌────────────────┼────────────────┐
        │                │                │
   World Graph     Operation Graph   Execution Graph
```

The Graph Engine is more than a serializer. It exposes operations through which the model can interact with its memory. For example, a conceptual API might include:

```python
query(conditions)
get_context(scope)
expand(node_id)
abstract(subgraph)
register_operation(operation)
update_graph(changes)
```

The engine selects relevant subgraphs and converts them into sequential representations that preserve the relationships, identifiers, and abstraction boundaries needed by the Transformer. The model can request a different view or scope when necessary. The runtime executes accepted requests and returns the updated context.

### Execution Graph as external working memory

A Looped Transformer maintains an internal hidden state during recurrent computation. But it need not keep the entire task-level reasoning process in that state.

For example, while comparing delivery routes, the model could maintain the following structured state:

```text
CompareDeliveryRoutes
├── Goal: Minimize travel time
├── Route A: 25 min
├── Route B: In progress
│   ├── Segment 1: 10 min
│   └── Segment 2: Unknown
├── Current focus: Route B / Segment 2
└── Next step: Complete Route B evaluation
```

The model can save intermediate results, investigate a subgoal, retrieve earlier findings, and resume its parent task at the appropriate abstraction level. This makes reasoning state explicit and potentially resumable across separate model calls.

The internal hidden state supports fine-grained neural computation; the Execution Graph supports structured, task-level working memory. There is no need to serialize every hidden-state iteration into the graph. Only information useful for subsequent reasoning needs to be externalized.

The three views can also exchange information. Useful reasoning procedures can be evaluated and promoted from the Execution Graph into the Operation Graph; reliable new facts can update the World Graph.

```text
Reason → Compose → Abstract → Evaluate → Store → Reuse
```

This creates a path for accumulating capabilities outside the neural weights.

## 5. Partially Decoupling Memory from Reasoning

If a road is permanently closed, a navigation system updates its map rather than relearning its route-planning algorithm. Could neural reasoning work similarly?

Dependency resolution in software, manufacturing, and project management can use the same algorithm when the relationships obey the same rules.

Rather than encoding every fact, rule, and skill in neural parameters, we could externalize much of this knowledge in the graph and train the neural network primarily to learn transferable operations and how to select, compose, and apply them.

The separation cannot be absolute: reasoning ability itself contains procedural knowledge. But even partial decoupling could allow the system to acquire new knowledge and reusable capabilities without retraining the entire network.

## 6. From an Idea to a Testable Hypothesis

I would start with a small Looped Transformer and synthetic graph environments. Train the model to compare, select, compose, and resolve dependencies, then test it on unfamiliar domains and deeper compositions of operations.

```text
Training: Level 0 → Level 1 → Level 2

              Freeze weights θ

Testing:  Level 3 → Level 4 → Level 5
```

Abstraction depth is defined here by the nesting of operations, not merely the number of reasoning steps.

| Hypothesis | Experimental test |
| --- | --- |
| Cross-domain transfer | Change domain semantics while preserving relational structure |
| Abstraction generalization | Test on unseen abstraction depths |
| Abstraction awareness | Evaluate scope selection, transitions, and loop allocation |
| External memory | Replace knowledge with frozen weights; test interruption and task resumption |
| Recursive learning | Measure whether discovered operations improve future tasks |

Compare against conventional, fixed-loop, and adaptive-loop Transformers with equivalent access to graph memory, including ablations of explicit abstraction awareness and external working memory. Control parameter counts, training data, and total computational cost, including graph operations.

If the architecture improves generalization and reasoning efficiency, the results would support the hypothesis. If shared computation cannot generalize to deeper abstractions, or explicit abstraction mechanisms bring no measurable benefit, the hypothesis would need to be reconsidered.

## Final Thoughts

This perspective suggests three partially independent dimensions of intelligence scaling: **knowledge capacity** through external memory, **reasoning depth** through recurrent computation, and **abstraction capacity** through constructing and reusing operations.

The graph provides the recursive structure and memory. The Looped Transformer provides shared computation. The Graph Engine connects them, enabling the model to navigate, control, and construct abstractions.

**Intelligence should not be merely recursive computation, but recursive computation that learns to navigate, construct, and improve its own layers of abstraction.**

---

## References

1. Giannou et al. (2023). [Looped Transformers as Programmable Computers](https://proceedings.mlr.press/v202/giannou23a.html).
2. Saunshi et al. (2025). [Reasoning with Latent Thoughts: On the Power of Looped Transformers](https://arxiv.org/abs/2502.17416).
3. Geiping et al. (2025). [Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach](https://arxiv.org/abs/2502.05171).
4. Dehghani et al. (2019). [Universal Transformers](https://arxiv.org/abs/1807.03819).
5. Wang et al. (2025). [Hierarchical Reasoning Model](https://arxiv.org/abs/2506.21734).
