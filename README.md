# 🧠 Daily Reflection Tree — Deterministic Reflection System

This project is a deterministic, decision-tree-based reflection tool designed as part of the **DT Fellowship Assignment**.

The system guides a user through an end-of-day reflection using structured questions and fixed options — with no AI used at runtime.

---

## 🎯 Objective

To design a reflection system that helps users understand:

* **How they responded to events** (Locus of Control)
* **What they contributed vs expected** (Orientation)
* **How wide their perspective was** (Radius of Concern)

The system is fully deterministic:

> Same inputs → same outputs → every time

---

## 🧠 Core Design — The Three Axes

### 1. Locus (Victim vs Victor)

Based on Julian Rotter and Carol Dweck
Measures whether the user sees control internally or externally.

---

### 2. Orientation (Contribution vs Entitlement)

Based on Amy Campbell and Organizational Citizenship Behavior
Measures whether the user focuses on contribution or expectations.

---

### 3. Radius (Self vs Others)

Inspired by Abraham Maslow and perspective-taking research
Measures how wide the user’s concern extends (self → team → customer).

---

## 🌳 Tree Structure Overview

* **Total Nodes:** 36
* **Question Nodes:** 9
* **Decision Nodes:** 4
* **Reflection Nodes:** 15
* **Bridge Nodes:** 5
* **Summary Node:** 1
* **End Node:** 1

### Node Types

| Type         | Description                     |
| ------------ | ------------------------------- |
| `start`      | Begins the session              |
| `question`   | User selects from fixed options |
| `decision`   | Routes based on prior answers   |
| `reflection` | Shows insight based on path     |
| `bridge`     | Transitions between axes        |
| `summary`    | Final synthesis                 |
| `end`        | Ends the session                |

---

## ⚙️ Deterministic Design

This system does **not use AI at runtime**.

Instead, it uses:

* Fixed options for every question
* Predefined branching logic
* Signal-based state tracking
* Template-based reflections

### Signals Example

```json
axis1:internal
axis2:contribution
axis3:outward
```

These signals are accumulated and used to:

* Route decisions
* Generate reflections
* Build the final summary

---

## 🔀 Decision Logic

The tree includes 4 decision nodes:

* `A1_DECIDE` → Axis 1 routing
* `A2_DECIDE` → Axis 2 routing
* `A3_DECIDE` → Axis 3 routing
* `SUMMARY_GATE` → Final summary tone selection

All decisions follow:

> **First-match-wins + default fallback**

---

## 🧾 Summary System

The summary includes:

* A **dynamic opener** (from `SUMMARY_GATE`)
* A **3-line scorecard**:

  * Agency (Axis 1)
  * Orientation (Axis 2)
  * Radius (Axis 3)
* A **conditional cross-axis insight** (max 1 line)

Example:

```
Agency: Internal  
Orientation: Contribution  
Radius: Outward  
```

---

## 📂 Project Structure

```id="x8m1p2"
/tree/
  reflection-tree.json
  tree-diagram.md

write-up.md
README.md
```

---

## ▶️ How It Works

1. Start at `START`
2. User answers structured questions
3. Signals accumulate across axes
4. Decisions route based on signals
5. Reflections are shown using templates
6. Summary is generated deterministically
7. Session ends at `END`

---

## 🛠️ (Optional) Running the Agent

You can build a simple CLI or web app that:

* Loads `reflection-tree.json`
* Traverses nodes based on user selections
* Maintains state (answers + signals)
* Displays reflections and summary

---

## 🤖 AI Usage (During Development Only)

AI tools were used to:

* Refine question phrasing
* Simulate user responses
* Validate branching logic

However:

> ❌ No AI is used in the final runtime system

---

## 🚫 Hallucination Control

To ensure reliability:

* All logic is rule-based
* No generated outputs
* Only predefined templates used
* Psychological concepts were cross-verified

---

## ✍️ Author

AKASH
DT Fellowship Assignment Submission

---

## 📌 Note

This project demonstrates **Knowledge Engineering** — converting human behavioral frameworks into structured, navigable systems.

---

## 🚀 Final Thought

> This is not a chatbot.
> This is a thinking system.
