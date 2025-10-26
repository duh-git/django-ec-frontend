const API_BASE_URL = 'http://localhost:8000/api';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return response.json();
  }

  // Категории
  async getMainCategories() {
    return this.request('/products/main_categories/');
  }

  async getAllCategories() {
    return this.request('/categories/');
  }

  // Продукты
  async getProducts(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/products/?${queryString}`);
  }

  async getProduct(slug) {
    return this.request(`/products/${slug}/`);
  }

  async createProduct(productData) {
    return this.request('/products/', {
      method: 'POST',
      body: JSON.stringify(productData),
    });
  }

  async updateProduct(slug, productData) {
    return this.request(`/products/${slug}/`, {
      method: 'PATCH',
      body: JSON.stringify(productData),
    });
  }

  async deleteProduct(slug) {
    return this.request(`/products/${slug}/`, {
      method: 'DELETE',
    });
  }

  // Бренды
  async getBrands() {
    return this.request('/brands/');
  }

  // Поиск
  async searchProducts(query) {
    return this.request(`/products/search/?q=${encodeURIComponent(query)}`);
  }

  async getFeaturedProducts() {
    return this.request('/products/featured/');
  }
}

export const apiService = new ApiService();