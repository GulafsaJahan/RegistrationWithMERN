
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

export const fetchStates = () => api.get('/locations/states');

export const fetchCities = (state) => api.get(`/locations/cities/${encodeURIComponent(state)}`);

export const submitUser = (formData) =>
  api.post('http://localhost:5000/users', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });

export const fetchUsers = (filter = '', page = 1, perPage = 5) =>
  api.get(`/users?name=${encodeURIComponent(filter)}&page=${page}&perPage=${perPage}`);
