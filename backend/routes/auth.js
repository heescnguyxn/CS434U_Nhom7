const express = require('express');
const router = express.Router();
const { getUsers, saveUsers, generateId } = require('../dataManager');

// Đăng nhập
router.post('/login', (req, res) => {
  try {
    console.log('🔐 Login attempt:', req.body);
    const { username, password } = req.body;
    
    if (!username || !password) {
      console.log('❌ Missing credentials');
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu'
      });
    }

    // Tìm user
    const users = getUsers();
    console.log('📊 Available users:', users.length);
    console.log('🔍 Looking for:', { username, password });
    
    const user = users.find(u => u.username === username && u.password === password);
    console.log('👤 Found user:', user ? 'Yes' : 'No');
    
    if (!user) {
      console.log('❌ Login failed - user not found');
      return res.status(401).json({
        success: false,
        message: 'Tên đăng nhập hoặc mật khẩu không đúng'
      });
    }

    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Tài khoản đã bị khóa'
      });
    }

    // Trả về thông tin user (không gửi password)
    const { password: pwd, ...userInfo } = user;
    
    console.log('✅ Login successful:', userInfo.username);
    res.json({
      success: true,
      message: 'Đăng nhập thành công',
      user: userInfo
    });
  } catch (error) {
    console.error('💥 Auth error:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// Đăng ký
router.post('/register', (req, res) => {
  try {
    const { fullName, email, username, password, confirmPassword } = req.body;
    
    // Validation
    if (!fullName || !email || !username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng điền đầy đủ thông tin'
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'Mật khẩu xác nhận không khớp'
      });
    }

    // Kiểm tra email và username đã tồn tại
    const users = getUsers();
    const existingUser = users.find(u => u.email === email || u.username === username);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Email hoặc tên đăng nhập đã tồn tại'
      });
    }

    // Tạo user mới
    const newUser = {
      id: Math.max(...users.map(u => u.id)) + 1,
      fullName,
      email,
      username,
      password, // Trong thực tế nên hash
      role: 'patient',
      isActive: true,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    
    // Lưu vào file
    saveUsers();

    const { password: pwd, ...userInfo } = newUser;
    
    res.status(201).json({
      success: true,
      message: 'Đăng ký thành công',
      user: userInfo
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

module.exports = router;
