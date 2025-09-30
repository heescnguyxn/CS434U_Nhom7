// Script cho trang dashboard
document.addEventListener('DOMContentLoaded', async function() {
    // Load dashboard data
    await loadDashboardData();
    
    // Load charts
    loadCharts();
});

async function loadDashboardData() {
    try {
        const response = await api.getDashboardStats();
        
        if (response.success) {
            const { summary, charts, recentAppointments } = response.data;
            
            // Update summary cards
            updateSummaryCards(summary);
            
            // Update charts data
            updateCharts(charts);
            
        }
    } catch (error) {
        console.error('Error loading dashboard:', error);
        utils.showNotification('Không thể tải dữ liệu dashboard', 'error');
    }
}

function updateSummaryCards(summary) {
    const cards = document.querySelectorAll('.card p');
    if (cards.length >= 4) {
        cards[0].textContent = summary.patientsThisMonth || 0;
        cards[1].textContent = summary.appointmentsToday || 0;
        cards[2].textContent = utils.formatCurrency(summary.revenue || 0);
        cards[3].textContent = summary.lowStockSupplies || 0;
    }
}

function loadCharts() {
    // Revenue chart
    const ctx1 = document.getElementById('revenueChart');
    if (ctx1) {
        window.revenueChart = new Chart(ctx1, {
            type: 'line',
            data: {
                labels: ['Th1','Th2','Th3','Th4','Th5','Th6'],
                datasets: [{
                    label: 'Doanh thu (triệu ₫)',
                    data: [120, 150, 180, 200, 250, 220],
                    borderColor: 'blue',
                    backgroundColor: 'lightblue',
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }

    // Service chart
    const ctx2 = document.getElementById('serviceChart');
    if (ctx2) {
        window.serviceChart = new Chart(ctx2, {
            type: 'bar',
            data: {
                labels: ['Trám răng','Niềng răng','Nhổ răng','Implant'],
                datasets: [{
                    label: 'Số lượng lịch hẹn',
                    data: [30, 20, 15, 10],
                    backgroundColor: ['#4CAF50','#2196F3','#FFC107','#F44336']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }
}

function updateCharts(chartsData) {
    // Update revenue chart
    if (window.revenueChart && chartsData.monthlyRevenue) {
        const labels = chartsData.monthlyRevenue.map(item => item.month);
        const data = chartsData.monthlyRevenue.map(item => item.amount);
        
        window.revenueChart.data.labels = labels;
        window.revenueChart.data.datasets[0].data = data;
        window.revenueChart.update();
    }
    
    // Update service chart
    if (window.serviceChart && chartsData.serviceData) {
        const labels = chartsData.serviceData.map(item => item.service);
        const data = chartsData.serviceData.map(item => item.count);
        
        window.serviceChart.data.labels = labels;
        window.serviceChart.data.datasets[0].data = data;
        window.serviceChart.update();
    }
}

// Auto refresh dashboard every 30 seconds
setInterval(loadDashboardData, 30000);
