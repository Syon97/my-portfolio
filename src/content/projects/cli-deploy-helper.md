---
title: "ShipFast CLI"
date: "2026-05-22"
order: 3
category: "Tooling"
featured: false
summary: "Zero-config CLI tool that validates environment variables and runs pre-deploy checks."
stack: ["Node.js", "TypeScript"]
github: "https://github.com/username/shipfast-cli"
demo: ""
---

## Overview
A lightweight developer utility to catch missing `.env` keys before pushing to production.

## Supported Checks
| Check Type | Exit Code on Fail | Auto-Fix Available |
|---|---|---|
| Missing `.env` key | `1` | Yes |
| Unused dependencies | `0` (Warning) | No |
| TypeScript strict build | `1` | No |
