const express = require('express');
const router = express.Router();
const { patients, generateId, savePatients } = require('../dataManager');

// Lấy danh sách bệnh nhân
router.get('/', (req, res) => {
  try {
    res.json({
      success: true,
      data: patients
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// Lấy thông tin bệnh nhân theo ID
router.get('/:id', (req, res) => {
  try {
    const patient = patients.find(p => p.id == req.params.id);
    
    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy bệnh nhân'
      });
    }

    res.json({
      success: true,
      data: patient
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// Thêm bệnh nhân mới
router.post('/', (req, res) => {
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
    
    // Lưu vào file
    savePatients();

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

// Cập nhật thông tin bệnh nhân
router.put('/:id', (req, res) => {
  try {
    const patientIndex = patients.findIndex(p => p.id == req.params.id);
    
    if (patientIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy bệnh nhân'
      });
    }

    const updatedPatient = {
      ...patients[patientIndex],
      ...req.body,
      id: patients[patientIndex].id, // Không cho phép thay đổi ID
      updatedAt: new Date().toISOString()
    };

    patients[patientIndex] = updatedPatient;
    
    // Lưu vào file
    savePatients();

    res.json({
      success: true,
      message: 'Cập nhật thông tin bệnh nhân thành công',
      data: updatedPatient
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// Xóa bệnh nhân
router.delete('/:id', (req, res) => {
  try {
    const patientIndex = patients.findIndex(p => p.id == req.params.id);
    
    if (patientIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy bệnh nhân'
      });
    }

    const deletedPatient = patients.splice(patientIndex, 1)[0];
    
    // Lưu vào file
    savePatients();

    res.json({
      success: true,
      message: 'Xóa bệnh nhân thành công',
      data: deletedPatient
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

module.exports = router;
