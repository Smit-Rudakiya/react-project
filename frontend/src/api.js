import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const createEvent = async (eventData) => {
  try {
    const response = await axios.post(`${API_URL}/events`, eventData);
    return response.data;
  } catch (error) {
    console.error('Error creating event:', error);
    throw error;
  }
};

export const getEvents = async () => {
  try {
    const res = await axios.get(`${API_URL}/events`);
    return res.data;
  } catch (err) {
    console.error('Error fetching events:', err);
    throw err;
  }
};

export const signupUser = async (userData) => {
  const res = await axios.post(`${API_URL}/signup`, userData);
  return res.data;
};
  
export const loginUser = async (userData) => {
  const res = await axios.post(`${API_URL}/login`, userData);
  return res.data;
};

//SMS sender
export const sendConfirmationSMS = async (phone, eventTitle, eventDate) => {
  try {
    const res = await axios.post(`${API_URL}/send-sms`, {
      phone,
      eventTitle,
      eventDate
    });
    return res.data;
  } catch (err) {
    console.error('Error sending SMS:', err);
    throw err;
  }
};


//dashboard
export const getDashboardData = async (username) => {
  try {
    const res = await axios.get(`${API_URL}/dashboard/${username}`);
    return res.data;
  } catch (err) {
    console.error('Error fetching dashboard data:', err);
    throw err;
  }
};

export const deleteEvent = (id) =>
  axios.delete(`${API_URL}/events/${id}`);

export const updateEvent = (id, data) =>
  axios.put(`${API_URL}/events/${id}`, data);

export const joinEvent = async (eventId, user) => {
  try {
    const response = await axios.post(
      `http://localhost:5000/api/events/${eventId}/join`,
      { user } // or any other data required
    );
    console.log(response.data);
    return response.data; // Optional: return the response data if you need to use it later
  } catch (error) {
    console.error('Error joining event:', error.response || error.message);
    throw error; // Re-throw the error to handle it in the component
  }
};