import axios from 'axios';

const API_URL = 'http://localhost:5001/api';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const register = (data) => axios.post(`${API_URL}/auth/register`, data);
export const login = (data) => axios.post(`${API_URL}/auth/login`, data);

export const getPets = (params) => axios.get(`${API_URL}/pets`, { params });
export const getPetById = (id) => axios.get(`${API_URL}/pets/${id}`);
export const createPet = (data) => axios.post(`${API_URL}/pets`, data, { headers: getAuthHeader() });
export const updatePet = (id, data) => axios.put(`${API_URL}/pets/${id}`, data, { headers: getAuthHeader() });
export const deletePet = (id) => axios.delete(`${API_URL}/pets/${id}`, { headers: getAuthHeader() });

export const createAdoptionRequest = (data) => axios.post(`${API_URL}/adoptions`, data, { headers: getAuthHeader() });
export const getAllAdoptionRequests = () => axios.get(`${API_URL}/adoptions`, { headers: getAuthHeader() });
export const getUserAdoptionRequests = () => axios.get(`${API_URL}/adoptions/my-requests`, { headers: getAuthHeader() });
export const updateAdoptionStatus = (id, status) => axios.put(`${API_URL}/adoptions/${id}`, { status }, { headers: getAuthHeader() });
