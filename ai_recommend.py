import os
import json
from dotenv import load_dotenv
from groq import Groq

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


def get_trip_recommendation(destination, days, budget, interests):

    prompt = f"""
    Create a travel plan in JSON format only.

    Destination: {destination}
    Days: {days}
    Budget: {budget}
    Interests: {interests}

    Return ONLY valid JSON with this structure:

    {{
        "title": "",
        "destination": "",
        "days": "",
        "budget": "",
        "itinerary": [
            {{
                "day": "Day 1",
                "location": "",
                "activities": [
                    "",
                    ""
                ]
            }}
        ],
        "famous_places": [
            "",
            ""
        ],
        "food_recommendations": [
            "",
            ""
        ],
        "travel_tips": [
            "",
            ""
        ],
        "budget_breakdown": {{
            "transportation": "",
            "accommodation": "",
            "food": "",
            "activities": ""
        }}
    }}

    Do not add markdown.
    Do not add explanations.
    Only return JSON.
    """

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0.3,
        max_tokens=2000
    )


    result = response.choices[0].message.content

    return json.loads(result)