// Script cho trang quản lý vật tư
document.addEventListener('DOMContentLoaded', async function() {
    await loadSupplies();
    setupSupplyEvents();
});

let supplies = [];

async function loadSupplies() {
    try {
        const response = await api.getSupplies();
        if (response.success) {
            supplies = response.data;
            renderSupplies();
        }
    } catch (error) {
        utils.showNotification('Không thể tải danh sách vật tư', 'error');
    }
}

function renderSupplies() {
    const tbody = document.querySelector('.data-table tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    supplies.forEach(supply => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${supply.id}</td>
            <td>${supply.name}</td>
            <td>${supply.quantity}</td>
            <td>${supply.unit}</td>
            <td><span class="status ${getStatusClass(supply.status)}">${supply.status}</span></td>
            <td>
                <button class="btn-stock" onclick="showStockModal('${supply.id}')" title="Nhập/Xuất kho">📦</button>
                <button class="btn-edit" onclick="editSupply('${supply.id}')">✏️</button>
                <button class="btn-delete" onclick="deleteSupply('${supply.id}')">🗑️</button>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function getStatusClass(status) {
    switch(status) {
        case 'Đủ': return 'good';
        case 'Sắp hết': return 'low';
        case 'Hết hàng': return 'critical';
        default: return '';
    }
}

function setupSupplyEvents() {
    const addBtn = document.querySelector('.btn-add');
    if (addBtn) {
        addBtn.addEventListener('click', showAddSupplyModal);
    }
}

function showAddSupplyModal() {
    const modal = createSupplyModal();
    document.body.appendChild(modal);
}

function createSupplyModal(supply = null) {
    const isEdit = supply !== null;
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${isEdit ? 'Chỉnh sửa' : 'Thêm'} vật tư</h3>
                <span class="close" onclick="closeModal(this)">&times;</span>
            </div>
            <form class="supply-form">
                <div class="form-group">
                    <label>Tên vật tư *</label>
                    <input type="text" name="name" value="${supply?.name || ''}" required>
                </div>
                <div class="form-group">
                    <label>Số lượng *</label>
                    <input type="number" name="quantity" value="${supply?.quantity || ''}" min="0" required>
                </div>
                <div class="form-group">
                    <label>Đơn vị *</label>
                    <select name="unit" required>
                        <option value="">Chọn đơn vị</option>
                        <option value="Hộp" ${supply?.unit === 'Hộp' ? 'selected' : ''}>Hộp</option>
                        <option value="Ống" ${supply?.unit === 'Ống' ? 'selected' : ''}>Ống</option>
                        <option value="Chai" ${supply?.unit === 'Chai' ? 'selected' : ''}>Chai</option>
                        <option value="Cái" ${supply?.unit === 'Cái' ? 'selected' : ''}>Cái</option>
                        <option value="Kg" ${supply?.unit === 'Kg' ? 'selected' : ''}>Kg</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Mức tồn kho tối thiểu</label>
                    <input type="number" name="minStock" value="${supply?.minStock || 20}" min="0">
                </div>
                <div class="form-actions">
                    <button type="submit">${isEdit ? 'Cập nhật' : 'Thêm'}</button>
                    <button type="button" onclick="closeModal(this)">Hủy</button>
                </div>
            </form>
        </div>
    `;
    
    const form = modal.querySelector('.supply-form');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        await handleSupplySubmit(e, isEdit ? supply.id : null);
    });
    
    return modal;
}

function showStockModal(supplyId) {
    const supply = supplies.find(s => s.id === supplyId);
    if (!supply) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Nhập/Xuất kho - ${supply.name}</h3>
                <span class="close" onclick="closeModal(this)">&times;</span>
            </div>
            <div class="stock-info">
                <p><strong>Số lượng hiện tại:</strong> ${supply.quantity} ${supply.unit}</p>
            </div>
            <form class="stock-form">
                <div class="form-group">
                    <label>Loại giao dịch *</label>
                    <select name="type" required>
                        <option value="">Chọn loại</option>
                        <option value="import">Nhập kho</option>
                        <option value="export">Xuất kho</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Số lượng *</label>
                    <input type="number" name="amount" min="1" required>
                </div>
                <div class="form-actions">
                    <button type="submit">Xác nhận</button>
                    <button type="button" onclick="closeModal(this)">Hủy</button>
                </div>
            </form>
        </div>
    `;
    
    const form = modal.querySelector('.stock-form');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const type = formData.get('type');
        const amount = parseInt(formData.get('amount'));
        
        try {
            const response = await api.updateStock(supplyId, type, amount);
            if (response.success) {
                utils.showNotification(response.message, 'success');
                closeModal(form);
                await loadSupplies();
            }
        } catch (error) {
            utils.showNotification(error.message, 'error');
        }
    });
    
    document.body.appendChild(modal);
}

async function handleSupplySubmit(event, supplyId = null) {
    const form = event.target;
    const formData = new FormData(form);
    const supplyData = Object.fromEntries(formData);
    
    try {
        let response;
        if (supplyId) {
            response = await api.updateSupply(supplyId, supplyData);
        } else {
            response = await api.createSupply(supplyData);
        }
        
        if (response.success) {
            utils.showNotification(response.message, 'success');
            closeModal(form);
            await loadSupplies();
        }
    } catch (error) {
        utils.showNotification(error.message, 'error');
    }
}

async function editSupply(id) {
    const supply = supplies.find(s => s.id === id);
    if (supply) {
        const modal = createSupplyModal(supply);
        document.body.appendChild(modal);
    }
}

async function deleteSupply(id) {
    if (confirm('Bạn có chắc chắn muốn xóa vật tư này?')) {
        try {
            const response = await api.deleteSupply(id);
            if (response.success) {
                utils.showNotification(response.message, 'success');
                await loadSupplies();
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
