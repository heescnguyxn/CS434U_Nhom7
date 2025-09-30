// API Base URL
const API_BASE_URL = 'http://localhost:5000/api';

// Utility functions for API calls
const api = {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Có lỗi xảy ra');
      }
      
      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  },

  // Auth methods
  async login(username, password) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    });
  },

  async register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
  },

  // Patient methods
  async getPatients() {
    return this.request('/patients');
  },

  async createPatient(patientData) {
    return this.request('/patients', {
      method: 'POST',
      body: JSON.stringify(patientData)
    });
  },

  async updatePatient(id, patientData) {
    return this.request(`/patients/${id}`, {
      method: 'PUT',
      body: JSON.stringify(patientData)
    });
  },

  async deletePatient(id) {
    return this.request(`/patients/${id}`, {
      method: 'DELETE'
    });
  },

  // Appointment methods
  async getAppointments() {
    return this.request('/appointments');
  },

  async createAppointment(appointmentData) {
    return this.request('/appointments', {
      method: 'POST',
      body: JSON.stringify(appointmentData)
    });
  },

  async updateAppointment(id, appointmentData) {
    return this.request(`/appointments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(appointmentData)
    });
  },

  async deleteAppointment(id) {
    return this.request(`/appointments/${id}`, {
      method: 'DELETE'
    });
  },

  // Invoice methods
  async getInvoices() {
    return this.request('/invoices');
  },

  async createInvoice(invoiceData) {
    return this.request('/invoices', {
      method: 'POST',
      body: JSON.stringify(invoiceData)
    });
  },

  async updateInvoice(id, invoiceData) {
    return this.request(`/invoices/${id}`, {
      method: 'PUT',
      body: JSON.stringify(invoiceData)
    });
  },

  async payInvoice(id) {
    return this.request(`/invoices/${id}/pay`, {
      method: 'PATCH'
    });
  },

  async deleteInvoice(id) {
    return this.request(`/invoices/${id}`, {
      method: 'DELETE'
    });
  },

  // Supply methods
  async getSupplies() {
    return this.request('/supplies');
  },

  async createSupply(supplyData) {
    return this.request('/supplies', {
      method: 'POST',
      body: JSON.stringify(supplyData)
    });
  },

  async updateSupply(id, supplyData) {
    return this.request(`/supplies/${id}`, {
      method: 'PUT',
      body: JSON.stringify(supplyData)
    });
  },

  async updateStock(id, type, amount) {
    return this.request(`/supplies/${id}/stock`, {
      method: 'PATCH',
      body: JSON.stringify({ type, amount })
    });
  },

  async deleteSupply(id) {
    return this.request(`/supplies/${id}`, {
      method: 'DELETE'
    });
  },

  // Dashboard methods
  async getDashboardStats() {
    return this.request('/dashboard/stats');
  },

  async getDetailedStats(startDate, endDate) {
    const params = new URLSearchParams();
    if (startDate) params.append('startDate', startDate);
    if (endDate) params.append('endDate', endDate);
    
    return this.request(`/dashboard/detailed-stats?${params.toString()}`);
  }
};

// Utility functions
const utils = {
  formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  },

  formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('vi-VN');
  },

  showNotification(message, type = 'info') {
    // Tạo notification đơn giản
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 15px 20px;
      border-radius: 5px;
      color: white;
      font-weight: bold;
      z-index: 9999;
      animation: slideIn 0.3s ease-out;
    `;
    
    switch(type) {
      case 'success':
        notification.style.backgroundColor = '#4CAF50';
        break;
      case 'error':
        notification.style.backgroundColor = '#f44336';
        break;
      case 'warning':
        notification.style.backgroundColor = '#ff9800';
        break;
      default:
        notification.style.backgroundColor = '#2196F3';
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);
  },

  // Local storage helpers
  saveToStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  },

  getFromStorage(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  },

  removeFromStorage(key) {
    localStorage.removeItem(key);
  }
};

// CSS cho notification animation
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
`;
document.head.appendChild(style);
