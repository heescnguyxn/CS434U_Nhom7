// Script cho trang quản lý hóa đơn
document.addEventListener('DOMContentLoaded', async function() {
    await loadInvoices();
    setupInvoiceEvents();
});

let invoices = [];

async function loadInvoices() {
    try {
        const response = await api.getInvoices();
        if (response.success) {
            invoices = response.data;
            renderInvoices();
        }
    } catch (error) {
        utils.showNotification('Không thể tải danh sách hóa đơn', 'error');
    }
}

function renderInvoices() {
    const tbody = document.querySelector('.data-table tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    invoices.forEach(invoice => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${invoice.id}</td>
            <td>${invoice.patientName}</td>
            <td>${invoice.service}</td>
            <td>${utils.formatDate(invoice.date)}</td>
            <td>${utils.formatCurrency(invoice.amount)}</td>
            <td><span class="status ${getStatusClass(invoice.status)}">${invoice.status}</span></td>
            <td>
                ${invoice.status === 'Chưa thanh toán' ? 
                    `<button class="btn-pay" onclick="payInvoice('${invoice.id}')">💳</button>` : ''}
                <button class="btn-edit" onclick="editInvoice('${invoice.id}')">✏️</button>
                <button class="btn-delete" onclick="deleteInvoice('${invoice.id}')">🗑️</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function getStatusClass(status) {
    switch(status) {
        case 'Đã thanh toán': return 'paid';
        case 'Chưa thanh toán': return 'unpaid';
        default: return '';
    }
}

function setupInvoiceEvents() {
    const addBtn = document.querySelector('.btn-add');
    if (addBtn) {
        addBtn.addEventListener('click', showAddInvoiceModal);
    }
}

async function payInvoice(id) {
    if (confirm('Xác nhận thanh toán hóa đơn này?')) {
        try {
            const response = await api.payInvoice(id);
            if (response.success) {
                utils.showNotification('Thanh toán thành công!', 'success');
                await loadInvoices();
            }
        } catch (error) {
            utils.showNotification(error.message, 'error');
        }
    }
}

function showAddInvoiceModal() {
    const modal = createInvoiceModal();
    document.body.appendChild(modal);
}

function createInvoiceModal(invoice = null) {
    const isEdit = invoice !== null;
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${isEdit ? 'Chỉnh sửa' : 'Tạo'} hóa đơn</h3>
                <span class="close" onclick="closeModal(this)">&times;</span>
            </div>
            <form class="invoice-form">
                <div class="form-group">
                    <label>Tên bệnh nhân *</label>
                    <input type="text" name="patientName" value="${invoice?.patientName || ''}" required>
                </div>
                <div class="form-group">
                    <label>Dịch vụ *</label>
                    <select name="service" required>
                        <option value="">Chọn dịch vụ</option>
                        <option value="Trám răng" ${invoice?.service === 'Trám răng' ? 'selected' : ''}>Trám răng</option>
                        <option value="Niềng răng" ${invoice?.service === 'Niềng răng' ? 'selected' : ''}>Niềng răng</option>
                        <option value="Nhổ răng" ${invoice?.service === 'Nhổ răng' ? 'selected' : ''}>Nhổ răng</option>
                        <option value="Tẩy trắng" ${invoice?.service === 'Tẩy trắng' ? 'selected' : ''}>Tẩy trắng</option>
                        <option value="Implant" ${invoice?.service === 'Implant' ? 'selected' : ''}>Implant</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Số tiền *</label>
                    <input type="number" name="amount" value="${invoice?.amount || ''}" min="0" step="1000" required>
                </div>
                <div class="form-group">
                    <label>Ghi chú</label>
                    <textarea name="notes" rows="3">${invoice?.notes || ''}</textarea>
                </div>
                <div class="form-actions">
                    <button type="submit">${isEdit ? 'Cập nhật' : 'Tạo'}</button>
                    <button type="button" onclick="closeModal(this)">Hủy</button>
                </div>
            </form>
        </div>
    `;
    
    const form = modal.querySelector('.invoice-form');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        await handleInvoiceSubmit(e, isEdit ? invoice.id : null);
    });
    
    return modal;
}

async function handleInvoiceSubmit(event, invoiceId = null) {
    const form = event.target;
    const formData = new FormData(form);
    const invoiceData = Object.fromEntries(formData);
    
    try {
        let response;
        if (invoiceId) {
            response = await api.updateInvoice(invoiceId, invoiceData);
        } else {
            response = await api.createInvoice(invoiceData);
        }
        
        if (response.success) {
            utils.showNotification(response.message, 'success');
            closeModal(form);
            await loadInvoices();
        }
    } catch (error) {
        utils.showNotification(error.message, 'error');
    }
}

async function editInvoice(id) {
    const invoice = invoices.find(inv => inv.id === id);
    if (invoice) {
        const modal = createInvoiceModal(invoice);
        document.body.appendChild(modal);
    }
}

async function deleteInvoice(id) {
    if (confirm('Bạn có chắc chắn muốn xóa hóa đơn này?')) {
        try {
            const response = await api.deleteInvoice(id);
            if (response.success) {
                utils.showNotification(response.message, 'success');
                await loadInvoices();
            }
        } catch (error) {
            utils.showNotification(error.message, 'error');
        }
    }
}

function closeModal(element) {
    const modal = element.closest('.modal');
    if (modal) {
        modal.remove();
    }
}
