const express = require('express');
const router = express.Router();
const { getPatients, getAppointments, getInvoices, getSupplies } = require('../dataManager');

// Lấy thống kê tổng quan cho dashboard
router.get('/stats', (req, res) => {
  try {
    const patients = getPatients();
    const appointments = getAppointments();
    const invoices = getInvoices();
    const supplies = getSupplies();
    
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

    // Tính doanh thu (từ hóa đơn đã thanh toán)
    const revenue = invoices
      .filter(inv => inv.status === 'Đã thanh toán')
      .reduce((total, inv) => total + inv.amount, 0);

    // Vật tư sắp hết
    const lowStockSupplies = supplies.filter(sup => 
      sup.status === 'Sắp hết' || sup.status === 'Hết hàng'
    ).length;

    // Doanh thu 6 tháng gần nhất
    const monthlyRevenue = [];
    for (let i = 5; i >= 0; i--) {
      const targetMonth = new Date(currentYear, currentMonth - i, 1);
      const monthName = targetMonth.toLocaleDateString('vi-VN', { month: 'short' });
      
      const monthRevenue = invoices
        .filter(inv => {
          const invDate = new Date(inv.date);
          return invDate.getMonth() === targetMonth.getMonth() && 
                 invDate.getFullYear() === targetMonth.getFullYear() &&
                 inv.status === 'Đã thanh toán';
        })
        .reduce((total, inv) => total + inv.amount, 0);
      
      monthlyRevenue.push({
        month: monthName,
        amount: Math.round(monthRevenue / 1000000) // Chuyển sang triệu đồng
      });
    }

    // Thống kê dịch vụ
    const serviceStats = {};
    appointments.forEach(apt => {
      serviceStats[apt.service] = (serviceStats[apt.service] || 0) + 1;
    });

    const serviceData = Object.entries(serviceStats).map(([service, count]) => ({
      service,
      count
    }));

    // Lịch hẹn gần đây
    const recentAppointments = appointments
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5);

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
          monthlyRevenue,
          serviceData
        },
        recentAppointments
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

// Thống kê chi tiết theo khoảng thời gian
router.get('/detailed-stats', (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    let filteredInvoices = invoices;
    let filteredAppointments = appointments;
    let filteredPatients = patients;

    if (startDate && endDate) {
      filteredInvoices = invoices.filter(inv => 
        inv.date >= startDate && inv.date <= endDate
      );
      filteredAppointments = appointments.filter(apt => 
        apt.date >= startDate && apt.date <= endDate
      );
      filteredPatients = patients.filter(patient => {
        const createdDate = patient.createdAt.split('T')[0];
        return createdDate >= startDate && createdDate <= endDate;
      });
    }

    const totalRevenue = filteredInvoices
      .filter(inv => inv.status === 'Đã thanh toán')
      .reduce((total, inv) => total + inv.amount, 0);

    const totalAppointments = filteredAppointments.length;
    const totalPatients = filteredPatients.length;

    // Thống kê theo trạng thái
    const appointmentsByStatus = {};
    filteredAppointments.forEach(apt => {
      appointmentsByStatus[apt.status] = (appointmentsByStatus[apt.status] || 0) + 1;
    });

    const invoicesByStatus = {};
    filteredInvoices.forEach(inv => {
      invoicesByStatus[inv.status] = (invoicesByStatus[inv.status] || 0) + 1;
    });

    res.json({
      success: true,
      data: {
        totalRevenue,
        totalAppointments,
        totalPatients,
        appointmentsByStatus,
        invoicesByStatus,
        dateRange: { startDate, endDate }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi server'
    });
  }
});

module.exports = router;
