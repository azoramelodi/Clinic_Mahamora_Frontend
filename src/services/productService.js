import { apiClient } from './api';

const dummyProducts = [
  { id: 'cleanser', name: 'Glow Gentle Cleanser', price: 'Rp 120.000', desc: 'Pembersih wajah lembut pH seimbang untuk kulit sensitif dan berjerawat.' },
  { id: 'serum', name: 'Brightening Vitamin C Serum', price: 'Rp 210.000', desc: 'Serum konsentrat Vitamin C untuk mencerahkan noda hitam dan antioksidan.' },
  { id: 'sunscreen', name: 'UV Shield Sunscreen SPF 50', price: 'Rp 150.000', desc: 'Tabir surya ringan tanpa whitecast untuk perlindungan UV maksimal.' },
];

export const productService = {
  getProducts: async () => {
    await apiClient.get('/products');
    return dummyProducts;
  },

  getProductById: async (id) => {
    await apiClient.get(`/products/${id}`);
    return dummyProducts.find(p => p.id === id) || null;
  }
};
