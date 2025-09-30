// Script cho trang quản lý bệnh nhân
document.addEventListener('DOMContentLoaded', async function() {
    console.log('🔄 Đang tải trang quản lý bệnh nhân...');
    await loadPatients();
    setupPatientEvents();
    console.log('✅ Trang bệnh nhân đã sẵn sàng!');
});

let patients = [];

async function loadPatients() {
    try {
        console.log('📡 Đang gọi API patients...');
        const response = await api.getPatients();
        console.log('📥 API response:', response);
        
        if (response.success) {
            patients = response.data;
            console.log('👥 Loaded patients:', patients.length);
            renderPatients();
        } else {
            console.error('❌ API response not successful:', response);
        }
    } catch (error) {
        console.error('❌ Error loading patients:', error);
        utils.showNotification('Không thể tải danh sách bệnh nhân', 'error');
    }
}

function renderPatients() {
    console.log('🎨 Rendering', patients.length, 'patients');
    const tbody = document.querySelector('.data-table tbody');
    if (!tbody) {
        console.error('❌ Không tìm thấy table tbody');
        return;
    }
    
    tbody.innerHTML = '';
    
    patients.forEach((patient, index) => {
        console.log(`👤 Rendering patient ${index + 1}:`, patient.fullName);
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${patient.fullName}</td>
            <td>${patient.gender || 'Không xác định'}</td>
            <td>${patient.dateOfBirth || 'Chưa cập nhật'}</td>
            <td>${patient.phone}</td>
            <td>${patient.service || 'Chưa xác định'}</td>
            <td>${patient.doctor || 'Chưa phân công'}</td>
            <td><span class="status ${getStatusClass(patient.status)}">${patient.status}</span></td>
            <td>
                <button class="btn-edit" onclick="editPatient(${patient.id})">✏️</button>
                <button class="btn-delete" onclick="deletePatient(${patient.id})">🗑️</button>
            </td>
        `;
        tbody.appendChild(row);
    });
    
    console.log('✅ Rendered', tbody.children.length, 'rows');
}

function getStatusClass(status) {
    switch(status) {
        case 'Hoàn thành': return 'done';
        case 'Đang điều trị': return 'pending';
        case 'Chờ khám': return 'waiting';
        default: return '';
    }
}

function setupPatientEvents() {
    const addBtn = document.querySelector('.btn-add');
    if (addBtn) {
        console.log('✅ Tìm thấy nút thêm bệnh nhân, đang gắn sự kiện...');
        addBtn.addEventListener('click', showAddPatientModal);
    } else {
        console.error('❌ Không tìm thấy nút .btn-add');
    }
}

function showAddPatientModal() {
    console.log('🚀 Đang tạo modal thêm bệnh nhân...');
    const modal = createPatientModal();
    document.body.appendChild(modal);
    console.log('✅ Modal đã được thêm vào DOM');
}

function createPatientModal(patient = null) {
    const isEdit = patient !== null;
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${isEdit ? 'Chỉnh sửa' : 'Thêm'} bệnh nhân</h3>
                <span class="close" onclick="closeModal(this)">&times;</span>
            </div>
            <form class="patient-form">
                <div class="form-group">
                    <label>Họ tên *</label>
                    <input type="text" name="fullName" value="${patient?.fullName || ''}" required>
                </div>
                <div class="form-group">
                    <label>Giới tính</label>
                    <select name="gender">
                        <option value="Nam" ${patient?.gender === 'Nam' ? 'selected' : ''}>Nam</option>
                        <option value="Nữ" ${patient?.gender === 'Nữ' ? 'selected' : ''}>Nữ</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Ngày sinh</label>
                    <input type="date" name="dateOfBirth" value="${patient?.dateOfBirth || ''}">
                </div>
                <div class="form-group">
                    <label>Số điện thoại *</label>
                    <input type="tel" name="phone" value="${patient?.phone || ''}" required>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" name="email" value="${patient?.email || ''}">
                </div>
                <div class="form-group">
                    <label>Địa chỉ</label>
                    <input type="text" name="address" value="${patient?.address || ''}">
                </div>
                <div class="form-group">
                    <label>Dịch vụ</label>
                    <select name="service">
                        <option value="">Chọn dịch vụ</option>
                        <option value="Trám răng" ${patient?.service === 'Trám răng' ? 'selected' : ''}>Trám răng</option>
                        <option value="Niềng răng" ${patient?.service === 'Niềng răng' ? 'selected' : ''}>Niềng răng</option>
                        <option value="Nhổ răng" ${patient?.service === 'Nhổ răng' ? 'selected' : ''}>Nhổ răng</option>
                        <option value="Tẩy trắng" ${patient?.service === 'Tẩy trắng' ? 'selected' : ''}>Tẩy trắng</option>
                        <option value="Implant" ${patient?.service === 'Implant' ? 'selected' : ''}>Implant</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Bác sĩ</label>
                    <select name="doctor">
                        <option value="">Chọn bác sĩ</option>
                        <option value="BS. Minh" ${patient?.doctor === 'BS. Minh' ? 'selected' : ''}>BS. Minh</option>
                        <option value="BS. Lan" ${patient?.doctor === 'BS. Lan' ? 'selected' : ''}>BS. Lan</option>
                        <option value="BS. Hùng" ${patient?.doctor === 'BS. Hùng' ? 'selected' : ''}>BS. Hùng</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Trạng thái</label>
                    <select name="status">
                        <option value="Chờ khám" ${patient?.status === 'Chờ khám' ? 'selected' : ''}>Chờ khám</option>
                        <option value="Đang điều trị" ${patient?.status === 'Đang điều trị' ? 'selected' : ''}>Đang điều trị</option>
                        <option value="Hoàn thành" ${patient?.status === 'Hoàn thành' ? 'selected' : ''}>Hoàn thành</option>
                    </select>
                </div>
                <div class="form-actions">
                    <button type="submit">${isEdit ? 'Cập nhật' : 'Thêm'}</button>
                    <button type="button" onclick="closeModal(this)">Hủy</button>
                </div>
            </form>
        </div>
    `;
    
    // Add form submit handler
    const form = modal.querySelector('.patient-form');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        await handlePatientSubmit(e, isEdit ? patient.id : null);
    });
    
    return modal;
}

