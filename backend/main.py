from fastapi import FastAPI, UploadFile, File, HTTPException
from typing import List
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os

from services.pdf_processor import extract_text_from_pdf
from services.agent_orchestrator import analyze_papers

# Load environment variables from .env file
load_dotenv()

app = FastAPI(title="Literature Review & Gap Detection API")

# Configure CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for dev; restrict in prod
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/analyze-paper")
async def analyze_paper_endpoint(files: List[UploadFile] = File(...)):
    if not files:
        raise HTTPException(status_code=400, detail="No files provided.")
    
    papers_data = []
    
    try:
        for file in files:
            if not file.filename.endswith('.pdf'):
                raise HTTPException(status_code=400, detail=f"Only PDF files are supported. Found: {file.filename}")
            
            # Read the file content
            content = await file.read()
            
            # 1. Extract text from PDF
            text = extract_text_from_pdf(content)
            
            if text.strip():
                papers_data.append({"filename": file.filename, "text": text})
                
        if not papers_data:
            raise HTTPException(status_code=400, detail="Could not extract text from the provided PDFs.")
            
        # 2. Run the LangChain Two-Step Pipeline
        analysis_result = await analyze_papers(papers_data)
        
        return analysis_result

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"An error occurred: {str(e)}")

@app.get("/")
def read_root():
    return {"message": "Welcome to the Literature Review AI API"}
