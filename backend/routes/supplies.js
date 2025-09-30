const express = require('express');
const router = express.Router();
const { getSupplies, saveSupplies, generateId } = require('../dataManager');

// Lấy danh sách vật tư
router.get('/', (req, res) => {
  try {
    const supplies = getSupplies();
    res.json({
      success: true,
      data: supplies
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// Thêm vật tư mới
router.post('/', (req, res) => {
  try {
    const { name, quantity, unit, minStock } = req.body;
    
    if (!name || !quantity || !unit) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập đầy đủ thông tin vật tư'
      });
    }

    const supplies = getSupplies();
    
    // Tạo mã vật tư tự động
    const supplyId = generateId('VT');

    // Tự động xác định trạng thái dựa trên số lượng
    let status = 'Đủ';
    const qty = parseInt(quantity);
    const minQty = parseInt(minStock) || 20;
    
    if (qty === 0) {
      status = 'Hết hàng';
    } else if (qty <= minQty) {
      status = 'Sắp hết';
    }

    const newSupply = {
      id: supplyId,
      name,
      quantity: qty,
      unit,
      status,
      minStock: minQty,
      createdAt: new Date().toISOString()
    };

    supplies.push(newSupply);
    
    // Lưu vào file
    saveSupplies();

    res.status(201).json({
      success: true,
      message: 'Thêm vật tư thành công',
      data: newSupply
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// Cập nhật vật tư
router.put('/:id', (req, res) => {
  try {
    const supplies = getSupplies();
    const supplyIndex = supplies.findIndex(sup => sup.id === req.params.id);
    
    if (supplyIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy vật tư'
      });
    }

    const { quantity, minStock } = req.body;
    
    // Cập nhật trạng thái tự động nếu có thay đổi số lượng
    let status = supplies[supplyIndex].status;
    if (quantity !== undefined) {
      const qty = parseInt(quantity);
      const minQty = parseInt(minStock) || supplies[supplyIndex].minStock || 20;
      
      if (qty === 0) {
        status = 'Hết hàng';
      } else if (qty <= minQty) {
        status = 'Sắp hết';
      } else {
        status = 'Đủ';
      }
    }

    const updatedSupply = {
      ...supplies[supplyIndex],
      ...req.body,
      status,
      id: supplies[supplyIndex].id,
      updatedAt: new Date().toISOString()
    };

    supplies[supplyIndex] = updatedSupply;
    
    // Lưu vào file
    saveSupplies();

    res.json({
      success: true,
      message: 'Cập nhật vật tư thành công',
      data: updatedSupply
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// Nhập/Xuất kho (cập nhật số lượng)
router.patch('/:id/stock', (req, res) => {
  try {
    const supplyIndex = supplies.findIndex(sup => sup.id === req.params.id);
    
    if (supplyIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy vật tư'
      });
    }

    const { type, amount } = req.body; // type: 'import' | 'export'
    const changeAmount = parseInt(amount);
    
    if (!type || !changeAmount) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập đầy đủ thông tin nhập/xuất kho'
      });
    }

    let newQuantity = supplies[supplyIndex].quantity;
    
    if (type === 'import') {
      newQuantity += changeAmount;
    } else if (type === 'export') {
      newQuantity -= changeAmount;
      if (newQuantity < 0) {
        return res.status(400).json({
          success: false,
          message: 'Không đủ hàng trong kho'
        });
      }
    }

    // Cập nhật trạng thái
    const minQty = supplies[supplyIndex].minStock || 20;
    let status = 'Đủ';
    if (newQuantity === 0) {
      status = 'Hết hàng';
    } else if (newQuantity <= minQty) {
      status = 'Sắp hết';
    }

    supplies[supplyIndex].quantity = newQuantity;
    supplies[supplyIndex].status = status;
    supplies[supplyIndex].updatedAt = new Date().toISOString();

    res.json({
      success: true,
      message: `${type === 'import' ? 'Nhập' : 'Xuất'} kho thành công`,
      data: supplies[supplyIndex]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// Xóa vật tư
router.delete('/:id', (req, res) => {
  try {
    const supplyIndex = supplies.findIndex(sup => sup.id === req.params.id);
    
    if (supplyIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Không tìm thấy vật tư'
      });
    }

    const deletedSupply = supplies.splice(supplyIndex, 1)[0];

    res.json({
      success: true,
      message: 'Xóa vật tư thành công',
      data: deletedSupply
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

module.exports = router;
