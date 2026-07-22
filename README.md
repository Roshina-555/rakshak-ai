<h1 align="center">🛡 RAKSHAK AI</h1>
<h3 align="center">AI-Powered Digital Public Safety Intelligence Platform</h3>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" />
  <img src="https://img.shields.io/badge/FastAPI-Python-green?logo=fastapi" />
  <img src="https://img.shields.io/badge/Neo4j-Graph-blue?logo=neo4j" />
  <img src="https://img.shields.io/badge/TypeScript-5-blue?logo=typescript" />
  <img src="https://img.shields.io/badge/License-MIT-yellow" />
  <img src="https://img.shields.io/badge/SIH-2024-orange" />
</p>

<p align="center">
  <strong>Protecting 1.4 billion citizens from digital arrest scams, counterfeit currency, deepfake voice fraud, and organized crime networks using multi-agent AI, computer vision, and geospatial intelligence.</strong>
</p>

---

## 🎯 Project Overview

RAKSHAK AI is a government-scale, production-ready public safety intelligence platform built for the **Smart India Hackathon (SIH) 2024**. It combines Artificial Intelligence, Computer Vision, NLP, Speech Processing, Graph Intelligence, and Geospatial Analytics into one unified platform for citizens and law enforcement.

### 🏛 Authorized Organizations
`MHA` · `CERT-In` · `RBI` · `NCRP` · `CyberDost` · `Indian Law Enforcement`

---

## ✨ Features — 8 Integrated Modules

| # | Module | Technology | Route |
|---|--------|-----------|-------|
| 1 | **Scam Scanner** | NLP + LLM + OCR | `/citizen/scam-scanner` |
| 2 | **Voice Intelligence** | Whisper + Deepfake Detection | `/citizen/voice-scanner` |
| 3 | **Currency Scanner** | YOLOv11 + OpenCV + CNN | `/citizen/currency-scanner` |
| 4 | **Fraud Knowledge Graph** | Neo4j + D3 Force Graph | `/graph` |
| 5 | **Geo Intelligence Map** | Canvas + India GeoData | `/maps` |
| 6 | **AI Legal Chatbot** | RAG + LangChain | `/chatbot` |
| 7 | **Police Dashboard** | Recharts + Analytics | `/police` |
| 8 | **Multi-Agent AI Panel** | LangGraph Orchestration | `/dashboard` |

---

## 🛠 Tech Stack

### Frontend
- **Next.js 16** + TypeScript + React 19
- **Framer Motion** — animations
- **Recharts** — data visualization
- **Custom CSS Design System** — glassmorphism, dark mode

### Backend
- **FastAPI** + Python 3.11
- **PostgreSQL** — main database
- **Neo4j** — fraud knowledge graph
- **Redis** — caching & sessions
- **ChromaDB** — vector search for RAG

### AI/ML
- **Llama 3 / Mistral** via Groq API — LLM inference
- **Whisper** — speech-to-text
- **YOLOv11** — object detection (currency)
- **Sentence Transformers** — embeddings
- **LangGraph** — multi-agent orchestration
- **LangChain** — RAG pipeline

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Python 3.11+
- Git

### Frontend (Next.js)

```bash
git clone https://github.com/theaashishgautam/rakshak-ai.git
cd rakshak-ai/frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Backend (FastAPI)

```bash
cd rakshak-ai/backend
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your API keys
uvicorn main:app --reload --port 8000
```

API docs at [http://localhost:8000/docs](http://localhost:8000/docs)

### Full Stack (Docker)

```bash
cd rakshak-ai
docker-compose up -d
```

---

## 📁 Project Structure

```
rakshak-ai/
├── frontend/                    # Next.js 16 + TypeScript
│   ├── app/
│   │   ├── page.tsx             # Landing page
│   │   ├── layout.tsx           # Root layout + metadata
│   │   ├── globals.css          # Complete design system
│   │   ├── (dashboard)/         # Dashboard group layout
│   │   │   ├── dashboard/       # Intelligence overview
│   │   │   ├── citizen/
│   │   │   │   ├── scam-scanner/    # MODULE 1
│   │   │   │   ├── voice-scanner/   # MODULE 2
│   │   │   │   └── currency-scanner/ # MODULE 3
│   │   │   ├── graph/           # MODULE 4: Fraud Graph
│   │   │   ├── maps/            # MODULE 5: Geo Intel
│   │   │   ├── chatbot/         # MODULE 6: AI Chatbot
│   │   │   ├── police/          # MODULE 7: Police Dashboard
│   │   │   ├── reports/         # Reports module
│   │   │   └── settings/        # Settings
│   │   └── auth/
│   │       ├── login/           # JWT Login
│   │       └── signup/          # Multi-step registration
│   └── components/
│       └── Sidebar.tsx          # Collapsible nav
│
├── backend/                     # FastAPI + Python
│   ├── main.py                  # App + middleware
│   ├── requirements.txt         # Dependencies
│   ├── .env.example             # Environment template
│   └── app/
│       ├── core/                # Auth, config, database
│       ├── api/v1/routes/       # All API endpoints
│       ├── agents/              # AI agent implementations
│       ├── models/              # SQLAlchemy models
│       └── services/            # Business logic
│
├── ai/
│   └── agents/
│       └── coordinator.py       # LangGraph 10-agent pipeline
│
├── database/
│   └── schemas/
│       └── postgresql_schema.sql
│
├── docs/                        # Documentation
├── deployment/                  # Docker + CI/CD
├── docker-compose.yml
└── README.md
```

---

## 🔐 Environment Variables

Copy `.env.example` to `.env` and fill in:

```env
# LLM API
GROQ_API_KEY=gsk_your_key_here

