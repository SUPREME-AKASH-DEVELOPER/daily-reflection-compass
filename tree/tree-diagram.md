# The tree

Drawn from `reflection-tree.json` by `npm run diagram`.

```mermaid
flowchart TD
  START(["Start"])
  B1>"First, what happened and what you did about it."]
  A1_Q1["Something didn’t go to plan today. What did you do first?"]
  A1_Q2["What shaped today the most?"]
  A1_Q3["If today ran again, what would change it?"]
  A1_DECIDE{"A1_DECIDE"}
  A1_R_HARD("Some days leave very little room to move, and…")
  A1_R3("All three answers point to things you did.…")
  A1_R2("Mostly you looked at your own moves first, and…")
  A1_R1("Today mostly happened around you, though you…")
  A1_R0("Today felt decided by other things: people,…")
  B2>"Next, what you gave and what you hoped for."]
  A2_Q1["What did you give today?"]
  A2_Q2["What’s still on your mind this evening?"]
  A2_Q3["Someone else gets the credit for your work. You feel…"]
  A2_DECIDE{"A2_DECIDE"}
  A2_R_HARD("A day when you have little to give isn’t a…")
  A2_R3("You kept thinking about what you could add,…")
  A2_R2("You gave freely, and part of you noticed what…")
  A2_R1("Fairness was on your mind more than giving.…")
  A2_R0("Today you mostly counted what was missing.…")
  B3>"Last, who else was in your day."]
  A3_Q1["Who did you think about most?"]
  A3_Q2["When something had to be decided, whose side did you see?"]
  A3_Q3["What would make tomorrow a good day?"]
  A3_DECIDE{"A3_DECIDE"}
  A3_R_HARD("You’d like rest, and that’s a real answer.…")
  A3_R3("Your view reached well past yourself today, to…")
  A3_R2("You held your own view and made room for…")
  A3_R1("Most of today was seen from where you stand,…")
  A3_R0("Today was mostly about you, which is sometimes…")
  B4>"That’s all nine. Here’s your day, read back."]
  SUMMARY_GATE{"SUMMARY_GATE"}
  SUMMARY[["Summary"]]
  B5>"Fold it up and leave it here. Tomorrow gets its own paper."]
  END(["Good night"])
  START --> B1
  B1 --> A1_Q1
  A1_Q1 --> A1_Q2
  A1_Q2 --> A1_Q3
  A1_Q3 --> A1_DECIDE
  A1_DECIDE -->|"stuck 1+"| A1_R_HARD
  A1_DECIDE -->|"internal 3+"| A1_R3
  A1_DECIDE -->|"internal 2+"| A1_R2
  A1_DECIDE -->|"internal 1+"| A1_R1
  A1_DECIDE -->|"otherwise"| A1_R0
  A1_R_HARD --> B2
  A1_R3 --> B2
  A1_R2 --> B2
  A1_R1 --> B2
  A1_R0 --> B2
  B2 --> A2_Q1
  A2_Q1 --> A2_Q2
  A2_Q2 --> A2_Q3
  A2_Q3 --> A2_DECIDE
  A2_DECIDE -->|"empty 1+"| A2_R_HARD
  A2_DECIDE -->|"contribution 3+"| A2_R3
  A2_DECIDE -->|"contribution 2+"| A2_R2
  A2_DECIDE -->|"contribution 1+"| A2_R1
  A2_DECIDE -->|"otherwise"| A2_R0
  A2_R_HARD --> B3
  A2_R3 --> B3
  A2_R2 --> B3
  A2_R1 --> B3
  A2_R0 --> B3
  B3 --> A3_Q1
  A3_Q1 --> A3_Q2
  A3_Q2 --> A3_Q3
  A3_Q3 --> A3_DECIDE
  A3_DECIDE -->|"tired 1+"| A3_R_HARD
  A3_DECIDE -->|"outward 3+"| A3_R3
  A3_DECIDE -->|"outward 2+"| A3_R2
  A3_DECIDE -->|"outward 1+"| A3_R1
  A3_DECIDE -->|"otherwise"| A3_R0
  A3_R_HARD --> B4
  A3_R3 --> B4
  A3_R2 --> B4
  A3_R1 --> B4
  A3_R0 --> B4
  B4 --> SUMMARY_GATE
  SUMMARY_GATE -->|"picks the opening line"| SUMMARY
  SUMMARY --> B5
  B5 --> END
```
