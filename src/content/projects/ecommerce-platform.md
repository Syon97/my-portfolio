---
title: "NovaCart E-Commerce Platform"
date: "2026-10-18"
order: 1
category: "Full-Stack"
featured: true
summary: "Multi-vendor storefront with real-time inventory locking and automated invoice generation."
stack: ["React", "TypeScript", "Laravel", "PostgreSQL"]
github: "https://github.com/username/novacart"
demo: "https://novacart.example.com"
---

## Overview
Built a scalable storefront capable of handling flash-sale traffic without overselling stock.

## Key Metrics
| Metric | Before | After |
|---|---|---|
| Checkout Latency | 1,850 ms | 320 ms |
| Cart Abandonment | 41% | 24% |
| Lighthouse Score | 72 | 98 |

## Architecture Highlights
- **Inventory Locking:** Atomic database transactions prevent race conditions during checkout.
- **Role-Based Access:** Separate portals for buyers, vendors, and finance admins.
