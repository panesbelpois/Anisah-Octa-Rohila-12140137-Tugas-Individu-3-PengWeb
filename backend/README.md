# Product Review Analyzer - Backend API

Backend API untuk Product Review Analyzer menggunakan Flask, PostgreSQL, Hugging Face, dan Google Gemini.

## 🚀 Features

- **Sentiment Analysis** menggunakan Hugging Face Transformers (DistilBERT)
- **Key Points Extraction** menggunakan Google Gemini AI
- **RESTful API** dengan Flask
- **PostgreSQL Database** untuk persistent storage
- **CORS enabled** untuk frontend integration

## 📋 Prerequisites

- Python 3.8 atau lebih baru
- PostgreSQL 13+
- pip (Python package manager)
- Google Gemini API Key

## 🔧 Installation

### 1. Clone & Setup
```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# Mac/Linux
source venv/bin/activate
```

### 2. Install Dependencies
```bash
pip install -r requirements.txt
```

### 3. Setup PostgreSQL Database
```sql
-- Login ke PostgreSQL
psql -U postgres

-- Buat database
CREATE DATABASE reviews_db;

-- Buat user (optional)
CREATE USER review_user WITH PASSWORD 'yourpassword';
GRANT ALL PRIVILEGES ON DATABASE reviews_db TO review_user;
```

### 4. Configure Environment Variables

Buat file `.env` dan isi dengan:
```env
DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/reviews_db
GEMINI_API_KEY=your_api_key_here
```

**Dapatkan Gemini API Key:**
1. Kunjungi https://makersuite.google.com/app/apikey
2. Login dengan Google Account
3. Create API Key
4. Copy dan paste ke `.env`

### 5. Run Application
```bash
python app.py
```

Server akan berjalan di: `http://localhost:5000`

## 📡 API Endpoints

### 1. Health Check
```http
GET /api/health
```

Response:
```json
{
  "status": "healthy",
  "timestamp": "2024-12-14T10:00:00",
  "models": {
    "sentiment_analyzer": true,
    "gemini_model": true
  }
}
```

### 2. Analyze Review
```http
POST /api/analyze-review
Content-Type: application/json

{
  "review": "This product is amazing! Fast delivery and great quality."
}
```

Response:
```json
{
  "id": 1,
  "review": "This product is amazing!...",
  "sentiment": "positive",
  "confidence": 0.98,
  "keyPoints": [
    "Product quality is excellent",
    "Fast delivery service",
    "Overall positive experience"
  ],
  "createdAt": "2024-12-14T10:00:00"
}
```

### 3. Get All Reviews
```http
GET /api/reviews
GET /api/reviews?limit=10
```

### 4. Get Specific Review
```http
GET /api/reviews/{id}
```

### 5. Get Statistics
```http
GET /api/stats
```

Response:
```json
{
  "total": 100,
  "positive": 65,
  "negative": 20,
  "neutral": 15,
  "positive_percentage": 65.0,
  "negative_percentage": 20.0,
  "neutral_percentage": 15.0
}
```

## 🧪 Testing

### Test dengan cURL:
```bash
# Health check
curl http://localhost:5000/api/health

# Analyze review
curl -X POST http://localhost:5000/api/analyze-review \
  -H "Content-Type: application/json" \
  -d '{"review": "Great product! Highly recommended."}'

# Get reviews
curl http://localhost:5000/api/reviews
```

### Test dengan Python:
```python
import requests

# Analyze review
response = requests.post(
    'http://localhost:5000/api/analyze-review',
    json={'review': 'Amazing product! Love it!'}
)
print(response.json())
```

## 🔍 Troubleshooting

### Error: Module not found
```bash
pip install -r requirements.txt --upgrade
```

### Error: Database connection failed

1. Check PostgreSQL is running
2. Verify DATABASE_URL in `.env`
3. Test connection:
```bash
psql -U postgres -d reviews_db
```

### Error: Gemini API

1. Verify API key in `.env`
2. Check quota: https://makersuite.google.com/
3. Ensure API is enabled

### Model download slow

First run akan download model (~250MB). Tunggu hingga selesai.

## 📦 Database Schema
```sql
CREATE TABLE reviews (
    id SERIAL PRIMARY KEY,
    review_text TEXT NOT NULL,
    sentiment VARCHAR(20) NOT NULL,
    confidence FLOAT NOT NULL,
    key_points JSON NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🔒 Security Notes

- Jangan commit `.env` file
- Gunakan environment variables untuk production
- Enable rate limiting untuk production
- Add authentication jika diperlukan

## 📚 Tech Stack

- **Flask** - Web framework
- **SQLAlchemy** - ORM
- **PostgreSQL** - Database
- **Hugging Face Transformers** - Sentiment analysis
- **Google Gemini** - Key points extraction
- **CORS** - Cross-origin support

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

MIT License