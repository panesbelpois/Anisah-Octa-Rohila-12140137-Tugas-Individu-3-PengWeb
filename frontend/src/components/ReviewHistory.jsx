import React from 'react';
import { Clock } from 'lucide-react';
import { getSentimentColor, getSentimentEmoji, truncateText } from '../utils/helpers';

const ReviewHistory = ({ reviews, loading }) => {
  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-400 mx-auto"></div>
        <p className="text-slate-500 mt-4">Loading history...</p>
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">📝</div>
        <p className="text-slate-500 text-lg">No reviews analyzed yet.</p>
        <p className="text-slate-400">Start by analyzing your first review above!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
      {reviews.map((item) => (
        <div 
          key={item.id} 
          className="border-2 border-slate-100 rounded-2xl p-5 hover:border-pink-200 hover:shadow-md transition-all bg-gradient-to-r from-white to-slate-50"
        >
          <div className="flex items-center justify-between mb-3">
            <span className={`px-4 py-2 rounded-full text-sm font-bold border-2 ${getSentimentColor(item.sentiment)}`}>
              {getSentimentEmoji(item.sentiment)} {item.sentiment?.toUpperCase() || 'NEUTRAL'}
            </span>
            <div className="flex items-center text-slate-400 text-sm">
              <Clock size={14} className="mr-1" />
              {new Date(item.createdAt).toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric',
                year: 'numeric'
              })}
            </div>
          </div>
          <p className="text-slate-700 line-clamp-2 leading-relaxed">
            <span className="text-pink-300">"</span>
            {item.review}
            <span className="text-green-300">"</span>
          </p>
          {item.keyPoints && item.keyPoints.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {item.keyPoints.slice(0, 2).map((point, idx) => (
                <span 
                  key={idx} 
                  className="text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full border border-green-200"
                >
                  {truncateText(point, 40)}
                </span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ReviewHistory;