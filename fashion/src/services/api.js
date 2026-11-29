import axios from 'axios';

// Default Flask backend URL as specified
const BASE_URL = import.meta.env.VITE_BACKEND_URL || 'http://127.0.0.1:5000';

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000, // 15 seconds
});

// Response interceptor to standardize error handling
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    let errorMsg = 'An unexpected error occurred while communicating with backend.';
    if (error.response) {
      // Backend returned HTTP error status
      errorMsg = error.response.data?.message || error.response.data?.error || `Server error (${error.response.status})`;
    } else if (error.request) {
      // No response received (backend down or CORS issue)
      errorMsg = `Cannot connect to Flask backend at ${BASE_URL}. Ensure Flask server is running.`;
    } else {
      errorMsg = error.message;
    }
    return Promise.reject(new Error(errorMsg));
  }
);

export const apiService = {
  // 1. Backend status: "/"
  getStatus: () => apiClient.get('/'),

  // 2. Image tags: "/api/image-tags"
  getImageTags: () => apiClient.get('/api/image-tags'),
  addImageTag: (tagData) => apiClient.post('/api/image-tags', tagData),

  // 3. Fashionpedia dataset results: "/api/fashionpedia"
  getFashionpediaData: () => apiClient.get('/api/fashionpedia'),

  // 4. Fashion trend results: "/api/trends"
  getTrends: () => apiClient.get('/api/trends'),

  // 5. Combined image and sales trends: "/api/combined-trends"
  getCombinedTrends: () => apiClient.get('/api/combined-trends'),

  // 6. H&M sales data: "/api/hm-sales"
  getHmSales: () => apiClient.get('/api/hm-sales'),

  // 7. Monthly sales: "/api/hm-monthly-sales"
  getHmMonthlySales: () => apiClient.get('/api/hm-monthly-sales'),

  // 8. Monthly growth: "/api/hm-growth"
  getHmGrowth: () => apiClient.get('/api/hm-growth'),

  // 9. Image and sales comparisons: "/api/hm-comparisons"
  getHmComparisons: () => apiClient.get('/api/hm-comparisons'),

  // 10. H&M popularity scores: "/api/hm-popularity"
  getHmPopularity: () => apiClient.get('/api/hm-popularity'),

  // 11. Gemini AI trend analysis: "/api/ai-analysis"
  getAiAnalysis: () => apiClient.get('/api/ai-analysis'),
};

export { BASE_URL };
export default apiService;
