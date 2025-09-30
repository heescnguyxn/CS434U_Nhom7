// Script cho trang đặt lịch hẹn
document.addEventListener('DOMContentLoaded', function() {
    const appointmentForm = document.querySelector('.form-box');
    
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const appointmentData = {
                patientName: formData.get('patientName') || this.querySelector('input[placeholder*="tên"]')?.value,
                phone: formData.get('phone') || this.querySelector('input[type="tel"]')?.value,
                email: formData.get('email') || this.querySelector('input[type="email"]')?.value,
                service: formData.get('service') || this.querySelector('select')?.value,
                date: formData.get('date') || this.querySelector('input[type="date"]')?.value,
                time: formData.get('time') || this.querySelector('input[type="time"]')?.value,
                notes: formData.get('notes') || this.querySelector('textarea')?.value
            };
            
            // Validation
            if (!appointmentData.patientName || !appointmentData.phone || !appointmentData.service || !appointmentData.date || !appointmentData.time) {
                utils.showNotification('Vui lòng điền đầy đủ thông tin bắt buộc!', 'error');
                return;
            }
            
            try {
                const response = await api.createAppointment(appointmentData);
                
                if (response.success) {
                    utils.showNotification('Đặt lịch hẹn thành công! Chúng tôi sẽ liên hệ với bạn sớm.', 'success');
                    this.reset(); // Reset form
                }
            } catch (error) {
                utils.showNotification(error.message || 'Đặt lịch hẹn thất bại!', 'error');
            }
        });
        
        // Set ngày tối thiểu là hôm nay
        const dateInput = appointmentForm.querySelector('input[type="date"]');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.min = today;
        }
    }
});
