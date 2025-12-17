import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()

# Test API Key
api_key = os.getenv('GEMINI_API_KEY')
print(f"API Key: {api_key[:20]}...")  # Show first 20 chars only

try:
    genai.configure(api_key=api_key)
    
    # UPDATE: Gunakan model terbaru
    model = genai.GenerativeModel('gemini-1.5-flash')
    
    print("Testing Gemini API...")
    response = model.generate_content("Say hello in 5 words!")
    
    print("\n✅ API Key VALID!")
    print(f"Model: gemini-1.5-flash")
    print(f"Response: {response.text}")
    
except Exception as e:
    print("\n❌ API Key INVALID or Error!")
    print(f"Error: {e}")