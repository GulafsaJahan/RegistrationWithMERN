import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', 
});


export const fetchStates = () => api.get('/states')
  .then(res => {
    console.log('fetchStates response:', res);
    return res;
  });

export const fetchCities = (state) => api.get(`/cities?state=${encodeURIComponent(state)}`)
  .then(res => {
    console.log('fetchCities response:', res);
    return res;
  });

export const submitUser = (formData) => api.post('/users', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
export const fetchUsers = (filter = '', page = 1, perPage = 5) => 
  api.get(`/users?filter=${encodeURIComponent(filter)}&page=${page}&perPage=${perPage}`);
