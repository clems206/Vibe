// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    ME: '/api/auth/me',
    LOGOUT: '/api/auth/logout',
  },
  USERS: {
    BASE: '/api/users',
    ME: '/api/users/me',
  },
  MODELS: {
    BASE: '/api/models',
    BY_ID: (id: string) => `/api/models/${id}`,
  },
  ORDERS: {
    BASE: '/api/orders',
    BY_ID: (id: string) => `/api/orders/${id}`,
  },
};

// App Routes
export const APP_ROUTES = {
  HOME: '/',
  SHOP: '/shop',
  ABOUT: '/about',
  AUTH: {
    LOGIN: '/auth',
    REGISTER: '/register',
  },
  DASHBOARD: '/dashboard',
  ADMIN: '/admin',
};

// Cart Constants
export const CART_STORAGE_KEY = 'cart';

// Pagination
export const PAGINATION = {
  LIMIT: 12,
  OFFSET: 0,
};

// Animation Durations
export const ANIMATION_DURATIONS = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
};
