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

In my previous articles, [Recursive Abstraction: Could Intelligence Be Fractal?](/posts/recursive-abstraction-could-intelligence-be-fractal/) and [Graph-Constrained Micro-Agents](/posts/graph-constrained-micro-agents/), I explored two related ideas: intelligence may exhibit a fractal-like structure through recursive abstraction, and graphs may provide a natural representation of knowledge and operations.

These ideas lead me to a more fundamental question:

**If intelligence exhibits self-similarity across abstraction levels, could we explicitly design a neural network architecture that reflects this property?**

Looped Transformers offer an interesting starting point.

## 1. Relationships, Memory, and Operations

Part of my inspiration comes from the Buddhist concept of dependent origination (缘起):

> When this exists, that exists; when this arises, that arises. When this ceases, that ceases.

The philosophical intuition is that phenomena arise through conditions and relationships rather than existing independently.

Interestingly, Transformers also construct contextual representations through interactions between tokens. Although attention is not equivalent to causality, this inspires me to reconsider the connection between relationships and operations.

Consider a simple mathematical relationship:

`a + b = c`

Given `a` and `b`, we can derive `c`. Given `a` and `c`, we can derive `b`.

Addition and subtraction can be understood as different ways of resolving the same relationship under different conditions.

A relationship describes constraints between variables, while an operation is a computational process that resolves or transforms relationships. The two may be described within a unified computational framework.

From this perspective, much of intelligence can be described through two fundamental components:

- **Memory:** existing knowledge, relationships, and constraints.
- **Operations:** the ability to derive, transform, and construct relationships.

Even abstraction, planning, reflection, and control can themselves be understood as operations. Abstraction extracts common structures, planning composes operations, reflection evaluates reasoning, and control determines what to do next.

What makes intelligence particularly interesting is that **operations themselves can become the objects of other operations.**

## 2. The Fractal Nature of Abstraction

Consider how we construct software:

```text
Instructions → Functions → Modules → Systems
```

At different abstraction levels, we perform structurally similar operations:

| Operation | Lower abstraction | Higher abstraction |
| --- | --- | --- |
| Compare | Values | Algorithms |
| Compose | Instructions | Modules |
| Select | Objects | Strategies |
| Evaluate | Results | Architectures |
| Abstract | Data patterns | Reasoning procedures |

The objects become increasingly abstract, and the specific implementations may differ, but the operations exhibit structural similarities.

Mathematics provides another example, for natural-number repetitions:

```text
Repeated addition       → Multiplication
Repeated multiplication → Exponentiation
```

Once a composition of operations is encapsulated as a new abstraction, it can become an independent operation used to construct further abstractions.

This is what I mean by fractal-like intelligence. It does not imply a mathematical fractal with exact self-similarity, but a computational structure in which similar patterns recur across abstraction levels.

This self-similarity motivates an architectural hypothesis:

**Intelligence may not require an entirely new computational mechanism at every abstraction level. A shared mechanism could recursively compose, encapsulate, and reuse existing operations.**

## 3. Abstraction-Aware Looped Transformers

A conventional Transformer typically applies a sequence of independently parameterized layers:

```text
Input → F₁ → F₂ → F₃ → Output
```

A Looped Transformer repeatedly applies a shared computational block:

```text
Input → Fθ → Fθ → Fθ → Output
```

Existing research demonstrates that shared recurrent computation can increase effective computational depth without proportionally increasing parameter count, and can benefit certain reasoning tasks [1–3].

If intelligence exhibits self-similarity across abstraction levels, shared neural computation seems like a natural architectural choice.

However, **repeating computation is not the same as recursively constructing abstractions.**

Imagine a software engineer investigating a performance problem. The engineer starts at the system level, identifies a bottleneck, examines specific modules and functions, and eventually returns to the system level to evaluate the solution.

Throughout this process, the engineer repeatedly compares, selects, analyzes, and evaluates. But the engineer also determines which abstraction level is appropriate and why additional computation is necessary.

Could we train a Looped Transformer to do something similar?

I envision two interacting dimensions of computation:

