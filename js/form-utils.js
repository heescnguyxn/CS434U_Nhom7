// Common utilities and form helpers
const FormUtils = {
  // Validate Vietnamese phone number
  validatePhone(phone) {
    const phoneRegex = /^(0[3|5|7|8|9])+([0-9]{8})$/;
    return phoneRegex.test(phone);
  },

  // Validate email
  validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // Format date for display
  formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  },

  // Format currency
  formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0
    }).format(amount);
  },

  // Show loading state
  showLoading(element, text = 'Đang xử lý...') {
    element.disabled = true;
    element.dataset.originalText = element.textContent;
    element.textContent = text;
  },

  // Hide loading state
  hideLoading(element) {
    element.disabled = false;
    element.textContent = element.dataset.originalText || element.textContent;
  },

  // Sanitize input
  sanitizeInput(str) {
    if (typeof str !== 'string') return str;
    return str.trim().replace(/[<>]/g, '');
  },

  // Auto format phone number
  formatPhoneInput(input) {
    input.addEventListener('input', function() {
      let value = this.value.replace(/\D/g, '');
      if (value.length > 0 && !value.startsWith('0')) {
        value = '0' + value;
      }
      if (value.length > 10) {
        value = value.slice(0, 10);
      }
      this.value = value;
    });
  },

  // Setup form validation
  setupFormValidation(form, rules = {}) {
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
      input.addEventListener('blur', function() {
        FormUtils.validateField(this, rules[this.name]);
      });

      input.addEventListener('input', function() {
        // Remove error styling on input
        this.classList.remove('error');
        const errorMsg = this.parentElement.querySelector('.error-message');
        if (errorMsg) errorMsg.remove();
      });
    });

    form.addEventListener('submit', function(e) {
      let isValid = true;
      inputs.forEach(input => {
        if (!FormUtils.validateField(input, rules[input.name])) {
          isValid = false;
        }
      });

      if (!isValid) {
        e.preventDefault();
        utils.showNotification('Vui lòng kiểm tra lại thông tin!', 'error');
      }
    });
  },

  // Validate individual field
  validateField(field, rule) {
    if (!rule) return true;

    const value = field.value.trim();
    let isValid = true;
    let message = '';

    // Required validation
    if (rule.required && !value) {
      isValid = false;
      message = rule.requiredMessage || `${field.placeholder || 'Trường này'} là bắt buộc`;
    }

    // Phone validation
    if (isValid && rule.phone && value && !FormUtils.validatePhone(value)) {
      isValid = false;
      message = 'Số điện thoại không hợp lệ';
    }

    // Email validation
    if (isValid && rule.email && value && !FormUtils.validateEmail(value)) {
      isValid = false;
      message = 'Email không hợp lệ';
    }

    // Min length validation
    if (isValid && rule.minLength && value.length < rule.minLength) {
      isValid = false;
      message = `Tối thiểu ${rule.minLength} ký tự`;
    }

    // Max length validation
    if (isValid && rule.maxLength && value.length > rule.maxLength) {
      isValid = false;
      message = `Tối đa ${rule.maxLength} ký tự`;
    }

    // Date validation (not in past for appointments)
    if (isValid && rule.futureDate && value) {
      const inputDate = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (inputDate < today) {
        isValid = false;
        message = 'Ngày không được trong quá khứ';
      }
    }

    // Show/hide error message
    FormUtils.showFieldError(field, isValid, message);
    
    return isValid;
  },

  // Show field error
  showFieldError(field, isValid, message) {
    field.classList.toggle('error', !isValid);
    
    // Remove existing error message
    const existingError = field.parentElement.querySelector('.error-message');
    if (existingError) existingError.remove();
    
    // Add new error message if needed
    if (!isValid && message) {
      const errorDiv = document.createElement('div');
      errorDiv.className = 'error-message';
      errorDiv.textContent = message;
      field.parentElement.appendChild(errorDiv);
    }
  }
};

// Add CSS for form validation
const validationCSS = `
  .error {
    border-color: #f44336 !important;
    background-color: #ffebee;
  }
  
  .error-message {
    color: #f44336;
    font-size: 12px;
    margin-top: 5px;
    display: block;
  }
  
  .form-group {
    position: relative;
    margin-bottom: 20px;
  }
  
  .loading {
    opacity: 0.7;
    pointer-events: none;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  
  .spinner {
    display: inline-block;
    width: 16px;
    height: 16px;
    border: 2px solid #f3f3f3;
    border-top: 2px solid #3498db;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin-right: 8px;
  }
`;

// Add CSS to document
if (!document.querySelector('#validation-styles')) {
  const style = document.createElement('style');
  style.id = 'validation-styles';
  style.textContent = validationCSS;
  document.head.appendChild(style);
}

// Export for use in other scripts
window.FormUtils = FormUtils;