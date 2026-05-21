<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=30&duration=3500&pause=900&color=6366F1&center=true&vCenter=true&width=740&height=80&lines=Code+Council;A+council+of+AI+models+reviews+your+code;Claude+%2B+Gemini+%2B+GPT%2C+together" alt="Code Council" />

### 🏛️ One question. Multiple frontier AI models. One verdict.

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Inngest](https://img.shields.io/badge/Inngest-000000?style=for-the-badge&logo=inngest&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

</div>

---

## 🧭 Overview

**Code Council** is an AI code-review app built on a simple idea: *don't trust a single model — convene a council.* Submit a coding question or snippet and it is sent to **multiple frontier AI models** at once — Anthropic Claude, Google Gemini, and OpenAI GPT. Each model analyzes the problem independently, and the results are gathered into a single, easy-to-read verdict page.

The heavy lifting runs as background jobs, so you get a shareable result page that stays available even after the analysis finishes.

## ✨ Features

- 🏛️ **Multi-model "council"** — Claude, Gemini, and GPT review the same question
- 📝 **Simple submission** — paste a question or code snippet and submit
- ⚡ **Background orchestration** — analysis runs as durable Inngest jobs
- 📄 **Persistent result pages** — every analysis gets its own shareable URL
- 🎨 **Syntax-highlighted code viewer** — readable, language-aware output
- 💾 **Saved history** — questions and results are stored in PostgreSQL

## ⚙️ How It Works

1. You submit a coding question via the question form.
2. A record is created in **PostgreSQL** and an **Inngest** job is triggered.
3. The job fans out the prompt to **Claude**, **Gemini**, and **GPT** in parallel.
4. Each model's analysis is collected and saved.
5. You're taken to `/result/[id]`, which streams in the combined verdict.

## 🛠️ Tech Stack

| Layer | Technologies |
| --- | --- |
| Framework | Next.js (App Router), React, TypeScript |
| AI | Vercel AI SDK — Anthropic, Google, OpenAI |
| Jobs | Inngest |
| Database | PostgreSQL, Prisma ORM |
| UI | Tailwind CSS, Radix UI, shadcn/ui, Lucide |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- A PostgreSQL database
- API keys for: Anthropic, Google AI, OpenAI, Inngest

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Keshavkumar04/code_council.git
cd code_council

# 2. Install dependencies
npm install

# 3. Set up environment variables (see below)
cp .env.example .env

# 4. Apply the database schema
npx prisma migrate dev

# 5. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

Create a `.env` file in the project root *(confirm exact key names against the source)*:

```env
DATABASE_URL="postgresql://..."

# AI providers
ANTHROPIC_API_KEY=""
GOOGLE_GENERATIVE_AI_API_KEY=""
OPENAI_API_KEY=""

# Inngest
INNGEST_EVENT_KEY=""
INNGEST_SIGNING_KEY=""
```

## 📜 Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Run the production build |
| `npm run lint` | Lint the codebase |

## 📁 Project Structure

```
code_council/
├── app/
│   ├── result/[id]/   # Per-analysis result pages
│   └── api/inngest/   # Inngest endpoint
├── actions/           # Server actions (submit-question)
├── components/        # Question form, code viewer, UI
├── inngest/           # Inngest client & functions
├── lib/               # Prisma & utilities
└── prisma/            # Database schema & migrations
```

<div align="center">

---

Built with 💙 by [**Keshav Kumar**](https://github.com/Keshavkumar04)

</div>
