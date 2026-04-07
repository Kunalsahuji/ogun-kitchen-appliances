import { API_BASE_URL, API_ENDPOINTS, getApiUrl } from '../constants/api';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }  

  async request(endpoint, options = {}) {
    const url = getApiUrl(endpoint);
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    // Add authorization header if token exists
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, config);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Auth methods
  async register(userData) {
    const response = await this.request(API_ENDPOINTS.AUTH.REGISTER, {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    return response;
  }

  async login(credentials) {
    const response = await this.request(API_ENDPOINTS.AUTH.LOGIN, {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    return response;
  }

  async getCurrentUser() {
    const response = await this.request(API_ENDPOINTS.AUTH.ME);
    return response;
  }

  async requestEmailOtp(emailData) {
    const response = await this.request(API_ENDPOINTS.AUTH.REQUEST_OTP, {
      method: 'POST',
      body: JSON.stringify(emailData),
    });
    return response;
  }

  async verifyEmailOtp(otpData) {
    const response = await this.request(API_ENDPOINTS.AUTH.VERIFY_OTP, {
      method: 'POST',
      body: JSON.stringify(otpData),
    });
    return response;
  }

  // User methods
  async getUserProfile() {
    const response = await this.request(API_ENDPOINTS.USERS.PROFILE);
    return response;
  }

  async updateUserProfile(userData) {
    const response = await this.request(API_ENDPOINTS.USERS.UPDATE_PROFILE, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
    return response;
  }

  // Product methods
  async getProducts() {
    const response = await this.request(API_ENDPOINTS.PRODUCTS);
    return response;
  }

  async createProduct(productData) {
    const response = await this.request(API_ENDPOINTS.PRODUCTS, {
      method: 'POST',
      body: JSON.stringify(productData),
    });
    return response;
  }

  async getProductById(id) {
    const response = await this.request(`${API_ENDPOINTS.PRODUCTS}/${id}`);
    return response;
  }

  async updateProduct(id, productData) {
    const response = await this.request(`${API_ENDPOINTS.PRODUCTS}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(productData),
    });
    return response;
  }

  async deleteProduct(id) {
    const response = await this.request(`${API_ENDPOINTS.PRODUCTS}/${id}`, {
      method: 'DELETE',
    });
    return response;
  }

  // Customer Product methods (Product Registration)
  async getCustomerProducts(page = 1, limit = 10, status = '') {
    let endpoint = `${API_ENDPOINTS.CUSTOMER_PRODUCTS}?page=${page}&limit=${limit}`;
    if (status) {
      endpoint += `&status=${status}`;
    }
    const response = await this.request(endpoint);
    return response;
  }

  async registerCustomerProduct(formData) {
    const token = localStorage.getItem('token');
    const url = `${API_BASE_URL}${API_ENDPOINTS.CUSTOMER_PRODUCTS}`;

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  async getCustomerProductById(id) {
    const response = await this.request(`${API_ENDPOINTS.CUSTOMER_PRODUCTS}/${id}`);
    return response;
  }

  async updateCustomerProduct(id, formData) {
    const token = localStorage.getItem('token');
    const url = `${API_BASE_URL}${API_ENDPOINTS.CUSTOMER_PRODUCTS}/${id}`;

    try {
      const response = await fetch(url, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  async deleteCustomerProduct(id) {
    const response = await this.request(`${API_ENDPOINTS.CUSTOMER_PRODUCTS}/${id}`, {
      method: 'DELETE',
    });
    return response;
  }

  // Order methods
  async getOrders() {
    const response = await this.request(API_ENDPOINTS.ORDERS);
    return response;
  }

  async createOrder(orderData) {
    const response = await this.request(API_ENDPOINTS.ORDERS, {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
    return response;
  }

  async updateOrderStatus(id, status) {
    const response = await this.request(`${API_ENDPOINTS.ORDERS}/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    return response;
  }

  // Service methods
  async getServiceRequests() {
    const response = await this.request(API_ENDPOINTS.SERVICES);
    return response;
  }

  async createServiceRequest(serviceData) {
    const response = await this.request(API_ENDPOINTS.SERVICES, {
      method: 'POST',
      body: JSON.stringify(serviceData),
    });
    return response;
  }

  async updateServiceRequest(id, updateData) {
    const response = await this.request(`${API_ENDPOINTS.SERVICES}/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updateData),
    });
    return response;
  }
}

export const apiService = new ApiService();
export default apiService;