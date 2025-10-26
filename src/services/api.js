import axios from "axios";

// Базовый URL API
const API_BASE_URL = "http://localhost:8000/api";

// Создаем экземпляр axios с базовой конфигурацией
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Интерцептор для добавления токена аутентификации
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Интерцептор для обработки ошибок
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Перенаправление на страницу входа при истечении аутентификации
      localStorage.removeItem("authToken");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

class ApiService {
  // ===== АУТЕНТИФИКАЦИЯ =====
  async login(credentials) {
    const response = await apiClient.post("/auth/token/", credentials);
    if (response.data.access) {
      localStorage.setItem("authToken", response.data.access);
      if (response.data.refresh) {
        localStorage.setItem("refreshToken", response.data.refresh);
      }
    }
    return response.data;
  }
  async logout() {
    localStorage.removeItem("authToken");
    await apiClient.post("/auth/logout/");
  }

  async register(userData) {
    const response = await apiClient.post("/auth/register/", userData);
    return response.data;
  }

  // ===== ПОЛЬЗОВАТЕЛИ =====
  async getCurrentUser() {
    const response = await apiClient.get("/users/me/");
    return response.data;
  }

  async updateUser(userId, userData) {
    const response = await apiClient.patch(`/users/${userId}/`, userData);
    return response.data;
  }

  // ===== КАТЕГОРИИ =====
  async getCategories(params = {}) {
    const response = await apiClient.get("/categories/", { params });
    return response.data;
  }

  async getCategory(slug) {
    const response = await apiClient.get(`/categories/${slug}/`);
    return response.data;
  }

  async getCategoryProducts(slug, params = {}) {
    const response = await apiClient.get(`/categories/${slug}/products/`, {
      params,
    });
    return response.data;
  }

  async createCategory(categoryData) {
    const response = await apiClient.post("/categories/", categoryData);
    return response.data;
  }

  async updateCategory(slug, categoryData) {
    const response = await apiClient.patch(
      `/categories/${slug}/`,
      categoryData
    );
    return response.data;
  }

  async deleteCategory(slug) {
    const response = await apiClient.delete(`/categories/${slug}/`);
    return response.data;
  }

  // ===== БРЕНДЫ =====
  async getBrands(params = {}) {
    const response = await apiClient.get("/brands/", { params });
    return response.data;
  }

  async getBrand(slug) {
    const response = await apiClient.get(`/brands/${slug}/`);
    return response.data;
  }

  async getBrandProducts(slug, params = {}) {
    const response = await apiClient.get(`/brands/${slug}/products/`, {
      params,
    });
    return response.data;
  }

  async createBrand(brandData) {
    const response = await apiClient.post("/brands/", brandData);
    return response.data;
  }

  async updateBrand(slug, brandData) {
    const response = await apiClient.patch(`/brands/${slug}/`, brandData);
    return response.data;
  }

  async deleteBrand(slug) {
    const response = await apiClient.delete(`/brands/${slug}/`);
    return response.data;
  }

  // ===== ТЕГИ =====
  async getTags(params = {}) {
    const response = await apiClient.get("/tags/", { params });
    return response.data;
  }

  async getTag(tagId) {
    const response = await apiClient.get(`/tags/${tagId}/`);
    return response.data;
  }

  async createTag(tagData) {
    const response = await apiClient.post("/tags/", tagData);
    return response.data;
  }

  async updateTag(tagId, tagData) {
    const response = await apiClient.patch(`/tags/${tagId}/`, tagData);
    return response.data;
  }

  async deleteTag(tagId) {
    const response = await apiClient.delete(`/tags/${tagId}/`);
    return response.data;
  }

  // ===== ПРОДУКТЫ =====
  async getProducts(params = {}) {
    const response = await apiClient.get("/products/", { params });
    return response.data;
  }

  async getProduct(slug) {
    const response = await apiClient.get(`/products/${slug}/`);
    return response.data;
  }

  async getFeaturedProducts() {
    const response = await apiClient.get("/products/featured/");
    return response.data;
  }

  async searchProducts(query, params = {}) {
    const response = await apiClient.get("/products/search/", {
      params: { q: query, ...params },
    });
    return response.data;
  }

  async getProductReviews(slug, params = {}) {
    const response = await apiClient.get(`/products/${slug}/reviews/`, {
      params,
    });
    return response.data;
  }

  async createProduct(productData) {
    const response = await apiClient.post("/products/", productData);
    return response.data;
  }

  async updateProduct(slug, productData) {
    const response = await apiClient.patch(`/products/${slug}/`, productData);
    return response.data;
  }

  async deleteProduct(slug) {
    const response = await apiClient.delete(`/products/${slug}/`);
    return response.data;
  }

  // ===== ИЗОБРАЖЕНИЯ ПРОДУКТОВ =====
  async getProductImages(params = {}) {
    const response = await apiClient.get("/product-images/", { params });
    return response.data;
  }

  async getProductImage(imageId) {
    const response = await apiClient.get(`/product-images/${imageId}/`);
    return response.data;
  }

  async createProductImage(imageData) {
    const response = await apiClient.post("/product-images/", imageData);
    return response.data;
  }

  async updateProductImage(imageId, imageData) {
    const response = await apiClient.patch(
      `/product-images/${imageId}/`,
      imageData
    );
    return response.data;
  }

  async deleteProductImage(imageId) {
    const response = await apiClient.delete(`/product-images/${imageId}/`);
    return response.data;
  }

  // ===== ФАЙЛЫ ПРОДУКТОВ =====
  async getProductFiles(params = {}) {
    const response = await apiClient.get("/product-files/", { params });
    return response.data;
  }

