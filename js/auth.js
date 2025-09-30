// Script cho trang đăng nhập
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.querySelector('.auth-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const username = this.querySelector('input[type="text"]').value;
            const password = this.querySelector('input[type="password"]').value;
            
            try {
                const response = await api.login(username, password);
                
                if (response.success) {
                    utils.showNotification('Đăng nhập thành công!', 'success');
                    utils.saveToStorage('user', response.user);
                    
                    // Chuyển hướng dựa trên role
                    if (response.user.role === 'admin' || response.user.role === 'staff') {
                        window.location.href = 'giaodien.html';
                    } else {
                        window.location.href = 'nguoidung.html';
                    }
                }
            } catch (error) {
                utils.showNotification(error.message || 'Đăng nhập thất bại!', 'error');
            }
        });
    }
});

// Script cho trang đăng ký
document.addEventListener('DOMContentLoaded', function() {
    const registerForm = document.querySelector('.auth-form');
    const isRegisterPage = window.location.href.includes('dangky.html');
    
    if (registerForm && isRegisterPage) {
        registerForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const inputs = this.querySelectorAll('input');
            const userData = {
                fullName: inputs[0].value,
                email: inputs[1].value,
                username: inputs[2].value,
                password: inputs[3].value,
                confirmPassword: inputs[4].value
            };
            
            try {
                const response = await api.register(userData);
                
                if (response.success) {
                    utils.showNotification('Đăng ký thành công!', 'success');
                    setTimeout(() => {
                        window.location.href = 'dangnhap.html';
                    }, 1500);
                }
            } catch (error) {
                utils.showNotification(error.message || 'Đăng ký thất bại!', 'error');
            }
        });
    }
});
