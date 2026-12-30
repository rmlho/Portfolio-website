---
title: "Inventory Control C"
description: "A command-line inventory manager in C with product CRUD, stock movements, filtering, sorting, 11 reports, and file-based persistence."
technologies:
  - "C"
  - "GCC"
  - "File I/O"
  - "Bubble Sort"
repository: "https://github.com/rmlho/controle-estoque-c"
image: "/projects/controle-estoque-c/cover.png"
imageAlt: "Demonstration of the C inventory control system"
---

## Overview

A command-line inventory system for registering and managing products, tracking stock movements, and generating reports. Data is persisted in files between runs.

## Demo

![Demonstration of the C inventory control system](/Portfolio-website/projects/controle-estoque-c/demo.gif)

## Features

- Add, update, and remove products
- Record stock entries and exits
- Search by code, name, category, or status
- Sort by name, quantity, or value
- Generate 11 inventory reports, including category summaries and low-stock products

## Concepts

The project applies C structs, pointers, input validation, bubble sort, and file handling for persistence.

## Build and run

With GCC installed, compile and run the program:

```bash
gcc main.c -o main
./main
```
