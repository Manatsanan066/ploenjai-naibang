import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const getPlaces = () => api.get('/api/places');
export const getPlace = (id) => api.get(`/api/places/${id}`);
export const createPlace = (data) => api.post('/api/places', data);
export const updatePlace = (id, data) => api.put(`/api/places/${id}`, data);
export const deletePlace = (id) => api.delete(`/api/places/${id}`);

export const getEvents = () => api.get('/api/events');
export const getEvent = (id) => api.get(`/api/events/${id}`);
export const createEvent = (data) => api.post('/api/events', data);
export const updateEvent = (id, data) => api.put(`/api/events/${id}`, data);
export const deleteEvent = (id) => api.delete(`/api/events/${id}`);

export const login = (credentials) => api.post('/api/auth/login', credentials);

export default api;
