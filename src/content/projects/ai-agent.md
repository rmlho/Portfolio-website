---
title: "AI Prospecting Agent"
description: "A Python tool that finds local businesses without websites using OpenStreetMap, then uses Groq AI to generate a tailored prospecting report."
technologies:
  - "Python"
  - "OpenStreetMap"
  - "Overpass API"
  - "Groq API"
  - "GPT OSS 120B"
repository: "https://github.com/rmlho/AI-Agent"
image: "/projects/ai-agent/cover.svg"
imageAlt: "OpenStreetMap business pins beside an AI-generated prospecting report"
---

## Overview

A Python agent that searches for local businesses in Campina Grande, Brazil, and identifies listings without a registered website. It then uses Groq's GPT OSS 120B model to prepare a commercial report with tailored talking points and an outreach strategy.

## How it works

1. Queries the OpenStreetMap Overpass API for selected business categories within a configurable radius.
2. Keeps named listings without a `website`, `contact:website`, or `url` tag, prioritizing those with phone numbers.
3. Sends a limited set of results to Groq and generates a prospecting report.

## Configuration and usage

The script requires Python 3.9+, `requests`, `python-dotenv`, and a Groq API key stored as `GROQ_API_KEY` in a local `.env` file. Search coordinates, radius, categories, result limit, and model are configurable in `agente.py`.

```bash
pip install requests python-dotenv
python agente.py
```

## Limitations

OpenStreetMap coverage can be incomplete, so listings should be checked manually before contacting a business. The Overpass and Groq services can also impose rate limits; the script retries temporary Groq errors.
