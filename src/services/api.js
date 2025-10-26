// const API_BASE_URL = "http://localhost:8000/api";
const API_BASE_URL = "http://192.168.0.4:8000/api";

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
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
    return this.request("/categories/main/");
  }

  async getAllCategories() {
    return this.request("/categories/");
  }

  // Продукты
  async getProducts(params = {}) {
    // Убираем undefined параметры
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(
        // eslint-disable-next-line no-unused-vars
        ([_, value]) => value !== undefined && value !== ""
      )
    );

    const queryString = new URLSearchParams(cleanParams).toString();
    return this.request(`/products/?${queryString}`);
  }
  async getProduct(slug) {
    return this.request(`/products/${slug}/`);
  }

  async createProduct(productData) {
    return this.request("/products/", {
      method: "POST",
      body: JSON.stringify(productData),
    });
  }

  async updateProduct(slug, productData) {
    return this.request(`/products/${slug}/`, {
      method: "PATCH",
      body: JSON.stringify(productData),
    });
  }

  async deleteProduct(slug) {
    return this.request(`/products/${slug}/`, {
      method: "DELETE",
    });
  }

  // Бренды
  async getBrands() {
    return this.request("/brands/");
  }

  // Поиск
  async searchProducts(query) {
    return this.request(`/products/search/?q=${encodeURIComponent(query)}`);
  }

  async getFeaturedProducts() {
    return this.request("/products/featured/");
  }
}

export const apiService = new ApiService();
