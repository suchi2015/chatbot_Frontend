# chatbot/groq_service.py
import requests
import os

# Set your Groq API key in environment variable or directly (not recommended)
GROQ_API_KEY = os.getenv("GROQ_API_KEY", "your_free_api_key_here")
GROQ_API_URL = "https://api.groq.ai/v1/generate"  # Example endpoint

def generate_answer_groq(question):
    headers = {
        "Authorization": f"Bearer {GROQ_API_KEY}",
        "Content-Type": "application/json"
    }

    payload = {
        "model": "gpt-neo-20b",  # Use model available in Groq free tier
        "prompt": question,
        "max_tokens": 150
    }

    response = requests.post(GROQ_API_URL, headers=headers, json=payload)
    
    if response.status_code == 200:
        data = response.json()
        # Adjust depending on Groq response format
        return data.get("text", "Sorry, no answer received.")
    else:
        return f"Error: {response.status_code} - {response.text}"