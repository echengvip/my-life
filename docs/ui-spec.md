
# My Life MVP - UI SPEC (Figma Level)

Version: v1.0
Platform: Mobile First (iOS / Android)

---

# 1. Design Principles

## Core Philosophy

- Life = Timeline + Data + Emotion
- Minimal, calm, reflective UI
- High readability
- Soft hierarchy
- Card-based layout

---

# 2. Visual Style

## 2.1 Color System

### Primary Colors

```css
--primary: #4F7DF3
--primary-light: #6B95FF
--primary-dark: #3456C2
````

### Semantic Colors

```css
--success: #57C27A
--warning: #FFB84D
--danger: #FF6B6B
--info: #4DA3FF
```

### Neutral Colors

```css
--bg: #F7F8FC
--card: #FFFFFF
--text-primary: #1F2937
--text-secondary: #6B7280
--border: #E5E7EB
```

### Dark Mode

```css
--bg: #0F172A
--card: #111827
--text-primary: #F9FAFB
--text-secondary: #9CA3AF
```

---

## 2.2 Typography

Font: SF Pro / Inter / PingFang SC

```text
H1: 28px / Bold
H2: 22px / SemiBold
H3: 18px / Medium
Body: 16px / Regular
Small: 14px / Regular
Caption: 12px / Light
```

---

## 2.3 Spacing System (8pt Grid)

```text
4px
8px
12px
16px
24px
32px
40px
48px
```

---

## 2.4 Border Radius

```text
Small Card: 12px
Card: 20px
Large Card: 28px
Button: 14px
FAB: 999px
```

---

## 2.5 Shadows

```css
--shadow-sm: 0 2px 6px rgba(0,0,0,0.05)
--shadow-md: 0 6px 18px rgba(0,0,0,0.08)
--shadow-lg: 0 12px 30px rgba(0,0,0,0.12)
```

---

# 3. Layout System

## Frame Size (Mobile First)

```text
iPhone 14 / 15:
375 x 812
```

Safe Area Required.

---

## Grid

* 4 column grid
* 16px padding
* 8px gap

---

# 4. Core Components

## 4.1 Card

```text
padding: 16px
radius: 20px
background: var(--card)
shadow: --shadow-sm
```

Usage:

* records
* goals
* stats
* timeline items

---

## 4.2 Primary Button

```text
height: 48px
radius: 14px
background: primary
text: white
font-weight: 600
```

---

## 4.3 Floating Action Button (FAB)

```text
size: 56px
radius: 999px
position: bottom-right
icon: "+"
color: primary
shadow: md
```

---

## 4.4 Input Field

```text
height: 44px
padding: 12px 16px
radius: 12px
border: 1px solid border
```

---

## 4.5 Timeline Item

```text
left: dot + line
right: content card
spacing: 16px
```

---

## 4.6 Progress Bar

```text
height: 8px
radius: 999px
background: #E5E7EB
fill: primary
```

---

## 4.7 Stat Card

```text
layout: vertical
big number + label
```

---

# 5. Page Specifications (15 Screens)

---

# PAGE 01 - Home Dashboard

## Layout

```
[Top Bar]
Hello, User

[Life Progress Card]
- Days lived
- Progress ring

[Today Stats Grid]
Income | Expense
Records | Goals

[AI Summary Card]

[Recent Timeline List]
```

Card spacing: 16px

---

# PAGE 02 - Life Timeline

```
[Year Selector]
2026 | 2025 | 2024

[Timeline Feed]
- dot
- card
- image optional
```

Each item height: auto

---

# PAGE 03 - Record Feed

```
[Filter Tabs]
All | Diary | Expense | Photo

[Feed List]
Card:
- title
- content
- time
```

---

# PAGE 04 - Create Record

```
[Type Selector]
Diary / Expense / Photo

[Input Area]
- title
- content
- image

[Submit Button]
```

---

# PAGE 05 - Diary Detail

```
[Header Image]

[Title]

[Meta]
date | mood | location

[Content]
```

---

# PAGE 06 - Expense Home

```
[Monthly Summary Card]

[Pie Chart]

[Transaction List]
```

---

# PAGE 07 - Add Expense

```
[Amount Input - Large]
¥128

[Category Grid]
Food | Transport | Shopping

[Remark Input]

[Save Button]
```

---

# PAGE 08 - Goals Home

```
[Goal Cards]

Card:
- title
- progress bar
- % complete
```

---

# PAGE 09 - Goal Detail

```
[Title]

[Progress Ring]

[Progress Bar]

[Milestones List]
```

---

# PAGE 10 - Anniversaries

```
[Countdown Cards]

Card:
- title
- days left
```

---

# PAGE 11 - Profile

```
[Avatar]
Name
Level

[Stats Grid]
Records | Expenses | Goals
```

---

# PAGE 12 - Settings

```
Theme Toggle
Notification
Backup
Privacy
```

---

# PAGE 13 - AI Summary

```
[Daily Summary Card]

Text Block:
AI generated paragraph

[Insight Tags]
- Spending
- Activity
- Mood
```

---

# PAGE 14 - Login

```
Logo

Email Input
Password Input

Login Button

Social Login
```

---

# PAGE 15 - Onboarding

```
Slide 1: Welcome
Slide 2: Record life
Slide 3: Track growth

CTA: Start
```

---

# 6. Component Rules

## Consistency Rules

* All cards use same padding (16px)
* All spacing follows 8pt system
* No random colors allowed
* No mixed radius values

---

## Interaction Rules

* Tap = open detail
* Long press = edit
* Swipe = delete (optional)

---

# 7. Animation Guidelines

* Page transition: 200ms ease-out
* Card hover: scale 1.02
* FAB: bounce on appear
* Timeline: fade-in

---

# 8. Data Visualization Rules

* Always use simple charts
* No 3D charts
* Prefer:

  * Line chart (trend)
  * Pie chart (category)
  * Ring chart (progress)

---

# 9. Accessibility

* Font min: 14px
* Contrast ratio AA
* Click target min: 44px

---

# 10. Non-Negotiable Constraints

DO NOT:

* add social feed
* add chat
* add friends system
* add complex gamification
* over-design UI
* introduce unrelated screens

---

# END OF SPEC

````

