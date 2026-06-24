# 🚀 AI Resume Intelligence System

> An AI-powered Resume Analyzer and Job Matching Platform built with the MERN Stack. It evaluates resumes, calculates ATS scores, identifies skill gaps, and recommends the most relevant job roles based on candidate skills and experience.

---

## ✨ Features

### 🧠 AI Resume Analysis

* Upload PDF resumes
* Extract skills, tools, experience, and seniority
* Generate structured candidate profiles
* OpenAI-powered analysis with fallback support

### 📊 ATS Scoring

* ATS compatibility score (0–100)
* Resume completeness evaluation
* Skill relevance assessment
* Keyword matching simulation

### 🎯 Intelligent Role Matching

* Match resumes against 100+ job roles
* Skill overlap calculation
* Missing skills analysis
* Ranked job recommendations

### 📌 Dashboard

* ATS score visualization
* Skill summary
* Resume insights
* Top role recommendations
* Match statistics

### 🔐 Authentication & Authorization

* JWT-based authentication
* Candidate and Admin roles
* Protected routes

### 🛠️ Admin Panel

* Manage job roles
* Configure required skills
* Update role requirements dynamically

### ⚡ Fallback Intelligence

* Works without OpenAI API
* Deterministic skill extraction
* Rule-based ATS scoring

---

## 🏗️ Workflow

```text
Resume Upload
      ↓
PDF Text Extraction
      ↓
AI/Fallback Parser
      ↓
Candidate Profile
      ↓
ATS Score Engine
      ↓
Role Matching Engine
      ↓
Recommendations Dashboard
```

---

## 🧰 Tech Stack

### Frontend

* React 19
* Vite 6
* React Router 7
* Axios
* Custom CSS

### Backend

* Node.js
* Express.js
* JWT Authentication
* Multer
* PDF Parse

### Database

* MongoDB
* Mongoose 8

### AI Layer

* OpenAI API (Optional)
* Custom ATS Engine
* Rule-Based Resume Parser

---

## 📁 Project Structure

```bash
client/
├── src/
│   ├── pages/
│   ├── components/
│   ├── api/
│   ├── hooks/
│   └── state/

server/
├── src/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── middleware/
│   └── lib/
```

---

## 🚀 Getting Started

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

#### server/.env

```env
PORT=4000
MONGODB_URI=mongodb://localhost:27017/resume-analyzer
JWT_SECRET=your-secret-key
OPENAI_API_KEY=sk-optional
```

#### client/.env

```env
VITE_API_URL=http://localhost:4000
```

### Run Application

```bash
npm run seed
npm run dev
```

Frontend → http://localhost:5173

Backend → http://localhost:4000

---

## 📊 Core Models

### User

* Email
* Password
* Role (Admin/Candidate)

### Resume

* PDF File
* Extracted Text
* Skills
* Experience
* ATS Score

### Role

* Job Title
* Required Skills
* Tools
* Seniority

### AnalysisResult

* Match Score
* Matched Skills
* Missing Skills
* Ranking

---

## 🔌 API Endpoints

| Method | Endpoint          | Description      |
| ------ | ----------------- | ---------------- |
| POST   | `/auth/register`  | Register User    |
| POST   | `/auth/login`     | Login User       |
| POST   | `/resume/upload`  | Upload Resume    |
| POST   | `/resume/analyze` | Analyze Resume   |
| POST   | `/analysis/run`   | Generate Matches |
| GET    | `/roles`          | Get Roles        |
| GET    | `/roles/:id`      | Role Details     |

---

## 👥 Demo Accounts

```text
Admin:
admin@example.com
AdminPass123!

Candidate:
candidate@example.com
CandidatePass123!
```

---

## 🌟 Highlights

* AI-Powered Resume Understanding
* ATS Score Simulation
* Intelligent Job Matching
* Skill Gap Detection
* OpenAI + Offline Support
* JWT Authentication
* Admin Role Management
* Production-Ready MERN Architecture

---

## 🔮 Future Improvements

* AI Career Advisor
* Resume Improvement Suggestions
* Cover Letter Generator
* Job Scraping Integration
* Skill Trend Analysis

---

⭐ If you found this project useful, consider giving it a star on GitHub!
