from fastapi import APIRouter
from pydantic import BaseModel
import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-2.5-flash")

router = APIRouter()


class Summary(BaseModel):
    total_electricity: int
    total_water: int
    total_waste: int
    buildings: int
    sustainability_score: int


class AIRequest(BaseModel):
    summary: Summary


@router.post("/ai-insights")
async def ai_insights(request: AIRequest):

    s = request.summary

    prompt = f"""
You are EcoPulse AI, an AI-powered sustainability decision intelligence assistant.

Analyze the uploaded community sustainability data.

Community Summary:
- Total Electricity Consumption: {s.total_electricity} kWh
- Total Water Consumption: {s.total_water} Litres
- Total Waste Generated: {s.total_waste} Kg
- Number of Buildings: {s.buildings}
- Sustainability Score: {s.sustainability_score}/100

Generate a professional sustainability report in the following format.

🌱 Overall Assessment
(2-3 concise sentences)

📊 Key Insights
- Bullet 1
- Bullet 2
- Bullet 3

💡 Recommended Actions
- Bullet 1
- Bullet 2
- Bullet 3

🚀 Expected Impact
(2 concise sentences explaining how these recommendations could improve sustainability.)

Rules:
- Keep the response below 170 words.
- Make the recommendations specific to the given data.
- Do not invent values that are not provided.
- Use clear, professional language suitable for city officials, community managers, and sustainability teams.
"""

    response = model.generate_content(prompt)

    return {
        "insights": response.text
    }