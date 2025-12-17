const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const api = {
  // Analyze new review
  analyzeReview: async (reviewText) => {
    try {
      const response = await fetch(`${API_URL}/analyze-review`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ review: reviewText })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to analyze review');
      }

      return await response.json();
    } catch (error) {
      console.error('Error analyzing review:', error);
      throw error;
    }
  },

  // Get all reviews
  getReviews: async (limit = null) => {
    try {
      const url = limit ? `${API_URL}/reviews?limit=${limit}` : `${API_URL}/reviews`;
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error('Failed to fetch reviews');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching reviews:', error);
      throw error;
    }
  },

  // Get specific review
  getReview: async (id) => {
    try {
      const response = await fetch(`${API_URL}/reviews/${id}`);

      if (!response.ok) {
        throw new Error('Review not found');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching review:', error);
      throw error;
    }
  },

  // Get statistics
  getStats: async () => {
    try {
      const response = await fetch(`${API_URL}/stats`);

      if (!response.ok) {
        throw new Error('Failed to fetch stats');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching stats:', error);
      throw error;
    }
  },

  // Health check
  healthCheck: async () => {
    try {
      const response = await fetch(`${API_URL}/health`);
      return await response.json();
    } catch (error) {
      console.error('Error checking health:', error);
      throw error;
    }
  }
};