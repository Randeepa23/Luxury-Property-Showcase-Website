// Property types
export interface Property {
  id: string
  title: string
  description: string
  price: number
  type: PropertyType
  status: PropertyStatus
  bedrooms: number
  bathrooms: number
  squareFootage: number
  lotSize?: number
  yearBuilt: number
  address: Address
  location: Coordinates
  features: string[]
  images: string[]
  agentId: string
  agent?: Agent
  createdAt: Date
  updatedAt: Date
}

export type PropertyType = 
  | "HOUSE"
  | "APARTMENT" 
  | "CONDO"
  | "TOWNHOUSE"
  | "VILLA"
  | "PENTHOUSE"
  | "LOFT"
  | "COMMERCIAL"

export type PropertyStatus = 
  | "ACTIVE"
  | "PENDING"
  | "SOLD"
  | "OFF_MARKET"
  | "COMING_SOON"

export interface Address {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface Coordinates {
  latitude: number
  longitude: number
}

// User types
export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  phone?: string
  avatar?: string
  preferences?: UserPreferences
  createdAt: Date
  updatedAt: Date
}

export type UserRole = "BUYER" | "AGENT" | "ADMIN"

export interface UserPreferences {
  theme: "light" | "dark"
  notifications: boolean
  newsletter: boolean
}

export interface Agent extends User {
  role: "AGENT"
  license: string
  agency: string
  bio?: string
  specialties: string[]
  properties: Property[]
}

// Search and filter types
export interface PropertySearchParams {
  query?: string
  type?: PropertyType
  status?: PropertyStatus
  minPrice?: number
  maxPrice?: number
  bedrooms?: number
  bathrooms?: number
  minSquareFootage?: number
  maxSquareFootage?: number
  city?: string
  state?: string
  zipCode?: string
  features?: string[]
  sortBy?: "price" | "created" | "updated" | "size"
  sortOrder?: "asc" | "desc"
  page?: number
  limit?: number
}

export interface SearchFilters {
  priceRange: [number, number]
  propertyTypes: PropertyType[]
  bedrooms: number
  bathrooms: number
  features: string[]
  location: {
    bounds?: {
      north: number
      south: number
      east: number
      west: number
    }
    center?: Coordinates
    radius?: number
  }
}

// API types
export interface ApiResponse<T = unknown> {
  success: boolean
  message?: string
  data?: T
  error?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

// Form types
export interface ContactForm {
  name: string
  email: string
  phone?: string
  message: string
  propertyId?: string
  inquiryType: "VIEWING" | "INFO" | "OFFER" | "GENERAL"
}

export interface SavedSearch {
  id: string
  userId: string
  name: string
  criteria: PropertySearchParams
  notifications: boolean
  createdAt: Date
  updatedAt: Date
}

// Map types
export interface MapProperty {
  id: string
  title: string
  price: number
  type: PropertyType
  status: PropertyStatus
  location: Coordinates
  images: string[]
}

export interface MapViewport {
  latitude: number
  longitude: number
  zoom: number
}

// Component prop types
export interface PropertyCardProps {
  property: Property
  variant?: "default" | "compact" | "featured"
  showSaveButton?: boolean
  showContactButton?: boolean
}

export interface PropertyFiltersProps {
  filters: SearchFilters
  onFiltersChange: (filters: SearchFilters) => void
  priceRange: [number, number]
  availableFeatures: string[]
}

export interface MapComponentProps {
  properties: MapProperty[]
  viewport: MapViewport
  onViewportChange: (viewport: MapViewport) => void
  selectedProperty?: string
  onPropertySelect: (propertyId: string) => void
}

// Utility types
export type WithRequired<T, K extends keyof T> = T & { [P in K]-?: T[P] }
export type WithOptional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
}

// Database types (for Prisma)
export interface PropertyCreateInput {
  title: string
  description: string
  price: number
  type: PropertyType
  bedrooms: number
  bathrooms: number
  squareFootage: number
  lotSize?: number
  yearBuilt: number
  address: Address
  location: Coordinates
  features: string[]
  images: string[]
  agentId: string
}

export interface PropertyUpdateInput extends Partial<PropertyCreateInput> {
  status?: PropertyStatus
}

// Error types
export class PropertyNotFoundError extends Error {
  constructor(id: string) {
    super(`Property with id ${id} not found`)
    this.name = "PropertyNotFoundError"
  }
}

export class UnauthorizedError extends Error {
  constructor(message = "Unauthorized access") {
    super(message)
    this.name = "UnauthorizedError"
  }
}

export class ValidationError extends Error {
  constructor(message: string, public field?: string) {
    super(message)
    this.name = "ValidationError"
  }
}
