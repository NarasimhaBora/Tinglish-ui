# Tinglish UI - Telugu Translation Application

English to Telugu (Tinglish) translation web application built with React, TypeScript, and Vite.

---

## 🛠️ Tech Stack

- **Frontend**: React 19.2.0, TypeScript 5.9.3
- **Build Tool**: Vite 8.0.0
- **State Management**: Zustand 5.0.11
- **Router**: React Router DOM 7.13.1
- **Editor**: TipTap 3.20.0 (Rich text editing)
- **HTTP Client**: Axios 1.13.6 (250-second timeout)
- **Export**: jsPDF 4.2.0 (PDF generation)
- **Dev Tools**: ESLint, TypeScript ESLint

---

## 🏗️ Architecture

```
User Input → React Components → State (Zustand)
                                    ↓
                        translatorService.ts
                                    ↓
                        Axios (250s timeout)
                                    ↓
                        Backend API (localhost:8080)
                                    ↓
                        Translation Service
```

**Layers:**
1. **UI Layer** - React components (TranslatorPage, TeluguEditor, Toolbar)
2. **State Layer** - Zustand for app state
3. **Service Layer** - translatorService.ts (API calls)
4. **API Layer** - Axios HTTP client with 250-second timeout

---

## 📁 Directory Structure

```
src/
├── components/
│   ├── TeluguEditor.tsx          # Text editor component
│   ├── Toolbar.tsx               # Action buttons
│   ├── pdfExport.ts              # PDF export
│   └── translator/
│       ├── TranslatorPage.tsx    # Main page
│       ├── Editor.tsx
│       ├── Toolbar.tsx
│       └── translatorService.ts  # API service
├── App.tsx                        # Root component
├── main.tsx
├── index.tsx
└── tinglish.env                  # Environment variables
```

---

## 🔄 Application Flow

```
1. User enters English text
2. Clicks "Translate" button
3. translatorService.translateText() called
4. Axios POST to: /tinglish-service/v1/translations
5. Backend processes (can take up to 240 seconds)
6. Response received within 250-second timeout
7. Zustand state updated with translation
8. UI renders Telugu (Tinglish) text
9. User can export as PDF or copy text
```

---

## 🔌 API Configuration

- **Base URL**: `http://localhost:8080/api`
- **Endpoint**: `/tinglish-service/v1/translations` (POST)
- **Timeout**: 250 seconds (250,000 ms)
- **Request**: `{ "text": "English text" }`
- **Response**: `{ "translatedText": "Telugu text" }`

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

**Development**: http://localhost:5173 (or next available port)

---

## 📋 Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## ✨ Features

- Real-time English → Telugu translation
- Rich text editing with formatting
- PDF export functionality
- Handles long-running requests (250s timeout)
- Type-safe with TypeScript
- Fast development with Vite HMR
