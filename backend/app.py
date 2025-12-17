from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from transformers import pipeline
import google.generativeai as genai
from datetime import datetime
import os
from dotenv import load_dotenv
import logging

# Load environment variables
load_dotenv()

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize Flask app
app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Database Configuration
DATABASE_URL = os.getenv('DATABASE_URL', 'postgresql://postgres:postgres@localhost:5432/reviews_db')
app.config['SQLALCHEMY_DATABASE_URI'] = DATABASE_URL
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SQLALCHEMY_ECHO'] = True

# Initialize database
db = SQLAlchemy(app)

# Initialize AI Models
logger.info("Loading AI models...")
try:
    sentiment_analyzer = pipeline(
        "sentiment-analysis",
        model="distilbert-base-uncased-finetuned-sst-2-english",
        device=-1  # Use CPU
    )
    logger.info("✓ Sentiment analyzer loaded successfully")
except Exception as e:
    logger.error(f"✗ Failed to load sentiment analyzer: {e}")
    sentiment_analyzer = None

try:
    GEMINI_API_KEY = os.getenv('GEMINI_API_KEY')
    if GEMINI_API_KEY:
        genai.configure(api_key=GEMINI_API_KEY)
        # UPDATE: Gunakan model terbaru
        gemini_model = genai.GenerativeModel('gemini-1.5-flash')
        logger.info("✓ Gemini API configured successfully with gemini-1.5-flash")
    else:
        logger.warning("⚠ GEMINI_API_KEY not found in environment")
        gemini_model = None
except Exception as e:
    logger.error(f"✗ Failed to configure Gemini: {e}")
    gemini_model = None

# Database Models
class Review(db.Model):
    __tablename__ = 'reviews'
    
    id = db.Column(db.Integer, primary_key=True)
    review_text = db.Column(db.Text, nullable=False)
    sentiment = db.Column(db.String(20), nullable=False)
    confidence = db.Column(db.Float, nullable=False)
    key_points = db.Column(db.JSON, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'review': self.review_text,
            'sentiment': self.sentiment,
            'confidence': self.confidence,
            'keyPoints': self.key_points,
            'createdAt': self.created_at.isoformat()
        }
    
    def __repr__(self):
        return f'<Review {self.id}: {self.sentiment}>'

# Create database tables
with app.app_context():
    try:
        db.create_all()
        logger.info("✓ Database tables created successfully")
    except Exception as e:
        logger.error(f"✗ Failed to create database tables: {e}")

# AI Functions
def analyze_sentiment(text):
    """Analyze sentiment using Hugging Face Transformers"""
    try:
        if not sentiment_analyzer:
            logger.warning("Sentiment analyzer not available, using fallback")
            return 'neutral', 0.5
        
        # Truncate text to 512 tokens for the model
        result = sentiment_analyzer(text[:512])[0]
        
        # Map labels
        sentiment = 'positive' if result['label'] == 'POSITIVE' else 'negative'
        confidence = result['score']
        
        logger.info(f"Sentiment: {sentiment} (confidence: {confidence:.2f})")
        return sentiment, confidence
        
    except Exception as e:
        logger.error(f"Error in sentiment analysis: {e}")
        return 'neutral', 0.5

def extract_key_points(text):
    """Extract key points using Google Gemini"""
    try:
        if not gemini_model:
            logger.warning("Gemini model not available, using fallback")
            return [
                "Product quality mentioned in review",
                "Customer experience noted",
                "Overall satisfaction expressed"
            ]
        
        prompt = f"""Analyze this product review and extract 3-5 key points.
Focus on: product quality, delivery, customer service, pricing, and overall experience.

Review: {text}

Return ONLY a numbered list of key points, nothing else.
Format:
1. [key point]
2. [key point]
etc.

Do not add any explanation or additional text."""
        
        response = gemini_model.generate_content(prompt)
        
        # Parse response
        lines = response.text.strip().split('\n')
        points = []
        
        for line in lines:
            line = line.strip()
            # Remove numbering (1., 2., -, *, etc.)
            if line:
                # Remove common list markers
                cleaned = line.lstrip('0123456789.-*• ').strip()
                if cleaned:
                    points.append(cleaned)
        
        # Limit to 5 points
        key_points = points[:5] if points else ["Review analyzed successfully"]
        
        logger.info(f"Extracted {len(key_points)} key points")
        return key_points
        
    except Exception as e:
        logger.error(f"Error in key points extraction: {e}")
        return [
            "Unable to extract detailed key points",
            "Review has been saved for analysis",
            "Try again or check API configuration"
        ]

