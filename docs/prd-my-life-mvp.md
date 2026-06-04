
---

# 我的人生（My Life）MVP PRD

````markdown
# My Life MVP PRD

## Project Overview

Product Name: 我的人生 (My Life)

Version: MVP v1.0

Platform:
- iOS
- Android
- Web (PWA)

Goal:

Build a personal life management application that combines:

- Daily diary
- Personal accounting
- Life timeline
- Goals tracking
- Anniversary reminders

The product should help users record, organize and review their life journey.

---

# Product Vision

Record every day.

Review every year.

Preserve a lifetime.

---

# Target Users

## Primary Users

Young professionals (18-40 years old)

Characteristics:

- Keep personal records
- Track spending
- Set life goals
- Enjoy self-growth
- Like reviewing memories

---

# MVP Scope

Only implement the following modules:

1. Authentication
2. Home Dashboard
3. Diary
4. Accounting
5. Goals
6. Anniversaries
7. Life Timeline
8. Profile

Anything else is out of scope.

---

# Navigation Structure

Bottom Navigation:

- Home
- Life
- Record
- Goals
- Profile

---

# Module 1: Authentication

## Features

### Login

Methods:

- Email Login
- Google Login
- Apple Login

### User Profile

Fields:

- id
- nickname
- avatar
- birthday

---

# Module 2: Home Dashboard

## Purpose

Provide a quick overview of life data.

## Components

### Life Progress Card

Display:

- Days lived
- Estimated lifespan progress

Example:

Life Day:
10957

Life Progress:
31%

### Today's Summary

Display:

- income
- expense
- records count
- goals progress

### Upcoming Anniversary

Display:

- title
- countdown days

### AI Daily Summary

Auto-generated daily summary.

Example:

Today you created 3 records,
spent ¥128,
and completed 1 goal task.

---

# Module 3: Records

## Purpose

Record daily life events.

## Record Types

### Diary

Fields:

- title
- content
- mood
- weather
- location

### Photo Record

Fields:

- image
- caption

### Quick Note

Fields:

- content

---

# Create Record

User can create:

- Diary
- Photo
- Note

---

# Record Feed

Display records in chronological order.

Sort:

Newest first.

---

# Module 4: Accounting

## Purpose

Track personal income and expenses.

### Expense

Fields:

- amount
- category
- remark
- date

### Income

Fields:

- amount
- category
- remark
- date

---

## Categories

Expense:

- Food
- Shopping
- Transport
- Entertainment
- Housing
- Other

Income:

- Salary
- Bonus
- Side Income
- Other

---

## Statistics

Display:

- Monthly expense
- Monthly income
- Balance

Charts:

- Pie Chart
- Trend Line Chart

---

# Module 5: Goals

## Purpose

Track long-term goals.

### Create Goal

Fields:

- title
- description
- target_value
- current_value
- deadline

Example:

Save 100,000 RMB

Current:
65,000 RMB

Target:
100,000 RMB

---

## Goal Progress

Display:

Progress %

Progress Bar

---

# Module 6: Anniversaries

## Purpose

Remember important dates.

### Anniversary Fields

- title
- date
- type

Types:

- Birthday
- Relationship
- Wedding
- Graduation
- Custom

---

## Countdown

Display:

Days Remaining

Example:

Mom's Birthday

8 Days Left

---

# Module 7: Life Timeline

## Purpose

Aggregate all life events.

## Timeline Sources

- Diaries
- Photos
- Expenses
- Goals
- Anniversaries

---

## Timeline View

Group by:

- Year
- Month

Example:

2026

- Started new job
- Traveled to Shanghai
- Saved 50,000 RMB

---

# Module 8: Profile

## Components

### User Statistics

Display:

- Total Records
- Total Expenses
- Total Goals
- Consecutive Days

### Settings

- Dark Mode
- Notifications
- Data Backup

---

# AI Features

## Daily Summary

Generate once per day.

Input:

- diary
- expenses
- goals

Output:

Natural language summary.

Example:

Today was productive.
You recorded 4 events,
spent ¥128,
and moved closer to your savings goal.

---

# Database Schema

## User

```prisma
model User {
  id String @id @default(cuid())

  nickname String
  avatar String?

  birthday DateTime?

  createdAt DateTime @default(now())
}
````

## Record

```prisma
model Record {
  id String @id @default(cuid())

  userId String

  type RecordType

  title String?

  content String?

  imageUrl String?

  mood String?

  weather String?

  location String?

  createdAt DateTime @default(now())
}
```

## Expense

```prisma
model Expense {
  id String @id @default(cuid())

  userId String

  amount Decimal

  type ExpenseType

  category String

  remark String?

  date DateTime
}
```

## Goal

```prisma
model Goal {
  id String @id @default(cuid())

  userId String

  title String

  description String?

  targetValue Float

  currentValue Float

  deadline DateTime?
}
```

## Anniversary

```prisma
model Anniversary {
  id String @id @default(cuid())

  userId String

  title String

  date DateTime

  type String
}
```

---

# Non Functional Requirements

Performance:

* Initial load < 2 seconds

Accessibility:

* WCAG AA

Responsive:

* Mobile First

Dark Mode:

* Required

Offline Support:

* Required

---

# Out Of Scope

Do NOT build:

* Social features
* Friends system
* Chat
* Community
* Life Map
* AI Chat Assistant
* AI Biography
* Family Sharing
* Achievement System

These belong to future versions.

---

# Success Metrics

30-Day Goals

* 100 registered users
* 30% D7 retention
* 20% D30 retention
* Average 1 record/day per active user

---

# Deliverables

Codex should generate:

1. Database schema
2. API routes
3. Authentication
4. UI pages
5. CRUD operations
6. State management
7. Charts
8. Responsive design
9. Dark mode
10. Unit tests

````
