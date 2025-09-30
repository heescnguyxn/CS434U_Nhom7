const express = require('express');
const router = express.Router();
const { invoices, saveInvoices } = require('../dataManager');

// Lấy danh sách hóa đơn
router.get('/', (req, res) => {
  try {
    res.json({
      success: true,
      data: invoices
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// Tạo hóa đơn mới
router.post('/', (req, res) => {
  try {
    const { patientName, service, amount, notes } = req.body;
    
    if (!patientName || !service || !amount) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập đầy đủ thông tin hóa đơn'
      });
    }

    // Tạo mã hóa đơn tự động
    const invoiceCount = invoices.length + 1;
    const invoiceId = `HD${invoiceCount.toString().padStart(3, '0')}`;

    const newInvoice = {
      id: invoiceId,
      patientName,
      service,
      date: new Date().toISOString().split('T')[0],
      amount: parseFloat(amount),
      status: 'Chưa thanh toán',
      notes: notes || '',
      createdAt: new Date().toISOString()
    };

    invoices.push(newInvoice);
    
    // Lưu vào file
    saveInvoices();

    res.status(201).json({
      success: true,
      message: 'Tạo hóa đơn thành công',
      data: newInvoice
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// Cập nhật hóa đơn
router.put('/:id', (req, res) => {
  try {
    const invoiceIndex = invoices.findIndex(inv => inv.id === req.params.id);
    
    if (invoiceIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy hóa đơn'
      });
    }

    const updatedInvoice = {
      ...invoices[invoiceIndex],
      ...req.body,
      id: invoices[invoiceIndex].id,
      updatedAt: new Date().toISOString()
    };

    invoices[invoiceIndex] = updatedInvoice;
    
    // Lưu vào file
    saveInvoices();

    res.json({
      success: true,
      message: 'Cập nhật hóa đơn thành công',
      data: updatedInvoice
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// Thanh toán hóa đơn
router.patch('/:id/pay', (req, res) => {
  try {
    const invoiceIndex = invoices.findIndex(inv => inv.id === req.params.id);
    
    if (invoiceIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy hóa đơn'
      });
    }

    invoices[invoiceIndex].status = 'Đã thanh toán';
    invoices[invoiceIndex].paidAt = new Date().toISOString();
    
    // Lưu vào file
    saveInvoices();

    res.json({
      success: true,
      message: 'Thanh toán thành công',
      data: invoices[invoiceIndex]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// Xóa hóa đơn
router.delete('/:id', (req, res) => {
  try {
    const invoiceIndex = invoices.findIndex(inv => inv.id === req.params.id);
    
    if (invoiceIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy hóa đơn'
      });
    }

    const deletedInvoice = invoices.splice(invoiceIndex, 1)[0];

    res.json({
      success: true,
      message: 'Xóa hóa đơn thành công',
      data: deletedInvoice
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

module.exports = router;