# API Routes
@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.utcnow().isoformat(),
        'models': {
            'sentiment_analyzer': sentiment_analyzer is not None,
            'gemini_model': gemini_model is not None,
            'gemini_model_name': 'gemini-1.5-flash' if gemini_model else None
        }
    }), 200

@app.route('/api/analyze-review', methods=['POST'])
def analyze_review():
    """Endpoint to analyze a new product review"""
    try:
        # Get request data
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        review_text = data.get('review', '').strip()
        
        if not review_text:
            return jsonify({'error': 'Review text is required'}), 400
        
        if len(review_text) < 10:
            return jsonify({'error': 'Review text is too short (minimum 10 characters)'}), 400
        
        logger.info(f"Analyzing review: {review_text[:50]}...")
        
        # Step 1: Analyze sentiment with Hugging Face
        sentiment, confidence = analyze_sentiment(review_text)
        
        # Step 2: Extract key points with Gemini
        key_points = extract_key_points(review_text)
        
        # Step 3: Save to database
        new_review = Review(
            review_text=review_text,
            sentiment=sentiment,
            confidence=confidence,
            key_points=key_points
        )
        
        db.session.add(new_review)
        db.session.commit()
        
        logger.info(f"✓ Review saved with ID: {new_review.id}")
        
        return jsonify(new_review.to_dict()), 201
        
    except Exception as e:
        db.session.rollback()
        logger.error(f"Error analyzing review: {e}")
        return jsonify({'error': f'Internal server error: {str(e)}'}), 500

@app.route('/api/reviews', methods=['GET'])
def get_reviews():
    """Endpoint to get all reviews"""
    try:
        # Get query parameters
        limit = request.args.get('limit', type=int)
        
        # Query database
        query = Review.query.order_by(Review.created_at.desc())
        
        if limit:
            query = query.limit(limit)
        
        reviews = query.all()
        
        logger.info(f"Retrieved {len(reviews)} reviews")
        
        return jsonify([review.to_dict() for review in reviews]), 200
        
    except Exception as e:
        logger.error(f"Error retrieving reviews: {e}")
        return jsonify({'error': f'Internal server error: {str(e)}'}), 500

@app.route('/api/reviews/<int:review_id>', methods=['GET'])
def get_review(review_id):
    """Get a specific review by ID"""
    try:
        review = Review.query.get(review_id)
        
        if not review:
            return jsonify({'error': 'Review not found'}), 404
        
        return jsonify(review.to_dict()), 200
        
    except Exception as e:
        logger.error(f"Error retrieving review: {e}")
        return jsonify({'error': f'Internal server error: {str(e)}'}), 500

@app.route('/api/stats', methods=['GET'])
def get_stats():
    """Get statistics about reviews"""
    try:
        total = Review.query.count()
        positive = Review.query.filter_by(sentiment='positive').count()
        negative = Review.query.filter_by(sentiment='negative').count()
        neutral = Review.query.filter_by(sentiment='neutral').count()
        
        return jsonify({
            'total': total,
            'positive': positive,
            'negative': negative,
            'neutral': neutral,
            'positive_percentage': (positive / total * 100) if total > 0 else 0,
            'negative_percentage': (negative / total * 100) if total > 0 else 0,
            'neutral_percentage': (neutral / total * 100) if total > 0 else 0
        }), 200
        
    except Exception as e:
        logger.error(f"Error getting stats: {e}")
        return jsonify({'error': f'Internal server error: {str(e)}'}), 500

# Error handlers
@app.errorhandler(404)
def not_found(e):
    return jsonify({'error': 'Endpoint not found'}), 404

@app.errorhandler(500)
def internal_error(e):
    return jsonify({'error': 'Internal server error'}), 500

if __name__ == '__main__':
    logger.info("Starting Flask application...")
    app.run(debug=True, host='0.0.0.0', port=5000)