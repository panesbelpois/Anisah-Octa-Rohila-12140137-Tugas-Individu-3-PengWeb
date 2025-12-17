import React, { useState, useEffect } from 'react';
import { List, Sparkles } from 'lucide-react';
import ReviewForm from './components/ReviewForm';
import AnalysisResult from './components/AnalysisResult';
import ReviewHistory from './components/ReviewHistory';
import { api } from './services/api';
import './App.css';

function App() {
  const [review, setReview] = useState('');
  const [loading, setLoading] = useState(false);
  const [currentResult, setCurrentResult] = useState(null);
  const [allReviews, setAllReviews] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [error, setError] = useState('');
  const [loadingHistory, setLoadingHistory] = useState(false);

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    setLoadingHistory(true);
    try {
      const data = await api.getReviews();
      setAllReviews(data);
    } catch (err) {
      console.error('Error loading reviews:', err);
    } finally {
      setLoadingHistory(false);
    }
  };

  const handleSubmit = async () => {
    if (!review.trim()) {
      setError('Please enter a review');
      return;
    }

    setLoading(true);
    setError('');
    setCurrentResult(null);

    try {
      const result = await api.analyzeReview(review.trim());
      setCurrentResult(result);
      setReview('');
      
      // Reload history
      await loadReviews();
    } catch (err) {
      setError(err.message || 'Failed to analyze review. Please make sure the backend is running.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center mb-3">
            <Sparkles className="text-pink-400 mr-2" size={32} />
            <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-green-400">
              Product Review Analyzer
            </h1>
            <Sparkles className="text-green-400 ml-2" size={32} />
          </div>
          <p className="text-slate-600 text-lg">Powered by Hugging Face & Gemini AI</p>
        </div>

        {/* Review Form */}
        <ReviewForm
          review={review}
          setReview={setReview}
          loading={loading}
          error={error}
          onSubmit={handleSubmit}
        />

        {/* History Toggle Button */}
        <div className="flex justify-center mb-6">
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="bg-gradient-to-r from-green-400 to-pink-400 text-white py-3 px-8 rounded-2xl font-semibold hover:from-green-500 hover:to-pink-500 transition-all flex items-center shadow-lg hover:shadow-xl"
          >
            <List className="mr-3" size={20} />
            {showHistory ? 'Hide' : 'Show'} History ({allReviews.length})
          </button>
        </div>

        {/* Analysis Result */}
        <AnalysisResult result={currentResult} />

        {/* History */}
        {showHistory && (
          <div className="bg-white rounded-3xl shadow-xl p-8 border border-pink-100">
            <h2 className="text-3xl font-bold text-slate-800 mb-6">Review History</h2>
            <ReviewHistory reviews={allReviews} loading={loadingHistory} />
          </div>
        )}

        {/* Footer */}
        
      </div>
    </div>
  );
}

export default App;