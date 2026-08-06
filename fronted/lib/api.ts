import axios from 'axios'

const API = axios.create({
  baseURL: '/api/v1',
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
})


// Add a response interceptor for 401 handling and trace IDs
API.interceptors.response.use(
  (response) => response,
  (error) => {
    // Global 401 Unauthorized handling
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }

    const requestId = error.response?.headers['x-request-id'] || error.response?.data?.trace_id;
    if (requestId) {
      error.traceId = requestId;
    }
    return Promise.reject(error);
  }
)

export const getErrorMessage = (error: any): string => {
  if (typeof error === 'string') return error;
  return error.response?.data?.error || error.response?.data?.message || error.message || 'An unexpected error occurred';
}

export default API

/**
 * AUTHENTICATION
 */
export const postLogin = (payload: { email: string; password: string }) =>
  API.post('/login', payload)

export const postRegister = (payload: any) =>
  API.post('/go', payload)

export const getProfile = () =>
  API.get('/profile')

export const updateProfile = (payload: { full_name?: string; phone?: string }) =>
  API.patch('/profile', payload)

/**
 * PROPERTIES
 */
export const getProperties = () =>
  API.get('/properties')

export const postProperty = (payload: {
  title: string;
  description: string;
  location: string;
  property_type: string;
  total_rent: number
}) => API.post('/properties', payload)

export const getProperty = (id: string | number) =>
  API.get(`/properties/${id}`)

export const updateProperty = (id: number, payload: any) =>
  API.patch(`/properties/${id}`, payload)

/**
 * UNITS
 */
export const getUnits = (propertyId: string | number) =>
  API.get(`/properties/${propertyId}/units`)

export const postUnit = (propertyId: string | number, payload: {
  unit_name: string;
  unit_type: string;
  unit_price: number
}) => API.post(`/properties/${propertyId}/units`, payload)

/**
 * TENANTS
 */
export const getPropertyTenants = (propertyId: string | number) =>
  API.get(`/properties/${propertyId}/tenants`)

export const postTenant = (unitId: string | number, payload: {
  tenant_name: string;
  payment_no1: string;
  payment_no2?: string;
  rent: number
}) => API.post(`/units/${unitId}/tenants`, payload)

export const getTenant = (propertyId: string | number, tenantId: string | number) =>
  API.get(`/properties/${propertyId}/tenants/${tenantId}`)

export const updateTenant = (propertyId: string | number, tenantId: number, payload: any) =>
  API.patch(`/properties/${propertyId}/tenants/${tenantId}`, payload)

export const deleteTenant = (propertyId: string | number, tenantId: number) =>
  API.delete(`/properties/${propertyId}/tenants/${tenantId}`)

/**
 * MPESA CONFIGURATION
 */
export const postPaybill = (payload: { paybill: string; account_number: string }) =>
  API.post('/paybill', payload)

export const postTill = (payload: { till_number: string }) =>
  API.post('/till', payload)

/**
 * PAYMENTS
 */
export const postConfirmationMessage = (payload: { message: string }) =>
  API.post('/confirmation-message', payload)

