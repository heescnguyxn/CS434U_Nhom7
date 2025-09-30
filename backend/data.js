// Dữ liệu mẫu lưu trong memory - trong production nên dùng database
let users = [
  {
    id: 1,
    fullName: 'Admin System',
    email: 'admin@nhakhoa.com',
    username: 'admin',
    password: 'admin123', // Trong thực tế nên hash password
    role: 'admin',
    phone: '0901234567',
    isActive: true,
    createdAt: new Date().toISOString()
  }
];

let patients = [
  {
    id: 1,
    fullName: 'Nguyễn Văn A',
    gender: 'Nam',
    dateOfBirth: '1995-04-12',
    phone: '0901234567',
    email: 'vana@email.com',
    address: 'Hà Nội',
    service: 'Trám răng',
    doctor: 'BS. Minh',
    status: 'Hoàn thành',
    createdAt: '2025-09-15T08:00:00.000Z'
  },
  {
    id: 2,
    fullName: 'Trần Thị B',
    gender: 'Nữ',
    dateOfBirth: '2000-09-30',
    phone: '0912345678',
    email: 'thib@email.com',
    address: 'TP.HCM',
    service: 'Niềng răng',
    doctor: 'BS. Lan',
    status: 'Đang điều trị',
    createdAt: '2025-09-18T10:30:00.000Z'
  }
];

let appointments = [
  {
    id: 1,
    patientName: 'Nguyễn Văn C',
    phone: '0923456789',
    email: 'vanc@email.com',
    service: 'Tẩy trắng răng',
    date: '2025-10-01',
    time: '09:00',
    notes: 'Khám định kỳ',
    status: 'Đã xác nhận',
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    patientName: 'Lê Thị D',
    phone: '0934567890',
    email: 'thid@email.com',
    service: 'Nhổ răng',
    date: '2025-10-02',
    time: '14:00',
    notes: 'Răng khôn',
    status: 'Chờ xác nhận',
    createdAt: new Date().toISOString()
  }
];

let invoices = [
  {
    id: 'HD001',
    patientName: 'Nguyễn Văn A',
    service: 'Trám răng',
    date: '2025-09-15',
    amount: 1200000,
    status: 'Đã thanh toán',
    createdAt: '2025-09-15T08:00:00.000Z'
  },
  {
    id: 'HD002',
    patientName: 'Trần Thị B',
    service: 'Niềng răng',
    date: '2025-09-18',
    amount: 15000000,
    status: 'Chưa thanh toán',
    createdAt: '2025-09-18T10:30:00.000Z'
  }
];

let supplies = [
  {
    id: 'VT001',
    name: 'Găng tay y tế',
    quantity: 120,
    unit: 'Hộp',
    status: 'Đủ',
    minStock: 20,
    createdAt: new Date().toISOString()
  },
  {
    id: 'VT002',
    name: 'Khẩu trang',
    quantity: 30,
    unit: 'Hộp',
    status: 'Sắp hết',
    minStock: 50,
    createdAt: new Date().toISOString()
  },
  {
    id: 'VT003',
    name: 'Thuốc gây tê',
    quantity: 5,
    unit: 'Ống',
    status: 'Hết hàng',
    minStock: 10,
    createdAt: new Date().toISOString()
  }
];

// Helper function để tạo ID mới
const generateId = (array) => {
  if (array.length === 0) return 1;
  return Math.max(...array.map(item => parseInt(item.id) || 0)) + 1;
};

module.exports = {
  users,
  patients,
  appointments,
  invoices,
  supplies,
  generateId
};
