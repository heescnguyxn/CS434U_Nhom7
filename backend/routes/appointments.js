const express = require('express');
const router = express.Router();
const { appointments, generateId, saveAppointments } = require('../dataManager');

// Lấy danh sách lịch hẹn
router.get('/', (req, res) => {
  try {
    res.json({
      success: true,
      data: appointments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// Đặt lịch hẹn mới
router.post('/', (req, res) => {
  try {
    const { patientName, phone, email, service, date, time, notes } = req.body;
    
    if (!patientName || !phone || !service || !date || !time) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập đầy đủ thông tin bắt buộc'
      });
    }

    // Kiểm tra trùng lịch
    const existingAppointment = appointments.find(apt => 
      apt.date === date && apt.time === time
    );
    
    if (existingAppointment) {
      return res.status(400).json({
        success: false,
        message: 'Khung giờ này đã được đặt, vui lòng chọn thời gian khác'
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
    
    // Lưu vào file
    saveAppointments();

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

// Cập nhật trạng thái lịch hẹn
router.put('/:id', (req, res) => {
  try {
    const appointmentIndex = appointments.findIndex(apt => apt.id == req.params.id);
    
    if (appointmentIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy lịch hẹn'
      });
    }

    const updatedAppointment = {
      ...appointments[appointmentIndex],
      ...req.body,
      id: appointments[appointmentIndex].id,
      updatedAt: new Date().toISOString()
    };

    appointments[appointmentIndex] = updatedAppointment;

    res.json({
      success: true,
      message: 'Cập nhật lịch hẹn thành công',
      data: updatedAppointment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// Xóa lịch hẹn
router.delete('/:id', (req, res) => {
  try {
    const appointmentIndex = appointments.findIndex(apt => apt.id == req.params.id);
    
    if (appointmentIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy lịch hẹn'
      });
    }

    const deletedAppointment = appointments.splice(appointmentIndex, 1)[0];

    res.json({
      success: true,
      message: 'Hủy lịch hẹn thành công',
      data: deletedAppointment
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

module.exports = router;
