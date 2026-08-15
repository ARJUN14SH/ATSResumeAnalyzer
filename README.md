# ResumeAI — ATS Resume Analyzer

A MERN application that extracts resume text, builds a structured candidate profile with OpenAI or a deterministic fallback, calculates an explainable ATS score against a selected target role, and ranks other roles by normalized skill and experience alignment.

## Current End-to-End Flow

```text
Select target role
  → Upload PDF or TXT resume
  → Multer validates and stores the file
  → pdf-parse or UTF-8 extraction
  → Text normalization and readability validation
  → OpenAI profile extraction or local fallback
  → Deterministic target-role ATS scoring
  → Resume profile saved in MongoDB
  → All configured roles matched and saved per resume
  → Resume report, Matches page, and Dashboard render the results
```

## ATS Score v2.0

The AI never calculates the numeric score. The backend calculates six deterministic components:

| Component | Maximum |
| --- | ---: |
| Required skill coverage | 40 |
| Tool coverage | 15 |
| Experience alignment | 15 |
| Section completeness | 15 |
| Quantified achievements | 10 |
| Formatting/text quality | 5 |
| **Total** | **100** |

The score is calculated against the role selected during upload. Every component is stored in `resume.profile.atsComponents` and displayed in the report.

## AI and Fallback Processing

- The OpenAI path uses `OPENAI_MODEL`, defaulting to `gpt-4.1-mini`.
- OpenAI extracts structured profile fields; the response is normalized and validated before scoring.
- If no API key exists or the request fails, the local extractor identifies canonical skills, tools, soft skills, experience, seniority, and suitable career paths.
- `processingMode` records whether `ai` or `fallback` generated the profile.
- `scoreVersion` records the scoring algorithm version.

## Technology

### Frontend

- React 19
- React Router 7
- Vite 6
- Fetch and Axios API clients
- Lucide icons
- Custom responsive CSS

### Backend

- Node.js and Express 4
- MongoDB and Mongoose 8
- Multer disk uploads
- `pdf-parse`
- JWT authentication
- bcrypt password hashing
- Optional OpenAI integration

## Structure

```text
client/src/
├── api/                 Authentication and role administration clients
├── components/          Shared layout and SEO behavior
├── hooks/               Reusable request state
├── pages/               Auth, Dashboard, Resume, Matches, Roles, Admin
└── state/               Authentication context

server/src/
├── lib/                 MongoDB connection
├── middleware/          Authentication, authorization, upload, async errors
├── models/              User, Resume, Role, AnalysisResult
├── routes/              HTTP endpoints
└── services/            Parsing, extraction, ATS scoring, role matching
```

## Important Services

- `resume.service.js`: PDF/TXT extraction and text cleaning.
- `skillExtractor.service.js`: canonical skill aliases and boundary-aware detection.
- `atsFallback.service.js`: deterministic profile extraction when AI is unavailable.
- `ai.resume.service.js`: AI extraction, validation, fallback selection, and scoring orchestration.
- `atsScore.service.js`: ATS v2.0 components and recommendations.
- `roleMatch.service.js`: normalized role ranking.

## API

All endpoints use the `/api` prefix.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/auth/register` | Create candidate account |
| POST | `/auth/login` | Authenticate and issue JWT |
| GET | `/auth/me` | Restore authenticated user |
| PATCH | `/users/me` | Update profile fields |
| GET | `/resumes/me` | Resume history |
| POST | `/resumes/upload` | Validate, extract, and store resume |
| POST | `/resumes/:id/analyze` | Analyze for `{ roleId }` |
| DELETE | `/resumes/:id` | Delete an owned resume, file, and match results |
| GET | `/roles` | Search configured roles |
| GET | `/roles/:id` | Role details |
| POST | `/roles` | Admin-only role creation |
| DELETE | `/roles/:id` | Admin-only role deletion |
| POST | `/analysis/run` | Generate matches for a resume |
| GET | `/analysis` | Matches for latest or selected resume |

## Local Setup

```bash
npm install
npm run seed
npm run dev
```

Server configuration in `server/.env`:

```env
PORT=4000
MONGODB_URI=mongodb://127.0.0.1:27017/rocketmatch_ai
JWT_SECRET=replace-this-secret
CLIENT_URL=http://localhost:5173
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4.1-mini
UPLOAD_DIR=uploads
```

Client configuration in `client/.env`:

```env
VITE_API_URL=http://localhost:4000/api
```

Seeded accounts:

```text
Admin: admin@rocketmatch.ai / AdminPass123!
Candidate: maya@example.com / Candidate123!
```

## Verification

```bash
npm test
npm run build
```

Tests cover ATS component calculation, skill aliases, duplicate-free matching, experience alignment, and text normalization.

## Deliberately Deferred

The current project remains a modular monolith for learning and interview discussion. OCR, background queues, vector similarity, private object storage, and advanced PDF layout analysis are sensible future improvements but are not required to understand the core pipeline.
