import React from 'react';
import { TrendingUp, Clock } from 'lucide-react';
import { getSentimentColor, getSentimentEmoji, formatDate } from '../utils/helpers';

const AnalysisResult = ({ result }) => {
  if (!result) return null;

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 mb-6 border border-green-100 animate-fadeIn">
      <div className="flex items-center mb-6">
        <TrendingUp className="text-green-500 mr-3" size={28} />
        <h2 className="text-3xl font-bold text-slate-800">Analysis Result</h2>
      </div>

      <div className="space-y-6">
        {/* Sentiment */}
        <div className="bg-gradient-to-r from-pink-50 to-green-50 rounded-2xl p-6">
          <label className="text-sm font-semibold text-slate-600 mb-3 block uppercase tracking-wide">
            Sentiment Analysis
          </label>
          <div className="flex items-center gap-4 flex-wrap">
            <span className={`px-6 py-3 rounded-full font-bold border-2 ${getSentimentColor(result.sentiment)} text-xl shadow-sm`}>
              {getSentimentEmoji(result.sentiment)} {result.sentiment?.toUpperCase() || 'NEUTRAL'}
            </span>
            <div className="flex items-center bg-white px-4 py-2 rounded-full shadow-sm">
              <span className="text-slate-600 text-sm mr-2">Confidence:</span>
              <span className="font-bold text-slate-800">
                {(result.confidence * 100).toFixed(1)}%
              </span>
            </div>
          </div>
        </div>

        {/* Key Points */}
        <div>
          <label className="text-sm font-semibold text-slate-600 mb-3 block uppercase tracking-wide">
            Key Points Extracted by AI
          </label>
          <div className="bg-gradient-to-br from-pink-50 via-white to-green-50 rounded-2xl p-6 border border-pink-100">
            <ul className="space-y-3">
              {result.keyPoints?.map((point, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="text-green-500 mr-3 font-bold text-lg flex-shrink-0">✓</span>
                  <span className="text-slate-700 leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Original Review */}
        <div>
          <label className="text-sm font-semibold text-slate-600 mb-3 block uppercase tracking-wide">
            Original Review
          </label>
          <div className="bg-slate-50 rounded-2xl p-6 text-slate-700 italic border border-slate-200">
            <span className="text-pink-400 text-2xl">"</span>
            {result.review}
            <span className="text-green-400 text-2xl">"</span>
          </div>
        </div>

        {/* Timestamp */}
        <div className="flex items-center text-slate-400 text-sm">
          <Clock size={16} className="mr-2" />
          <span>Analyzed on {formatDate(result.createdAt)}</span>
        </div>
      </div>
    </div>
  );
};

export default AnalysisResult;