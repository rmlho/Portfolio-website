---
title: "File Converter FaaS"
description: "Serverless backend for an Android file-conversion app: direct uploads, asynchronous processing and temporary job status, with no database."
technologies:
  - "Java 21"
  - "Quarkus"
  - "AWS Lambda"
  - "Amazon S3"
  - "Amazon SQS"
  - "Redis"
image: "/projects/file-converter-faas/architecture.png"
imageAlt: "Simplified architecture diagram of the file conversion backend"
imageFit: "contain"
---

## Overview

File Converter FaaS is the serverless backend of an Android app I'm building to convert documents and images. Conversions run in the background, and the system has no database: files and job status are temporary by design.

> **Status:** back end implemented, infrastructure not yet deployed. Android front end in progress. Source code is private because this is a commercial project.

## Architecture

![Simplified architecture of the file conversion backend](/projects/file-converter-faas/architecture.png)

Clients upload files directly to storage using temporary links, so the API never has to carry large files. A queue decouples the upload from the processing, and a processing function converts the file in the background while a cache tracks the job status. The client checks progress through a status function and downloads the result through another temporary link.

## Design decisions

- **Direct upload.** Files go straight to storage, which keeps the functions small and cheap.
- **Asynchronous processing.** The queue separates upload from conversion, so the app never has to wait for a conversion inside a single request.
- **Temporary state instead of a database.** Job status lives in a cache with an expiration, which fits short-lived work and keeps infrastructure minimal.
- **Privacy by design.** No permanent user data is stored.
- **Serverless.** Cost follows usage, which matters for a product that is just starting.

## What I learned

- Designing around what the application actually needs, instead of defaulting to a SQL database.
- Using Redis for volatile state in a stateless, event-driven flow.

## Technology

Java 21 and Quarkus on AWS Lambda. Amazon S3 for storage, Amazon SQS for the queue and Redis for job status.
