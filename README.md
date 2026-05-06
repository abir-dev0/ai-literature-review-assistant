# ScholarMind AI 🎓🤖

ScholarMind AI is a premium, research-grade platform designed to accelerate literature reviews by synthesizing multiple academic papers into structured, actionable insights. Using a sophisticated two-step AI pipeline, it identifies key contributions, compares methodologies, and exposes hidden research gaps across your entire corpus.

![ScholarMind AI Preview](https://github.com/abir-dev0/ai-literature-review-assistant/raw/main/frontend/src/assets/hero.png) *Note: Add your own screenshot here*

## 🚀 Key Features

- **Parallel Ingestion**: Upload dozens of PDF papers simultaneously.
- **Two-Step Synthesis**: 
    - **Step 1**: High-fidelity extraction of contributions and limitations for each individual paper.
    - **Step 2**: Global synthesis to identify field-level knowledge landscapes and research gaps.
- **Premium Dashboard**: An organized, sidebar-driven interface for navigating complex scientific data.
- **Strict Data Schemas**: Powered by Pydantic and Gemini 2.5 Flash for consistently structured, UI-ready JSON insights.

## 🛠️ Technology Stack

- **Backend**: Python, FastAPI, LangChain, Gemini 2.5 Flash (Google Generative AI).
- **Frontend**: React.js, Custom Vanilla CSS (Glassmorphism & High-end animations).
- **Processing**: Asyncio for parallel paper analysis.

## ⚙️ Setup Instructions

### Backend (Python)
1. Navigate to the `backend` directory.
2. Create a virtual environment: `python -m venv venv`
3. Activate it: `venv\Scripts\activate` (Windows) or `source venv/bin/activate` (Mac/Linux)
4. Install dependencies: `pip install -r requirements.txt`
5. Create a `.env` file and add your Google API Key:
   ```
   GOOGLE_API_KEY=your_api_key_here
   ```
6. Start the server: `uvicorn main:app --reload`

### Frontend (React)
1. Navigate to the `frontend` directory.
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Open your browser at `http://localhost:5173`

## 🧩 How It Works

1. **Ingest**: Drag and drop your research papers.
2. **Analyze**: AI agents read and extract core data points in parallel.
3. **Synthesize**: The system cross-references all papers to find what the field is missing.
4. **Discover**: View global insights and individual breakdowns in a clean, organized dashboard.

## 📄 License
© 2026 @ ScholarMindAI. All Rights Reserved.
