// Future Node.js + Express.js + MySQL API endpoint blueprint.
// Currently the frontend uses localStorage-backed mock contexts so every
// flow works cleanly without pretending a remote server is connected.

export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1',
  mode: 'demo-local', // Switch to 'live' when Express + MySQL backend is attached
  endpoints: {
    auth: {
      login: '/auth/login',
      register: '/auth/register',
      forgotPassword: '/auth/forgot-password',
      resetPassword: '/auth/reset-password',
      me: '/auth/me',
    },
    recipes: '/recipes',
    categories: '/categories',
    ingredients: '/ingredients',
    translations: '/translations',
    products: '/products',
    orders: '/orders',
    reviews: '/reviews',
    queries: '/contact-queries',
    users: '/users',
    aiSuggestions: '/ai/suggest-recipes',
    voiceAssistant: '/ai/cooking-assistant',
  },
};

export function isLiveBackendEnabled() {
  return API_CONFIG.mode === 'live';
}
