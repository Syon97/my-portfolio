---
title: "AssetTrack — Asset Management & Employee Claims Platform"
date: ""
order: 1
category: "Full-Stack"
featured: false
summary: "Ground-up Yii2 rebuild of a legacy PHP system into a full procurement, asset lifecycle, and employee claims platform with full BA documentation."
stack: ["PHP (Yii2)", "MySQL", "Bootstrap 5", "Session-based RBAC", "Graphviz", "Brevo"]
github: "https://github.com/Syon97/asset-management"
demo: ""
---

## Problem Statement
The legacy internal PHP system lacked authentication, relied on raw SQL, and could not support structured procurement approvals, asset lifecycle tracking, or employee expense claims.

## Business Analysis & Documentation
Authored a complete documentation suite (**SRS, FSD, TSD, UAT, ERD, and workflow diagrams**) used directly for management and IT sign-off before and during rollout.

| Module | Business Rules & Scope |
|---|---|
| **Procurement & Assets** | 5-step PR/PO approval chain, partial-delivery goods receiving, stock ledger, and QR-tagged hardware with full accessory, license, and ownership history |
| **Employee Claims** | 4-role RBAC auto-provisioned from the HR database, dynamic multi-stage approval routing per department hierarchy, annual limit enforcement, auto-calculated mileage, and batch payment processing |

## Technical Execution
- Rebuilt the platform from the ground up in **PHP (Yii2)** and **MySQL** with session-based RBAC.
- Migrated **3,000+ historical records** while preserving original physical sticker IDs.
- Integrated **Graphviz** for workflow visualization and **Brevo** for automated email notifications.