# Database
DATABASE_URL=postgresql://user:pass@localhost:5432/rakshak
REDIS_URL=redis://localhost:6379

# Neo4j Graph
NEO4J_URI=neo4j+s://your-instance.databases.neo4j.io
NEO4J_USERNAME=neo4j
NEO4J_PASSWORD=your_password

# JWT
SECRET_KEY=your-256-bit-secret-key
ACCESS_TOKEN_EXPIRE_MINUTES=30

# ChromaDB
CHROMA_HOST=localhost
CHROMA_PORT=8001
```

---

## 🧪 Testing

```bash
# Frontend
cd frontend && npm run build   # TypeScript + build check
npm run lint                   # ESLint

# Backend
cd backend
pytest tests/ -v
```

---

## 🐳 Docker Deployment

```bash
# Build and start all services
docker-compose up -d --build

# Services started:
# - frontend:   http://localhost:3000
# - backend:    http://localhost:8000
# - postgresql: localhost:5432
# - neo4j:      http://localhost:7474
# - redis:      localhost:6379
# - chromadb:   localhost:8001
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/auth/register` | User registration |
| POST | `/api/v1/auth/login` | JWT authentication |
| POST | `/api/v1/scan/text` | Text scam analysis |
| POST | `/api/v1/scan/file` | File upload analysis |
| POST | `/api/v1/voice/analyze` | Voice deepfake detection |
| POST | `/api/v1/currency/verify` | Currency verification |
| GET | `/api/v1/graph/network` | Fraud graph data |
| GET | `/api/v1/geo/hotspots` | Geo fraud hotspots |
| POST | `/api/v1/chatbot/message` | RAG chatbot |
| GET | `/api/v1/reports` | Reports list |
| GET | `/api/v1/admin/dashboard` | Police dashboard stats |

Full API docs: `/docs` (Swagger UI)

---

## 🤖 AI Pipeline

```
User Input
    ↓
OCR Agent (PaddleOCR / EasyOCR)
    ↓
NLP Scam Detection Agent (LLM + Sentence Transformers)
    ↓
Speech Analysis Agent (Whisper + deepfake detection)
    ↓
Computer Vision Agent (YOLOv11 + OpenCV)
    ↓
Graph Intelligence Agent (Neo4j traversal)
    ↓
Geo Intelligence Agent (GeoPandas clustering)
    ↓
RAG Knowledge Agent (ChromaDB + LangChain)
    ↓
Risk Assessment Agent (Ensemble scoring)
    ↓
Report Generator Agent (PDF generation)
    ↓
Notification Agent (SMS/Email/WhatsApp)
    ↓
Coordinator Agent (LangGraph orchestration)
    ↓
Structured Response with Confidence Score
```

---

## 🔒 Security

- JWT authentication with RBAC (Citizen / Police / Admin)
- Rate limiting on all endpoints
- Input validation and sanitization
- AES-256 encryption at rest
- HTTPS enforcement
- SQL injection protection (parameterized queries)
- XSS protection headers
- Audit trail logging
- Secure file upload validation

---

## 🌐 Target Users

1. **Citizens** — Scam detection, AI legal guidance
2. **Police Officers** — Investigation dashboard, case management
3. **Cyber Crime Cell** — Full platform access, analytics
4. **RBI** — Currency intelligence, counterfeit reporting
5. **Banks** — Fraud pattern alerts, risk scores
6. **Telecom Providers** — Suspicious number reporting
7. **Government Agencies** — National intelligence dashboard

---

## 📊 Key Statistics (Platform Demo)

- 🔍 **2.4M+** Fraud cases analyzed
- 🕸 **18,600+** Scam networks detected  
- 🛡 **9.7M+** Citizens protected
- 🔔 **1.2M+** Real-time alerts sent

---

## 🤝 Contributing

See [CONTRIBUTING.md](docs/CONTRIBUTING.md) for guidelines.

1. Fork the repository
2. Create feature branch: `git checkout -b feat/your-feature`
3. Commit with Conventional Commits: `git commit -m "feat: add voice analysis module"`
4. Push and create Pull Request

---

## 📜 License

MIT License — see [LICENSE](LICENSE) for details.

---

## 📞 Contact

**Maintainer:** Aashish Gautam  
**Email:** Aashish1675kumar@gmail.com  
**GitHub:** [@theaashishgautam](https://github.com/theaashishgautam)

---

<p align="center">Built with ❤️ for <strong>Smart India Hackathon 2024</strong></p>
<p align="center">Protecting India's digital citizens with the power of AI</p>
