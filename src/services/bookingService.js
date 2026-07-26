import { apiClient } from "./api";

export const bookingService = {
  // Menambahkan booking baru
  createBooking: async (bookingData) => {
    const response = await apiClient.post("/bookings", bookingData);

    return {
      success: true,
      message: "Booking berhasil terdaftar.",
      data: response.data,
    };
  },

  // Mengambil semua booking
  getBookings: async () => {
    const response = await apiClient.get("/bookings");
    return response.data;
  },

  // Mengambil booking berdasarkan ID
  getBookingById: async (id) => {
    const response = await apiClient.get(`/bookings/${id}`);
    return response.data;
  },

  // Mengubah booking
  updateBooking: async (id, bookingData) => {
    const response = await apiClient.put(`/bookings/${id}`, bookingData);
    return response.data;
  },

  // Menghapus booking
  deleteBooking: async (id) => {
    const response = await apiClient.delete(`/bookings/${id}`);
    return response.data;
  },
};