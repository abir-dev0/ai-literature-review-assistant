from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from pydantic import BaseModel, Field
from typing import List, Literal
import os
import asyncio
import json

# --- INDIVIDUAL PAPER SCHEMAS ---
class Contribution(BaseModel):
    title: str = Field(description="Short, punchy title of the contribution (max 5 words).")
    description: str = Field(description="1-2 sentences explaining the contribution.")

class Limitation(BaseModel):
    title: str = Field(description="Short title of the limitation (max 5 words).")
    severity: Literal["High", "Medium", "Low"] = Field(description="Severity of the limitation.")
    description: str = Field(description="1-2 sentences explaining why this is a limitation.")

class SinglePaperAnalysis(BaseModel):
    summary: str = Field(description="A concise summary of the research paper.")
    contributions: List[Contribution]
    limitations: List[Limitation]

# --- GLOBAL INSIGHTS SCHEMAS ---
class KnowledgeItem(BaseModel):
    concept: str = Field(description="Short title of the established concept (max 5 words).")
    consensus_level: Literal["Strong", "Mixed", "Weak"] = Field(description="Level of consensus among papers.")
    description: str = Field(description="1-2 sentences summarizing what the field knows about this concept.")

class ResearchGap(BaseModel):
    gap_title: str = Field(description="Short, punchy title of the gap (max 5 words).")
    why_it_matters: str = Field(description="1-2 sentences explaining why this gap exists and its impact.")

class FutureDirection(BaseModel):
    direction: str = Field(description="Short title of the future direction (max 5 words).")
    expected_impact: Literal["High", "Medium", "Low"] = Field(description="Expected impact if this research is conducted.")
    description: str = Field(description="1-2 sentences describing the specific future research needed.")

class GlobalInsights(BaseModel):
    what_the_field_knows: List[KnowledgeItem]
    what_is_missing: List[ResearchGap]
    future_research_focus: List[FutureDirection]

async def extract_single_paper(llm, text: str, filename: str) -> dict:
    parser = JsonOutputParser(pydantic_object=SinglePaperAnalysis)
    prompt = ChatPromptTemplate.from_messages([
        ("system", "You are an expert academic research assistant. Extract the requested structured insights from the provided scientific paper. Answer entirely in JSON matching the schema."),
        ("user", "Extract the summary, contributions, and limitations from the following paper.\n\n{format_instructions}\n\nPaper Text:\n{text}")
    ])
    max_chars = 400000 
    truncated_text = text[:max_chars]
    chain = prompt | llm | parser
    result = await chain.ainvoke({
        "text": truncated_text,
        "format_instructions": parser.get_format_instructions()
    })
    return {"filename": filename, "analysis": result}

async def analyze_papers(papers_data: list) -> dict:
    """
    Orchestrates the analysis of multiple papers using a two-step pipeline:
    1. Extract individual paper insights.
    2. Generate global cross-paper insights.
    """
    if not os.getenv("GOOGLE_API_KEY"):
        # For demonstration purposes, if no API key is provided, return dummy data.
        return {
            "individual_papers": [
                {
                    "filename": "dummy_paper_1.pdf",
                    "analysis": {
                        "summary": "This is a placeholder summary. Please provide a GOOGLE_API_KEY to see real results.",
                        "contributions": [{"title": "Dummy Contrib", "description": "This is a placeholder."}],
                        "limitations": [{"title": "Dummy Limit", "severity": "Medium", "description": "This is a placeholder."}]
                    }
                }
            ],
            "global_insights": {
                "what_the_field_knows": [{"concept": "Dummy Concept", "consensus_level": "Strong", "description": "Placeholder."}],
                "what_is_missing": [{"gap_title": "Dummy Gap", "why_it_matters": "Placeholder."}],
                "future_research_focus": [{"direction": "Dummy Future", "expected_impact": "High", "description": "Placeholder."}]
            }
        }

    # Initialize the LLM
    llm = ChatGoogleGenerativeAI(model="gemini-2.5-flash", temperature=0.2)
    
    # Step 1: Run individual extraction in parallel
    tasks = [extract_single_paper(llm, p["text"], p["filename"]) for p in papers_data]
    individual_results = await asyncio.gather(*tasks)

    # Step 2: Generate Global Insights
    global_parser = JsonOutputParser(pydantic_object=GlobalInsights)
    global_prompt = ChatPromptTemplate.from_messages([
        ("system", "You are an expert academic research assistant. You are given structured summaries of multiple scientific papers. Your task is to merge knowledge across these papers and generate GLOBAL insights about the field. Answer entirely in JSON matching the schema."),
        ("user", "Generate global insights based on the following individual paper analyses:\n\n{format_instructions}\n\nAnalyses:\n{analyses}")
    ])
    
    analyses_str = json.dumps(individual_results, indent=2)
    
    global_chain = global_prompt | llm | global_parser
    global_insights_result = await global_chain.ainvoke({
        "analyses": analyses_str,
        "format_instructions": global_parser.get_format_instructions()
    })

    return {
        "individual_papers": individual_results,
        "global_insights": global_insights_result
    }
