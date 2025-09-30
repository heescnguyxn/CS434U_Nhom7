const fs = require('fs');
const path = require('path');

// Đường dẫn đến các file JSON
const DATA_DIR = path.join(__dirname, 'data');
const FILES = {
  users: path.join(DATA_DIR, 'users.json'),
  patients: path.join(DATA_DIR, 'patients.json'),
  appointments: path.join(DATA_DIR, 'appointments.json'),
  invoices: path.join(DATA_DIR, 'invoices.json'),
  supplies: path.join(DATA_DIR, 'supplies.json')
};

// Tạo thư mục data nếu chưa có
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  console.log('📁 Đã tạo thư mục data');
}

// Dữ liệu mặc định
const DEFAULT_DATA = {
  users: [
    {
      id: 1,
      fullName: 'Admin System',
      email: 'admin@nhakhoa.com',
      username: 'admin',
      password: 'admin123',
      role: 'admin',
      phone: '0901234567',
      isActive: true,
      createdAt: new Date().toISOString()
    }
  ],
  patients: [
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
  ],
  appointments: [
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
  ],
  invoices: [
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
  ],
  supplies: [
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
  ]
};

// Hàm đọc dữ liệu từ file
function readData(type) {
  try {
    if (fs.existsSync(FILES[type])) {
      const data = fs.readFileSync(FILES[type], 'utf8');
      return JSON.parse(data);
    } else {
      // Nếu file không tồn tại, tạo file với dữ liệu mặc định
      writeData(type, DEFAULT_DATA[type]);
      return DEFAULT_DATA[type];
    }
  } catch (error) {
    console.error(`❌ Lỗi đọc file ${type}:`, error.message);
    return DEFAULT_DATA[type] || [];
  }
}

// Hàm ghi dữ liệu vào file
function writeData(type, data) {
  try {
    fs.writeFileSync(FILES[type], JSON.stringify(data, null, 2), 'utf8');
    console.log(`💾 Đã lưu ${type}: ${data.length} records`);
    return true;
  } catch (error) {
    console.error(`❌ Lỗi ghi file ${type}:`, error.message);
    return false;
  }
}

// Hàm tạo ID mới
const generateId = (array) => {
  if (array.length === 0) return 1;
  return Math.max(...array.map(item => parseInt(item.id) || 0)) + 1;
};

// Hàm backup dữ liệu
function backupData() {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupDir = path.join(DATA_DIR, 'backups');
  
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
  }

  Object.keys(FILES).forEach(type => {
    try {
      const data = readData(type);
      const backupFile = path.join(backupDir, `${type}-${timestamp}.json`);
      fs.writeFileSync(backupFile, JSON.stringify(data, null, 2));
    } catch (error) {
      console.error(`❌ Lỗi backup ${type}:`, error.message);
    }
  });
  
  console.log(`🔄 Backup hoàn tất: ${timestamp}`);
}

// Load dữ liệu ban đầu
let users = readData('users');
let patients = readData('patients');
let appointments = readData('appointments');
let invoices = readData('invoices');
let supplies = readData('supplies');

console.log('📊 Đã tải dữ liệu từ files:');
console.log(`   Users: ${users.length}`);
console.log(`   Patients: ${patients.length}`);
console.log(`   Appointments: ${appointments.length}`);
console.log(`   Invoices: ${invoices.length}`);
console.log(`   Supplies: ${supplies.length}`);

// Tự động backup mỗi 30 phút
setInterval(backupData, 0.2 * 60 * 1000);

module.exports = {
  // Data arrays (for direct access)
  users,
  patients,
  appointments,
  invoices,
  supplies,
  
  // Getter functions
  getUsers: () => users,
  getPatients: () => patients,
  getAppointments: () => appointments,
  getInvoices: () => invoices,
  getSupplies: () => supplies,
  
  // Utility functions
  generateId,
  
  // Persistence functions
  saveUsers: () => writeData('users', users),
  savePatients: () => writeData('patients', patients),
  saveAppointments: () => writeData('appointments', appointments),
  saveInvoices: () => writeData('invoices', invoices),
  saveSupplies: () => writeData('supplies', supplies),
  
  // Backup function
  backupData
};