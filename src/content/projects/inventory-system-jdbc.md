---
title: "Inventory System JDBC"
description: "A Java inventory management application that stores product data in PostgreSQL through JDBC and includes a dedicated reporting flow."
technologies:
  - "Java"
  - "JDBC"
  - "PostgreSQL"
  - "Maven"
repository: "https://github.com/rmlho/inventory-system-JDBC"
image: "/projects/inventory-system-jdbc/cover.png"
imageAlt: "Demo of the Java inventory management application"
---

## Overview

A Java application for managing product records in a PostgreSQL database. It uses JDBC for database access and provides a separate entry point for inventory reports.

## Demo

![Demo of the Java inventory management application](/Portfolio-website/projects/inventory-system-jdbc/demo.gif)

## Features

- Add and update product records
- Organize products by category and status
- Persist inventory data in PostgreSQL through a DAO layer
- Generate reports with the `reportMain` entry point

## Run locally

The project requires JDK 8 or later, Maven, and a PostgreSQL database. Configure the JDBC connection details in the database class, then build with Maven and run `Main` or `reportMain` from the IDE.

```bash
mvn clean install
```
