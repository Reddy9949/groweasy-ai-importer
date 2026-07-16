# 🚀 GrowEasy AI Importer

> AI-powered CRM CSV Importer that intelligently extracts, maps, validates, and transforms leads from any CSV format into a standardized CRM structure using Large Language Models (Groq, Gemini, or Ollama).

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Express](https://img.shields.io/badge/Express-Node.js-green)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-38BDF8)
![AI](https://img.shields.io/badge/AI-Groq%20%7C%20Gemini%20%7C%20Ollama-purple)
![License](https://img.shields.io/badge/License-MIT-success)

---

## 📖 Overview

GrowEasy AI Importer is a full-stack AI-powered CRM import platform that enables users to upload CSV files from any source and automatically transform them into standardized CRM records.

Unlike traditional CSV importers that rely on fixed column names, this application uses intelligent header detection, AI-powered field extraction, validation, and normalization to support almost any spreadsheet layout.

Supported CSV sources include:

- Facebook Lead Ads
- Google Ads Exports
- Excel Sheets
- Real Estate CRM exports
- Sales Reports
- Marketing Agency Reports
- Manually Created CSV Files

---

# ✨ Features

## 📊 Dashboard

- Live analytics dashboard
- Total Imports
- Contacts Processed
- Mapping Accuracy
- Active AI Provider
- Import Volume Chart
- Recent Activity

---

## 📂 CSV Import

- Drag & Drop Upload
- File Picker Upload
- Client-side CSV Parsing
- Responsive Preview Table
- Sticky Headers
- Search & Filtering

---

## 🤖 AI Powered CRM Extraction

Supports multiple AI providers:

- ✅ Groq
- ✅ Google Gemini
- ✅ Ollama (Local)

Features:

- AI Header Detection
- Intelligent CRM Field Mapping
- Row Normalization
- Batch Processing
- Retry Logic
- Structured JSON Validation

---

## 📋 CRM Field Extraction

Automatically extracts:

- Created Date
- Name
- Email
- Mobile Number
- Company
- City
- State
- Country
- Lead Owner
- CRM Status
- CRM Notes
- Data Source
- Possession Time
- Description

---

## 📈 Results Hub

- Import Summary
- Processing Timeline
- Metadata Panel
- CRM Results Table
- Confidence Badges
- Search
- Sorting
- Pagination
- Export CSV
- Export JSON

---

## 📜 History

- Import History
- AI Provider Used
- Processing Date
- Accuracy
- Status
- Clear History

---

## ⚙️ Settings

Configure:

- AI Provider
- API Keys
- Model Names
- Batch Size
- Connection Testing

---

# 🏗️ Architecture

```
                        CSV Upload
                             │
                             ▼
                 Client-side CSV Parsing
                             │
                             ▼
                  Header Detection Engine
                             │
                             ▼
                    Backend Import API
                             │
                             ▼
               Rule-based Field Mapping
                             │
                             ▼
                 AI Provider Factory
          ┌─────────┬──────────┬─────────┐
          ▼         ▼          ▼
       Groq      Gemini     Ollama
          │         │          │
          └─────────┴──────────┘
                    │
                    ▼
             CRM Validation Engine
                    │
                    ▼
           Results + Export + History
```

---

# 🧩 Tech Stack

## Frontend

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- PapaParse

---

## Backend

- Express.js
- TypeScript
- Zod
- Node.js

---

## AI Providers

- Groq
- Google Gemini
- Ollama

---

# 📁 Project Structure

```
groweasy-ai-importer/

├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── features/
│   │   └── services/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── schemas/
│   │   ├── prompts/
│   │   ├── mapping/
│   │   └── types/
│
├── shared/
│
└── README.md
```

---

# 🔄 Application Flow

```
Upload CSV
      │
      ▼
Preview Records
      │
      ▼
Confirm Import
      │
      ▼
Header Mapping
      │
      ▼
AI Extraction
      │
      ▼
Validation
      │
      ▼
CRM Results
      │
      ▼
History
      │
      ▼
Export
```

---

# ⚡ API Endpoints

## Import

```
POST /api/import
```

Processes uploaded CSV records.

---

## Export CSV

```
GET /api/import/export/csv
```

---

## Export JSON

```
GET /api/import/export/json
```

---

## Settings

```
GET /api/settings
POST /api/settings
POST /api/settings/test
```

---

## History

```
GET /api/history
DELETE /api/history
```

---

# 🚀 Getting Started

## Clone Repository

```bash
git clone https://github.com/reddy9949/groweasy-ai-importer.git

cd groweasy-ai-importer
```

---

## Backend Setup

```bash
cd backend

npm install

npm run dev
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

# 🔐 Environment Variables

## Backend

```env
PORT=5000

AI_PROVIDER=groq

GROQ_API_KEY=

GROQ_MODEL=
```

---

## Frontend

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

---

# 📸 Screenshots

## Dashboard

> Add dashboard screenshot here

## CSV Upload

> Add upload page screenshot here

## Results

> Add results page screenshot here

## History

> Add history screenshot here

## Settings

> Add settings screenshot here

---

# 🌟 Highlights

- AI-powered CRM extraction
- Multi-Provider AI Architecture
- Dynamic Header Mapping
- Batch Processing
- Retry Logic
- Export Support
- Responsive Dashboard
- Search & Pagination
- Import History
- Production-ready Architecture

---

# 📌 Future Improvements

- Authentication
- Database Persistence
- Duplicate Lead Detection
- AI Confidence Analytics
- Webhook Integration
- Background Job Queue
- Docker Deployment

---

# 📄 License

MIT License

---

# 👨‍💻 Author

**Anil Kumar**

GitHub: https://github.com/reddy9949

LinkedIn: https://www.linkedin.com/in/papasani-anil-kumar-28267815a/

---

> Developed as part of the **GrowEasy Software Developer Assignment** showcasing AI-powered CSV ingestion, intelligent CRM mapping, and production-ready full-stack engineering.