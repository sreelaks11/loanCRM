
import axiosService from '../API/axiosService'

// ================= AUTH =================

export const loginAPI = (data) =>
    axiosService('POST', '/auth/login', data)

export const registerAPI = (data) =>
    axiosService('POST', '/auth/register', data)


// ================= ADMIN DASHBOARD =================

export const getDashboardStatsAPI = () =>
    axiosService('GET', '/dashboard/stats')


// ================= LEADS =================

export const createLeadAPI = (data) =>
    axiosService('POST', '/leads', data)

export const getAllLeadsAPI = () =>
    axiosService('GET', '/leads')

export const assignLeadAPI = (id, data) =>
    axiosService('PUT', `/leads/assign/${id}`, data)

export const deleteLeadAPI = (id) =>
    axiosService('DELETE', `/leads/${id}`)

export const distributeLeadsAPI = () =>
    axiosService('POST', '/leads/distribute')

export const bulkUploadLeadsAPI = (formData) =>
    axiosService('POST', '/leads/bulk-upload', formData)

export const getMyLeadsAPI = () =>
    axiosService('GET', '/leads/my-leads')

export const updateLeadStatusAPI = (id, data) =>
    axiosService('PUT', `/leads/update-status/${id}`, data)


// ================= EMPLOYEES =================

export const getEmployeesAPI = () =>
    axiosService('GET', '/employees')

export const getAllUsersAPI = () =>
    axiosService('GET', '/users')

export const createEmployeeAPI = (data) =>
    axiosService('POST', '/employees', data)

export const updateEmployeeAPI = (id, data) =>
    axiosService('PUT', `/employees/${id}`, data)

export const toggleEmployeeStatusAPI = (id) =>
    axiosService('PUT', `/employees/toggle-status/${id}`)

export const updateDailyTargetAPI = (id, data) =>
    axiosService('PUT', `/employees/target/${id}`, data)


// ================= CALLS =================

export const recordCallAPI = (data) =>
    axiosService('POST', '/calls/record', data)

export const getDailyPerformanceAPI = () =>
    axiosService('GET', '/calls/performance')

export const getCallHistoryAPI = () =>
    axiosService('GET', '/calls/history')

export const getMyCallsAPI = () =>
    axiosService('GET', '/calls/history')

export const getAllStaffPerformanceAPI = () =>
    axiosService('GET', '/calls/admin/performance')


// ================= FOLLOW UPS =================

export const getFollowUpsAPI = () =>
    axiosService('GET', '/followups')

export const getUpcomingFollowUpsAPI = () =>
    axiosService('GET', '/followups/upcoming')


// ================= DOCUMENTS =================

export const uploadDocumentAPI = (formData) =>
    axiosService('POST', '/documents/upload', formData)

export const getDocumentsAPI = () =>
    axiosService('GET', '/documents')

export const verifyDocumentAPI = (id, data) =>
    axiosService('PUT', `/documents/verify/${id}`, data)


// ================= BANKS =================

export const createBankAPI = (data) =>
    axiosService('POST', '/banks', data)

export const getBanksAPI = () =>
    axiosService('GET', '/banks')

export const addLoanSchemeAPI = (id, data) =>
    axiosService('POST', `/banks/${id}/schemes`, data)

export const toggleBankStatusAPI = (id) =>
    axiosService('PUT', `/banks/${id}/toggle-status`)


// ================= LOANS =================

export const createLoanAPI = (data) =>
    axiosService('POST', '/loans', data)

export const getLoansAPI = () =>
    axiosService('GET', '/loans')

export const getMyLoansAPI = () =>
    axiosService('GET', '/loans/my-loans')

export const updateLoanStatusAPI = (id, data) =>
    axiosService('PUT', `/loans/${id}`, data)


// ================= REPORTS =================

export const getReportsAPI = () =>
    axiosService('GET', '/reports/performance')
