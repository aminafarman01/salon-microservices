import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api/auth';

export const api = axios.create({
    baseURL: BASE_URL
});
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

export const register = async (data) => {
    const response = await api.post('/register', data);
    return response.data;
}

export const login = async (credentials) => {
    try {
        const response = await api.post('/login', credentials);
        return response.data; 
    } catch (error) {
        throw error; 
    }
};


export const createBooking = async (bookingData) => {
    const response = await api.post('/create-booking', bookingData);
    return response.data;
};

export const getUserBooking = async (userId) => {
    const response = await api.get(`/bookings/${userId}`);
    return response.data;
};

export const cancelBooking = async (bookingId) => {
    const response = await api.put(`/cancel-booking/${bookingId}`);
    return response.data;
};

export const getAllBookings = async () => {
  try {
    const response = await api.get('/admin/all-bookings'); 
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const updateBookingStatus = async (id, status) => {
  try {
    const response = await api.put(`/admin/update-status/${id}`, { status });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export const checkAvailability = async (date) => {
    try {
        const response = await api.get(`/availability?date=${date}`);
        return response.data;
    } catch (error) {
        throw error.response?.data || error.message;
    }
};