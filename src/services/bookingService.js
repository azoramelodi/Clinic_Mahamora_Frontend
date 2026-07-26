import { apiClient } from './api';

export const bookingService = {
  createBooking: async (bookingData) => {
    // Simulating call to Laravel endpoint: POST /bookings
    console.log('[bookingService] Submitting new appointment booking:', bookingData);
    const response = await apiClient.post('/bookings', bookingData);
    return {
      success: true,
      message: 'Booking successfully registered.',
      data: response.data
    };
  },

  getBookings: async () => {
    // GET /bookings
    const response = await apiClient.get('/bookings');
    return response.data;
  }
};
