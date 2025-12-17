import React from 'react';
import { Send, AlertCircle } from 'lucide-react';

const ReviewForm = ({ review, setReview, loading, error, onSubmit }) => {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      onSubmit();
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 mb-6 border border-pink-100">
      <div>
        <label className="block text-slate-700 font-semibold mb-3 text-lg">
          Enter Your Product Review
        </label>
        <textarea
          value={review}
          onChange={(e) => setReview(e.target.value)}
          onKeyPress={handleKeyPress}
          className="w-full p-5 border-2 border-pink-100 rounded-2xl focus:border-green-300 focus:outline-none transition-all resize-none text-slate-700 placeholder-slate-400"
          rows="6"
          placeholder="Share your product experience here... 

Example: 'This product exceeded my expectations! The quality is amazing, delivery was super fast, and customer service was very helpful.'"
          disabled={loading}
        />
        
        {error && (
          <div className="mt-4 p-4 bg-rose-50 border border-rose-200 rounded-xl flex items-center text-rose-600">
            <AlertCircle className="mr-3 flex-shrink-0" size={20} />
            <span className="font-medium">{error}</span>
          </div>
        )}

        <button
          onClick={onSubmit}
          disabled={loading}
          className="w-full mt-6 bg-gradient-to-r from-pink-400 to-green-400 text-white py-4 px-8 rounded-2xl font-semibold hover:from-pink-500 hover:to-green-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-lg hover:shadow-xl"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
              Analyzing Magic...
            </>
          ) : (
            <>
              <Send className="mr-3" size={20} />
              Analyze Review
            </>
          )}
        </button>
        
        <p className="text-slate-400 text-sm mt-3 text-center">
          💡 Tip: Press Ctrl + Enter to analyze quickly
        </p>
      </div>
    </div>
  );
};

export default ReviewForm;