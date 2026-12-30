---
title: "File Converter FaaS"
description: "A serverless file-conversion API that uses pre-signed S3 uploads and asynchronous Lambda processing, with Redis-backed job status."
technologies:
  - "Java 21"
  - "Quarkus"
  - "AWS Lambda"
  - "API Gateway"
  - "Amazon S3"
  - "Amazon SQS"
  - "Redis"
  - "Apache PDFBox"
  - "Apache POI"
image: "/projects/file-converter-faas/architecture.png"
imageAlt: "Architecture diagram for the asynchronous file conversion service"
imageFit: "contain"
---

## Overview

File Converter FaaS is a serverless API for converting documents and images. It separates file transfer from processing: clients upload directly to Amazon S3 with a pre-signed URL, while conversion runs asynchronously in AWS Lambda.

## Architecture

![File Converter FaaS architecture: direct upload to S3, SQS-triggered processing, Redis job state, and pre-signed downloads](/Portfolio-website/projects/file-converter-faas/architecture.png)

The diagram shows the request and upload function, S3 input storage, an S3-to-SQS event flow, and a processing function. Redis tracks each job as `PENDING`, `PROCESSING`, `COMPLETED`, or `FAILED`. Converted files are saved under the output prefix in S3.

The architecture is documented in the repository; the diagram notes that its infrastructure has not yet been deployed.

## API flow

1. `POST /uploads` validates the requested format pair, creates a job, and returns its ID and a pre-signed S3 upload URL.
2. The client uploads the file directly to S3. The URL is valid for 10 minutes.
3. An S3 event delivered through SQS invokes the conversion worker. The worker claims a Redis lock, converts the file, and stores the result in S3.
4. `GET /jobs/{id}` returns the current job status. Once complete, it also returns a pre-signed download URL.

Job state is kept in Redis for 24 hours. A rate limiter allows up to 30 requests per minute per client IP.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/uploads` | Start a conversion and receive an upload URL. |
| `GET` | `/jobs/{id}` | Check status and receive a download URL when ready. |

## Supported conversions

- PDF to DOCX, JPEG, PNG, or XLSX
- DOCX to PDF
- JPEG to PDF or PNG
- PNG to PDF or JPEG
- XLSX to PDF

JPEG and PNG inputs can also be combined into a multi-page PDF.

## Run locally

The project uses Quarkus Dev Services for local Redis and S3 development dependencies.

```bash
./mvnw quarkus:dev
```

## Technology

Java 21 and Quarkus power the API and Lambda handlers. Amazon S3 stores uploads and converted files, SQS decouples upload from processing, and Redis tracks job state and processing locks. Apache PDFBox and Apache POI provide document conversion support.
