const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Basic middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static(path.join(__dirname, '../')));

// Import data
const { users, patients, appointments, invoices, supplies, generateId } = require('./data');

// Simple test route
app.get('/api/test', (req, res) => {
  res.json({ 
    success: true, 
    message: 'API server is working!',
    timestamp: new Date().toISOString()
  });
});

// Auth routes
app.post('/api/auth/login', (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu'
      });
    }

    const user = users.find(u => u.username === username && u.password === password);
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Tên đăng nhập hoặc mật khẩu không đúng'
      });
    }

    const { password: pwd, ...userInfo } = user;
    
    res.json({
      success: true,
      message: 'Đăng nhập thành công',
      user: userInfo
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// Patients routes
app.get('/api/patients', (req, res) => {
  res.json({ success: true, data: patients });
});

app.post('/api/patients', (req, res) => {
  try {
    const { fullName, gender, dateOfBirth, phone, email, address, service, doctor } = req.body;
    
    if (!fullName || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập đầy đủ họ tên và số điện thoại'
      });
    }

    const newPatient = {
      id: generateId(patients),
      fullName,
      gender: gender || 'Không xác định',
      dateOfBirth,
      phone,
      email,
      address,
      service: service || 'Chưa xác định',
      doctor: doctor || 'Chưa phân công',
      status: 'Chờ khám',
      createdAt: new Date().toISOString()
    };

    patients.push(newPatient);

    res.status(201).json({
      success: true,
      message: 'Thêm bệnh nhân thành công',
      data: newPatient
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// Dashboard routes
app.get('/api/dashboard/stats', (req, res) => {
  try {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    const today = now.toISOString().split('T')[0];

    // Thống kê bệnh nhân tháng này
    const patientsThisMonth = patients.filter(patient => {
      const createdDate = new Date(patient.createdAt);
      return createdDate.getMonth() === currentMonth && createdDate.getFullYear() === currentYear;
    }).length;

    // Lịch hẹn hôm nay
    const appointmentsToday = appointments.filter(apt => apt.date === today).length;

    // Tính doanh thu
    const revenue = invoices
      .filter(inv => inv.status === 'Đã thanh toán')
      .reduce((total, inv) => total + inv.amount, 0);

    // Vật tư sắp hết
    const lowStockSupplies = supplies.filter(sup => 
      sup.status === 'Sắp hết' || sup.status === 'Hết hàng'
    ).length;

    res.json({
      success: true,
      data: {
        summary: {
          patientsThisMonth,
          appointmentsToday,
          revenue,
          lowStockSupplies
        },
        charts: {
          monthlyRevenue: [
            { month: 'Th4', amount: 200 },
            { month: 'Th5', amount: 250 },
            { month: 'Th6', amount: 220 },
            { month: 'Th7', amount: 280 },
            { month: 'Th8', amount: 300 },
            { month: 'Th9', amount: 250 }
          ],
          serviceData: [
            { service: 'Trám răng', count: 30 },
            { service: 'Niềng răng', count: 20 },
            { service: 'Nhổ răng', count: 15 },
            { service: 'Implant', count: 10 }
          ]
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// Appointments routes
app.get('/api/appointments', (req, res) => {
  res.json({ success: true, data: appointments });
});

app.post('/api/appointments', (req, res) => {
  try {
    const { patientName, phone, email, service, date, time, notes } = req.body;
    
    if (!patientName || !phone || !service || !date || !time) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập đầy đủ thông tin bắt buộc'
      });
    }

    const newAppointment = {
      id: generateId(appointments),
      patientName,
      phone,
      email,
      service,
      date,
      time,
      notes: notes || '',
      status: 'Chờ xác nhận',
      createdAt: new Date().toISOString()
    };

    appointments.push(newAppointment);

    res.status(201).json({
      success: true,
      message: 'Đặt lịch hẹn thành công',
      data: newAppointment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// Home route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../nguoidung.html'));
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'API endpoint không tồn tại' 
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Đã có lỗi xảy ra trên server' 
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy trên port ${PORT}`);
  console.log(`📱 Truy cập: http://localhost:${PORT}`);
  console.log(`🧪 Test API: http://localhost:${PORT}/api/test`);
});
