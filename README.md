# 🦷 Hệ thống quản lý Nha khoa Tú Đợi

Hệ thống quản lý nha khoa hiện đại với giao diện đẹp mắt và đầy đủ tính năng.

## 📋 Tính năng chính

- 👥 **Quản lý bệnh nhân**: Thêm, sửa, xóa thông tin bệnh nhân
- 📅 **Đặt lịch hẹn**: Quản lý lịch hẹn khám bệnh
- 💰 **Quản lý hóa đơn**: Tạo và theo dõi hóa đơn thanh toán  
- 📦 **Quản lý vật tư**: Theo dõi vật tư y tế
- 📊 **Dashboard**: Thống kê tổng quan với biểu đồ chuyên nghiệp
- 🔐 **Đăng nhập/Đăng ký**: Hệ thống xác thực người dùng

## 🚀 Cài đặt và chạy dự án

### Bước 1: Clone dự án về máy
```bash
git clone https://github.com/heescnguyxn/CS434U_Nhom7.git
cd CS434U_Nhom7
```

### Bước 2: Cài đặt dependencies
```bash
# Ở thư mục root (CS434U_Nhom7)
npm install
```

### Bước 3: Chạy server
```bash
# Ở thư mục root (CS434U_Nhom7)
npm start
# Hoặc
node backend/server.js
```

Server sẽ chạy tại: `http://localhost:5000`

### Bước 4: Truy cập ứng dụng
Mở trình duyệt và vào: `http://localhost:5000`

## � Cấu trúc dự án

```
CS434U_Nhom7/
├── package.json           # Dependencies và scripts chính
├── node_modules/         # Dependencies (sau khi npm install)
├── backend/             # Backend Node.js
│   ├── data/           # Dữ liệu JSON
│   ├── routes/         # API routes  
│   ├── dataManager.js  # Quản lý dữ liệu
│   └── server.js      # Server chính
├── js/                 # JavaScript frontend
├── *.html             # Các trang HTML
├── *.css              # Stylesheet
└── README.md          # Hướng dẫn
```

## �🔧 Yêu cầu hệ thống

- **Node.js**: >= 14.0.0  
- **NPM**: >= 6.0.0
- **Trình duyệt**: Chrome, Firefox, Safari, Edge (phiên bản mới)

## 📦 Dependencies chính

- **express**: Web framework cho Node.js
- **cors**: Xử lý Cross-Origin Resource Sharing
- **dotenv**: Quản lý environment variables
- **Quản lý vật tư**: Theo dõi tồn kho, nhập/xuất kho
- **Xác thực người dùng**: Đăng nhập, đăng ký
- **Trang công khai**: Giới thiệu dịch vụ cho khách hàng

##  Cách chạy hệ thống

### 1. Cài đặt dependencies (nếu chưa có)
```bash
npm install
```

### 2. Khởi động Backend Server
```bash
# Development mode (tự động reload khi có thay đổi)
npm run dev

# Hoặc production mode
npm start
```

### 3. Truy cập ứng dụng
- **Backend API**: http://localhost:5000
- **Frontend**: Truy cập qua server (QUAN TRỌNG - không mở file trực tiếp):
  - http://localhost:5000/ - Trang chính cho khách hàng
  - http://localhost:5000/giaodien.html - Dashboard quản trị
  - http://localhost:5000/dangnhap.html - Đăng nhập
  - http://localhost:5000/dangky.html - Đăng ký
  - http://localhost:5000/datlich.html - Đặt lịch hẹn
  - http://localhost:5000/benhnhan.html - Quản lý bệnh nhân
  - http://localhost:5000/hoadon.html - Quản lý hóa đơn
  - http://localhost:5000/vattu.html - Quản lý vật tư
  - http://localhost:5000/test-api.html - Test API endpoints

##  Tài khoản mặc định
- **Username**: admin
- **Password**: admin123
- **Role**: Admin

##  Cấu trúc dự án
```
CS434U_Nhom7/
├── backend/                 # Backend Node.js/Express
│   ├── routes/             # API routes
│   ├── data.js            # Dữ liệu mẫu (thay thế database)
│   ├── server.js          # Main server file
│   └── .env               # Environment variables
├── js/                     # Frontend JavaScript
│   ├── api.js             # API client functions
│   ├── auth.js            # Authentication logic
│   ├── dashboard.js       # Dashboard functionality
│   ├── patients.js        # Patient management
│   ├── invoices.js        # Invoice management
│   └── supplies.js        # Supply management
├── *.html                  # Frontend HTML pages
├── g1.css                  # Styles
└── package.json           # Project configuration
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login` - Đăng nhập
- `POST /api/auth/register` - Đăng ký

### Patients (Bệnh nhân)
- `GET /api/patients` - Lấy danh sách bệnh nhân
- `POST /api/patients` - Thêm bệnh nhân mới
- `PUT /api/patients/:id` - Cập nhật bệnh nhân
- `DELETE /api/patients/:id` - Xóa bệnh nhân

### Appointments (Lịch hẹn)
- `GET /api/appointments` - Lấy danh sách lịch hẹn
- `POST /api/appointments` - Đặt lịch hẹn mới
- `PUT /api/appointments/:id` - Cập nhật lịch hẹn
- `DELETE /api/appointments/:id` - Hủy lịch hẹn

### Invoices (Hóa đơn)
- `GET /api/invoices` - Lấy danh sách hóa đơn
- `POST /api/invoices` - Tạo hóa đơn mới
- `PUT /api/invoices/:id` - Cập nhật hóa đơn
- `PATCH /api/invoices/:id/pay` - Thanh toán hóa đơn
- `DELETE /api/invoices/:id` - Xóa hóa đơn

### Supplies (Vật tư)
- `GET /api/supplies` - Lấy danh sách vật tư
- `POST /api/supplies` - Thêm vật tư mới
- `PUT /api/supplies/:id` - Cập nhật vật tư
- `PATCH /api/supplies/:id/stock` - Nhập/Xuất kho
- `DELETE /api/supplies/:id` - Xóa vật tư

### Dashboard
- `GET /api/dashboard/stats` - Thống kê tổng quan
- `GET /api/dashboard/detailed-stats` - Thống kê chi tiết

##  Features

### Frontend Features:
-  Responsive design
-  Interactive forms với validation
-  Real-time notifications
-  Modal dialogs
-  Charts và graphs (Chart.js)
-  Local storage support

### Backend Features:
-  RESTful API
-  CORS support
-  Input validation
-  Error handling
-  File serving (static files)
-  In-memory data storage (no database required)

## 🔄 Workflow sử dụng

### Cho Khách hàng:
1. Truy cập `nguoidung.html` để xem thông tin nha khoa
2. Nhấn "Đặt Lịch Hẹn" để đặt lịch khám
3. Đăng ký tài khoản nếu muốn

### Cho Nhân viên/Admin:
1. Đăng nhập tại `dangnhap.html`
2. Truy cập Dashboard để xem thống kê
3. Quản lý bệnh nhân, hóa đơn, vật tư thông qua các trang tương ứng

## 📝 Lưu ý
- Dữ liệu được lưu trong memory, sẽ mất khi restart server
- Trong production thực tế nên sử dụng database (MongoDB, MySQL, etc.)
- Password chưa được hash, cần implement bcrypt trong production
- Cần thêm JWT authentication cho bảo mật cao hơn

## 🛠️ Phát triển thêm
- [ ] Tích hợp database thực
- [ ] Thêm JWT authentication
- [ ] Upload file/hình ảnh
- [ ] Email notifications
- [ ] Backup/Export data
- [ ] Advanced reporting
- [ ] Mobile app version
