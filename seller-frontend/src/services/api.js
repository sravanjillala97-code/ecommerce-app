import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:9090';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Products
export const getProducts = async () => {
  const response = await api.get('/api/seller/products');
  return response.data;
};

export const getProductById = async (id) => {
  const response = await api.get(`/api/seller/products/${id}`);
  return response.data;
};

export const createProduct = async (productData) => {
  const response = await api.post('/api/seller/products', productData);
  return response.data;
};

export const updateProduct = async (id, productData) => {
  const response = await api.put(`/api/seller/products/${id}`, productData);
  return response.data;
};

export const deleteProduct = async (id) => {
  const response = await api.delete(`/api/seller/products/${id}`);
  return response.data;
};

// Orders
export const getOrders = async () => {
  const response = await api.get('/api/seller/orders');
  return response.data;
};

export const getOrderById = async (id) => {
  const response = await api.get(`/api/seller/orders/${id}`);
  return response.data;
};

export const updateOrderStatus = async (id, status) => {
  const response = await api.put(`/api/seller/orders/${id}/status`, { status });
  return response.data;
};

// Dashboard APIs
export const getDashboardStats = async () => {
  const response = await api.get('/api/seller/dashboard/stats');
  return response.data;
};

// Admin Authentication APIs
export const adminLogin = async (credentials) => {
  const response = await api.post('/api/seller/auth/login', credentials);
  return response.data;
};

export const verifyAdmin = async (email) => {
  const response = await api.get('/api/seller/auth/verify', {
    params: { email }
  });
  return response.data;
};

export default api;
