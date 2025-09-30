// Startup script - checks and fixes common issues
(function() {
  'use strict';
  
  console.log('🚀 Khởi động hệ thống Nha Khoa Tú Đợi...');

  // Check if API is available
  async function checkAPIHealth() {
    try {
      const response = await fetch('/api/dashboard/stats');
      if (response.ok) {
        console.log('✅ API server hoạt động bình thường');
        return true;
      } else {
        console.warn('⚠️ API server có vấn đề:', response.status);
        return false;
      }
    } catch (error) {
      console.error('❌ Không thể kết nối đến API server:', error.message);
      showConnectionError();
      return false;
    }
  }

  // Show connection error
  function showConnectionError() {
    const errorDiv = document.createElement('div');
    errorDiv.innerHTML = `
      <div style="
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        background: #f44336;
        color: white;
        padding: 15px;
        text-align: center;
        z-index: 9999;
        font-weight: bold;
      ">
        ❌ Không thể kết nối đến server API. Vui lòng kiểm tra:
        <br>• Server có đang chạy trên port 5000?
        <br>• Truy cập qua http://localhost:5000 thay vì file://
        <button onclick="location.reload()" style="
          margin-left: 10px;
          padding: 5px 10px;
          background: white;
          color: #f44336;
          border: none;
          border-radius: 3px;
          cursor: pointer;
        ">Thử lại</button>
      </div>
    `;
    document.body.appendChild(errorDiv);
  }

  // Setup global error handling
  window.addEventListener('error', function(event) {
    console.error('Global error:', event.error);
    if (event.error?.message?.includes('fetch')) {
      showConnectionError();
    }
  });

  // Setup unhandled promise rejection handling
  window.addEventListener('unhandledrejection', function(event) {
    console.error('Unhandled promise rejection:', event.reason);
    if (event.reason?.message?.includes('fetch')) {
      showConnectionError();
    }
  });

  // Auto-setup forms on page load
  function setupFormsOnLoad() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
      // Add loading states to submit buttons
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        form.addEventListener('submit', function() {
          FormUtils.showLoading(submitBtn);
          
          // Auto hide loading after 5 seconds (fallback)
          setTimeout(() => {
            FormUtils.hideLoading(submitBtn);
          }, 5000);
        });
      }

      // Setup phone number formatting
      const phoneInputs = form.querySelectorAll('input[type="tel"], input[placeholder*="điện thoại"]');
      phoneInputs.forEach(FormUtils.formatPhoneInput);
    });
  }

  // Initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  async function init() {
    console.log('📋 Kiểm tra hệ thống...');
    
    // Check API health
    const apiOk = await checkAPIHealth();
    
    if (apiOk) {
      console.log('🎯 Thiết lập forms và validation...');
      setupFormsOnLoad();
      
      console.log('✅ Hệ thống sẵn sàng!');
      
      // Show success notification if utils is available
      if (window.utils) {
        setTimeout(() => {
          utils.showNotification('Hệ thống đã sẵn sàng! 🎉', 'success');
        }, 500);
      }
    }
  }

  // Export status check function
  window.systemStatus = {
    checkAPI: checkAPIHealth
  };

})();

// Auto-check API every 60 seconds
setInterval(() => {
  if (window.systemStatus) {
    window.systemStatus.checkAPI();
  }
}, 60000);