- **Horizontal recurrence:** repeatedly applying a shared computational mechanism within the current abstraction level.
- **Vertical recursion:** constructing, expanding, and navigating abstractions across levels.

```text
Level 2: Strategies
         Fθ → Fθ → Fθ
              ↕
       Abstract / Expand
              ↕
Level 1: Composite operations
         Fθ → Fθ → Fθ
              ↕
       Abstract / Expand
              ↕
Level 0: Primitive operations
         Fθ → Fθ → Fθ
```

More importantly, the model should learn to control both dimensions.

At each iteration, the model would determine its next operation based on its current objective, abstraction scope, and reasoning progress:

| Operation | Purpose |
| --- | --- |
| Reason | Continue reasoning at the current abstraction level |
| Reflect | Evaluate progress and the need for further computation |
| Abstract | Encapsulate existing operations into a new abstraction |
| Expand | Expose the internal structure of an abstraction |
| Halt | Stop when the objective is achieved or the computational budget is exhausted |

Since reflection and control are themselves operations, they could potentially be learned and implemented by the same shared neural mechanism.

I would tentatively call this an **Abstraction-Aware Looped Transformer (AALT).**

The Universal Transformer explores adaptive recurrent computation [4], while the Hierarchical Reasoning Model explores recurrent interactions between two computational levels [5].

What I want to investigate further is whether a shared neural mechanism can explicitly recognize, select, and construct semantic abstraction levels, rather than being restricted to a predefined hierarchy.

Awareness and reflection here do not imply subjective consciousness. They refer to the model's ability to use a representation of its own computational state to regulate subsequent computation.

The model would not merely loop because its architecture tells it to. It would learn when to loop, at which abstraction level, and what further computation is intended to accomplish.

This makes fractal-like organization an explicit architectural design principle.

## 4. Partially Decoupling Memory from Reasoning

If similar computational mechanisms can operate across abstraction levels, could they also operate across domains?

Consider dependency resolution:

```text
Software:       Package A requires Package B
Manufacturing:  Process A requires Process B
Management:     Task A requires Task B
```

The domain semantics differ, but if the dependency relationships have the same logical properties, the same dependency-resolution algorithm can be applied.

This motivates a distinction between three kinds of knowledge:

- **Factual knowledge:** information about particular entities.
- **Domain knowledge:** domain-specific rules and constraints.
- **Procedural knowledge:** methods of operation and their conditions of applicability.

Today's large language models encode substantial amounts of all three within their parameters.

Could we externalize factual knowledge, domain rules, and previously discovered reusable operations wherever practical, while training a neural network primarily to understand, select, and compose these operations?

The separation cannot be absolute, since reasoning ability itself contains procedural knowledge.

Nevertheless, even partial decoupling could allow a shared reasoning engine to operate across domains and abstraction levels without retraining the entire network for every new fact or capability.

The knowledge can change. The representation can change. The underlying reasoning mechanism can remain relatively stable.

## 5. Graphs as the Memory of Recursive Abstraction

Graphs provide a natural representation for this architecture because an entire subgraph can be encapsulated as a higher-level node.

Consider a reusable decision-making operation:

```text
FindBestCandidate
    ├── Filter
    ├── Evaluate
    ├── Rank
    └── Select
```

The entire operation can be represented as a node with defined inputs, outputs, applicable conditions, and internal structure.

Whether selecting a product, optimizing an engineering design, or allocating computational resources, the evaluation criteria may change while the overall operational structure remains useful.

The reasoning engine can manipulate this abstraction directly or expand it when more detail is needed.

Building on my earlier graph-constrained micro-agent architecture, I envision three complementary graph views:

| Graph | Represents |
| --- | --- |
| World Graph | What the system knows |
| Operation Graph | What the system can do |
| Execution Graph | What the system is currently doing |

These could be different semantic views of a unified graph rather than three independent data structures.

The architecture can be illustrated as follows:

```text
                    Goal / Task
                         │
                         ▼
       Abstraction-Aware Looped Transformer
       ┌───────────────────────────────────┐
       │ Shared computation Fθ             │
       │ Reason · Reflect · Control        │
       │ Abstract · Expand · Halt          │
       └───────────────────────────────────┘
                         ↕
               Adaptive Graph Engine
                         ↕
        ┌────────────────┼────────────────┐
        │                │                │
   World Graph     Operation Graph   Execution Graph
```

