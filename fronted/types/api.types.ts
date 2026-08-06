

// ============================================================================
// Core Entity Types
// ============================================================================

export interface Property {
    id: number;
    title: string;
    description: string;
    location: string;
    property_type: 'apartment' | 'commercial' | 'residential';
    vacancy: boolean;
    total_rent: number;
    created_at?: string;
    updated_at?: string;
}

export interface Unit {
    id: number;
    property_id: number;
    unit_name: string;
    unit_type: string;
    unit_price: number;
    vacancy: boolean;
    created_at?: string;
    updated_at?: string;
}

export interface Tenant {
    id: number;
    property_id: number;
    unit_id: number;
    tenant_name: string;
    payment_no1: string;
    payment_no2?: string;
    rent: number;
    balance?: number;
    created_at?: string;
    updated_at?: string;
}


export interface User {
    id: number;
    email: string;
    name?: string;
    created_at?: string;
}

// ============================================================================
// API Request Types
// ============================================================================

export interface LoginRequest {
    email: string;
    password: string;
}

export interface CreatePropertyRequest {
    title: string;
    description: string;
    location: string;
    property_type: 'apartment' | 'commercial' | 'residential';
    vacancy: boolean;
    total_rent: number;
}

export interface UpdatePropertyRequest extends Partial<CreatePropertyRequest> { }

export interface CreateUnitRequest {
    unit_name: string;
    unit_type: string;
    unit_price: number;
}

export interface CreateTenantRequest {
    tenant_name: string;
    payment_no1: string;
    payment_no2?: string;
    rent: number;
}

export interface UpdateTenantRequest {
    tenant_name?: string;
    payment_no1?: string;
    payment_no2?: string;
}

export interface ConfirmationMessageRequest {
    message: string;
}

// ============================================================================
// API Response Types
// ============================================================================

export interface Pagination {
    limit: number;
    page: number;
    total: number;
    total_pages: number;
}

export interface ApiResponse<T> {
    data: T;
    message?: string;
    success?: boolean;
    pagination?: Pagination;
}

export interface ApiError {
    error: string;
    message?: string;
    trace_id?: string;
    status?: number;
}

export interface LoginResponse {
    user?: User;
}

export interface PropertiesResponse {
    data: Property[];
}

export interface PropertyResponse {
    data: Property;
}

export interface UnitsResponse {
    data: Unit[];
}

export interface UnitResponse {
    data: Unit;
}

export interface TenantsResponse {
    data: Tenant[];
}

export interface TenantResponse {
    data: Tenant;
}

export interface ConfirmationMessageResponse {
    id: number;
    mpesa_code: string;
    amount: number;
    sender: string;
    phone: string;
    matched: boolean;
    tenant_id: number;
    new_balance: number;
    created_at: string;
}


export interface ProfileResponse {
    id: number;
    email: string;
    user?: User;
}

// ============================================================================
// Form State Types
// ============================================================================

export interface FormState<T> {
    data: T;
    loading: boolean;
    error: string | null;
    success: boolean;
}

export type FormMode = 'create' | 'edit';

// ============================================================================
// UI State Types
// ============================================================================

export interface LoadingState {
    isLoading: boolean;
    message?: string;
}

export interface ErrorState {
    hasError: boolean;
    message: string;
    details?: string;
}

export interface SuccessState {
    isSuccess: boolean;
    message: string;
}