async function handlePatientSubmit(event, patientId = null) {
    const form = event.target;
    const formData = new FormData(form);
    const patientData = Object.fromEntries(formData);
    
    try {
        let response;
        if (patientId) {
            response = await api.updatePatient(patientId, patientData);
        } else {
            response = await api.createPatient(patientData);
        }
        
        if (response.success) {
            utils.showNotification(response.message, 'success');
            closeModal(form);
            await loadPatients();
        }
    } catch (error) {
        utils.showNotification(error.message, 'error');
    }
}

async function editPatient(id) {
    const patient = patients.find(p => p.id === id);
    if (patient) {
        const modal = createPatientModal(patient);
        document.body.appendChild(modal);
    }
}

async function deletePatient(id) {
    if (confirm('Bạn có chắc chắn muốn xóa bệnh nhân này?')) {
        try {
            const response = await api.deletePatient(id);
            if (response.success) {
                utils.showNotification(response.message, 'success');
                await loadPatients();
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

// CSS cho modal (chỉ thêm 1 lần)
if (!document.querySelector('#patient-modal-css')) {
    const modalCSS = `
        .modal {
            position: fixed;
            z-index: 1000;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0,0,0,0.5);
            display: flex;
            justify-content: center;
            align-items: center;
        }
        
        .modal-content {
            background: white;
            padding: 20px;
            border-radius: 8px;
            width: 90%;
            max-width: 500px;
            max-height: 90vh;
            overflow-y: auto;
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
        }
        
        .close {
            font-size: 28px;
            font-weight: bold;
            cursor: pointer;
        }
        
        .form-group {
            margin-bottom: 15px;
        }
        
        .form-group label {
            display: block;
            margin-bottom: 5px;
            font-weight: bold;
        }
        
        .form-group input,
        .form-group select {
            width: 100%;
            padding: 8px;
            border: 1px solid #ddd;
            border-radius: 4px;
            box-sizing: border-box;
        }
        
        .form-actions {
            display: flex;
            gap: 10px;
            justify-content: flex-end;
            margin-top: 20px;
        }
        
        .form-actions button {
            padding: 10px 20px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
        }
        
        .form-actions button[type="submit"] {
            background: #4CAF50;
            color: white;
        }
        
        .form-actions button[type="button"] {
            background: #f44336;
            color: white;
        }
    `;

    const styleElement = document.createElement('style');
    styleElement.id = 'patient-modal-css';
    styleElement.textContent = modalCSS;
    document.head.appendChild(styleElement);
}