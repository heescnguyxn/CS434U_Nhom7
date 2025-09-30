// API functions for appointment management
if (typeof api !== 'undefined') {
  // Extend existing API object
  api.getAppointments = async function() {
    return this.request('/appointments');
  };
  
  api.updateAppointment = async function(id, data) {
    return this.request(`/appointments/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  };
  
  api.deleteAppointment = async function(id) {
    return this.request(`/appointments/${id}`, {
      method: 'DELETE'
    });
  };
}