The Graph Engine dynamically selects and linearizes relevant subgraphs, providing the model with its current abstraction scope, objective, constraints, and execution state. It then updates the graph according to the operations proposed by the model and accepted by the runtime.

When the model discovers a useful composition of operations, it can be encapsulated and stored in the Operation Graph, becoming a building block for future reasoning.

```text
Reason → Compose → Abstract → Evaluate → Store → Reuse
```

Abstraction here is not merely about hiding details. It is about preserving the semantics and operational interfaces that remain useful for future tasks.

The graph provides recursive structure and persistent memory. The Looped Transformer provides shared computation. Abstraction awareness enables the model to navigate, control, and construct that structure.

## 6. From Philosophy to a Testable Hypothesis

The central hypothesis is:

**A shared, abstraction-aware recurrent neural network can learn operations that transfer across domains and abstraction levels, and improve reasoning through self-regulated computation and the construction of reusable abstractions.**

I would start with a small Looped Transformer and synthetic graph environments.

For example, train the model to compare, select, compose, and resolve dependencies, then combine these primitive operations into higher-level operations with similar relational structures.

A particularly interesting experiment would train the model on lower abstraction levels, freeze its parameters, and evaluate it on unfamiliar tasks involving deeper compositions of operations.

```text
Training: Level 0 → Level 1 → Level 2

              Freeze weights θ

Testing:  Level 3 → Level 4 → Level 5
```

Here, abstraction levels are defined by the depth of recursive operation composition, not simply by the number of reasoning steps.

The experiments could investigate the following questions:

| Hypothesis | Experimental test |
| --- | --- |
| Cross-domain transfer | Change domain semantics while preserving relational structure |
| Abstraction generalization | Test on previously unseen abstraction depths |
| Abstraction awareness | Evaluate the selection and transition of abstraction scopes |
| Memory decoupling | Replace external knowledge while keeping weights frozen |
| Recursive learning | Measure the benefit of newly discovered operations on future tasks |

The proposed architecture should be compared against conventional Transformers, fixed-loop Transformers, adaptive-loop Transformers, and models with external graph memory but without explicit abstraction awareness, under comparable parameter budgets, computational costs, and access to external knowledge.

If the model generalizes more effectively to unfamiliar abstraction levels and reduces the cost of future reasoning through accumulated operations, the results would support the architectural hypothesis.

Conversely, if shared computation fails to generalize to new abstraction levels, or explicit abstraction mechanisms provide no measurable benefits, the hypothesis would need to be reconsidered.

## Final Thoughts

This perspective suggests three partially independent but interacting dimensions along which intelligence can scale:

| Dimension | Potential scaling mechanism |
| --- | --- |
| Knowledge capacity | Expanding external memory |
| Reasoning depth | Increasing recurrent computation |
| Abstraction capacity | Constructing and reusing higher-level operations |

Rather than relying primarily on larger neural networks to improve all three, a fractal-inspired architecture could allow these capabilities to grow through different mechanisms.

What interests me most is not whether a Looped Transformer can execute more reasoning steps, but whether it can learn to understand and control the structure of its own reasoning.

**Intelligence should not be merely recursive computation, but recursive computation that learns to navigate, construct, and improve its own layers of abstraction.**

---

## References

1. Giannou et al. (2023). [Looped Transformers as Programmable Computers](https://proceedings.mlr.press/v202/giannou23a.html).
2. Saunshi et al. (2025). [Reasoning with Latent Thoughts: On the Power of Looped Transformers](https://arxiv.org/abs/2502.17416).
3. Geiping et al. (2025). [Scaling up Test-Time Compute with Latent Reasoning: A Recurrent Depth Approach](https://arxiv.org/abs/2502.05171).
4. Dehghani et al. (2019). [Universal Transformers](https://arxiv.org/abs/1807.03819).
5. Wang et al. (2025). [Hierarchical Reasoning Model](https://arxiv.org/abs/2506.21734).