  async getProductFile(fileId) {
    const response = await apiClient.get(`/product-files/${fileId}/`);
    return response.data;
  }

  async downloadProductFile(fileId) {
    const response = await apiClient.post(`/product-files/${fileId}/download/`);
    return response.data;
  }

  async createProductFile(fileData) {
    const response = await apiClient.post("/product-files/", fileData);
    return response.data;
  }

  async updateProductFile(fileId, fileData) {
    const response = await apiClient.patch(
      `/product-files/${fileId}/`,
      fileData
    );
    return response.data;
  }

  async deleteProductFile(fileId) {
    const response = await apiClient.delete(`/product-files/${fileId}/`);
    return response.data;
  }

  // ===== ОТЗЫВЫ =====
  async getReviews(params = {}) {
    const response = await apiClient.get("/reviews/", { params });
    return response.data;
  }

  async getReview(reviewId) {
    const response = await apiClient.get(`/reviews/${reviewId}/`);
    return response.data;
  }

  async createReview(reviewData) {
    const response = await apiClient.post("/reviews/", reviewData);
    return response.data;
  }

  async updateReview(reviewId, reviewData) {
    const response = await apiClient.patch(`/reviews/${reviewId}/`, reviewData);
    return response.data;
  }

  async deleteReview(reviewId) {
    const response = await apiClient.delete(`/reviews/${reviewId}/`);
    return response.data;
  }

  // ===== ПРОФИЛИ =====
  async getProfile() {
    const response = await apiClient.get("/profiles/me/");
    return response.data;
  }

  async updateProfile(profileData) {
    const response = await apiClient.patch("/profiles/me/", profileData);
    return response.data;
  }

  // ===== СПИСКИ ЖЕЛАНИЙ =====
  async getWishlist() {
    const response = await apiClient.get("/wishlists/my_wishlist/");
    return response.data;
  }

  async getWishlistItems() {
    const response = await apiClient.get("/wishlist-items/");
    return response.data;
  }

  async addToWishlist(productId) {
    const response = await apiClient.post("/wishlists/add_item/", {
      product_id: productId,
    });
    return response.data;
  }

  async removeFromWishlist(productId) {
    const response = await apiClient.post("/wishlists/remove_item/", {
      product_id: productId,
    });
    return response.data;
  }

  async createWishlistItem(itemData) {
    const response = await apiClient.post("/wishlist-items/", itemData);
    return response.data;
  }

  async deleteWishlistItem(itemId) {
    const response = await apiClient.delete(`/wishlist-items/${itemId}/`);
    return response.data;
  }

  // ===== КОРЗИНЫ =====
  async getCart() {
    const response = await apiClient.get("/carts/my_cart/");
    return response.data;
  }

  async getCartItems() {
    const response = await apiClient.get("/cart-items/");
    return response.data;
  }

  async addToCart(cartItemData) {
    const response = await apiClient.post("/cart-items/", cartItemData);
    return response.data;
  }

  async updateCartItemQuantity(itemId, quantity) {
    const response = await apiClient.post(
      `/cart-items/${itemId}/update_quantity/`,
      { quantity }
    );
    return response.data;
  }

  async deleteCartItem(itemId) {
    const response = await apiClient.delete(`/cart-items/${itemId}/`);
    return response.data;
  }

  async clearCart() {
    const cart = await this.getCart();
    if (cart.items && cart.items.length > 0) {
      const deletePromises = cart.items.map((item) =>
        this.deleteCartItem(item.id)
      );
      await Promise.all(deletePromises);
    }
  }

  // ===== ЗАКАЗЫ =====
  async getOrders(params = {}) {
    const response = await apiClient.get("/orders/", { params });
    return response.data;
  }

  async getOrder(orderId) {
    const response = await apiClient.get(`/orders/${orderId}/`);
    return response.data;
  }

  async createOrder(orderData) {
    const response = await apiClient.post("/orders/", orderData);
    return response.data;
  }

  async cancelOrder(orderId) {
    const response = await apiClient.post(`/orders/${orderId}/cancel/`);
    return response.data;
  }

  async updateOrderStatus(orderId, status) {
    const response = await apiClient.post(`/orders/${orderId}/update_status/`, {
      status,
    });
    return response.data;
  }

  async getOrderItems(params = {}) {
    const response = await apiClient.get("/order-items/", { params });
    return response.data;
  }

  async getOrderItem(itemId) {
    const response = await apiClient.get(`/order-items/${itemId}/`);
    return response.data;
  }

  // ===== PDF ГЕНЕРАЦИЯ =====
  async generateOrderPDF(orderId) {
    const response = await apiClient.get(
      `/admin/orders/order/${orderId}/pdf/`,
      {
        responseType: "blob",
      }
    );
    return response.data;
  }

  // ===== УТИЛИТЫ =====
  async downloadPDF(orderId) {
    const pdfBlob = await this.generateOrderPDF(orderId);
    const url = window.URL.createObjectURL(pdfBlob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `order-${orderId}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  }

  // Проверка авторизации
  isAuthenticated() {
    return !!localStorage.getItem("authToken");
  }

  // Установка базового URL
  setBaseURL(url) {
    apiClient.defaults.baseURL = url;
  }

  // Установка токена аутентификации
  setAuthToken(token) {
    if (token) {
      localStorage.setItem("authToken", token);
    } else {
      localStorage.removeItem("authToken");
    }
  }
}

// Создаем и экспортируем экземпляр сервиса
const apiService = new ApiService();

export default apiService;
