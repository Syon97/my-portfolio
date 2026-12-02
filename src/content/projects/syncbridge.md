---
title: "SyncBridge — MySQL Database Sync Platform"
date: ""
order: 1
category: "BA & Documentation"
featured: false
summary: "Scheduled local-to-cloud MySQL sync platform with conflict resolution, retry logic, and a full pre-code BA documentation suite."
stack: ["PHP (Yii2)", "MySQL", "Async Job Queue", "JWT Auth", "Chart.js"]
github: "https://github.com/Syon97/syncbridge"
demo: ""
---

## Problem Statement
Teams running both local and cloud MySQL instances often struggle with manual data reconciliation, silent sync failures, and conflicting writes.

## Business Analysis & Documentation
Before writing any application code, I authored a complete BA documentation suite to define system boundaries, edge cases, and acceptance criteria:

| Document | Scope Covered |
|---|---|
| **SRS** | System scope, user roles, sync scheduling rules, and non-functional reliability targets |
| **FSD** | Timestamp-based change detection logic and four conflict resolution strategies |
| **TSD** | Database schema, async job queue architecture, retry backoff, and JWT auth flow |
| **UAT Scripts** | End-to-end test cases covering network drops, conflict resolution, and dashboard alerts |

## Technical Execution
- Built with **PHP (Yii2)**, **PDO**, and **MySQL** using an async job queue with automated retry logic.
- Implemented a live monitoring dashboard using **Bootstrap 5** and **Chart.js** to surface sync health and failures.
