// User Types
export type User = {
  id: string;
  email: string;
  name?: string;
  role: 'USER' | 'ADMIN';
  createdAt: Date;
  updatedAt: Date;
};

// Auth Types
export type LoginCredentials = {
  email: string;
  password: string;
};

export type RegisterCredentials = LoginCredentials & {
  name?: string;
};

export type AuthResponse = {
  access_token: string;
  user: User;
};

// Model Types
export type Model = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  tags: string[];
  images: string[];
  fileUrl: string;
  creator: User;
  createdAt: Date;
  updatedAt: Date;
};

// Cart Types
export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

// Order Types
export type Order = {
  id: string;
  user: User;
  items: CartItem[];
  total: number;
  status: 'PENDING' | 'PAID' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  createdAt: Date;
  updatedAt: Date;
};

// API Response Types
export type ApiResponse<T> = {
  data: T;
  message?: string;
};

export type ApiError = {
  message: string;
  statusCode: number;
  errors?: Record<string, string[]>;
};
