import axios from 'axios';

const API_BASE = 'http://localhost:5000/api/users';

const authHeaders = () => ({
  Authorization: `Bearer ${localStorage.getItem('token')}`,
});

export const getMe = () =>
  axios.get(`${API_BASE}/me`, { headers: authHeaders() });

export const updateProfile = (data) =>
  axios.put(`${API_BASE}/me`, data, { headers: authHeaders() });

export const uploadResume = (formData) =>
  axios.post(`${API_BASE}/resume`, formData, {
    headers: {
      ...authHeaders(),
      'Content-Type': 'multipart/form-data',
    },
  });

export const deleteResume = () =>
  axios.delete(`${API_BASE}/resume`, { headers: authHeaders() });

