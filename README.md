# RFP Qualifier Dashboard

React dashboard for an AI-powered UK government tender monitoring pipeline.

## Architecture
contractsfinder.service.gov.uk (API)
↓
n8n (workflow orchestration)
↓
OpenAI GPT-5.4-mini (tender scoring)
↓
Google Sheets (data storage)
↓
React Dashboard (this repo)

## What it does

Automatically fetches live tenders from the UK government procurement API, scores each one using AI against three criteria (scope clarity, deadline, access barriers), and displays results in a filterable dashboard.

## Stack

- **n8n** — workflow automation, deduplication, scheduled triggers
- **OpenAI API** — structured JSON scoring via custom prompt
- **Google Sheets API** — lightweight backend/database
- **React + Vite** — frontend dashboard

## Features

- Table and Card views
- Filter by recommendation (APPLY / REVIEW / SKIP)
- Filter by score (0–10) and deadline risk (LOW / MEDIUM / HIGH)
- Search by title or buyer
- "Run tender search" button triggers n8n webhook directly
- Dark theme

## Setup

```bash
cp .env.example .env
# Fill in VITE_GOOGLE_SHEETS_API_KEY and VITE_SPREADSHEET_ID
npm install
npm run dev
```
## n8n Workflow

Import `n8n/workflow.json` into your n8n instance (Workflows → Import from file).

After importing, reconnect your own credentials:
- Google Sheets Service Account
- OpenAI API key

Update the Spreadsheet ID in the Google Sheets nodes to point to your own sheet.

## Environment variables

| Variable | Description |
|---|---|
| `VITE_GOOGLE_SHEETS_API_KEY` | Google Cloud API key (read-only, Sheets API) |
| `VITE_SPREADSHEET_ID` | Google Sheets document ID |
