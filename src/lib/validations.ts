import { z } from "zod"

// Property-related schemas
export const PropertyTypeSchema = z.enum([
  "HOUSE",
  "APARTMENT",
  "CONDO",
  "TOWNHOUSE",
  "VILLA",
  "PENTHOUSE",
  "LOFT",
  "COMMERCIAL",
])

export const PropertyStatusSchema = z.enum([
  "ACTIVE",
  "PENDING",
  "SOLD",
  "OFF_MARKET",
  "COMING_SOON",
])

export const PropertySchema = z.object({
  id: z.string(),
  title: z.string().min(1, "Title is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  price: z.number().min(0, "Price must be positive"),
  type: PropertyTypeSchema,
  status: PropertyStatusSchema,
  bedrooms: z.number().min(0),
  bathrooms: z.number().min(0),
  squareFootage: z.number().min(0),
  lotSize: z.number().optional(),
  yearBuilt: z.number().min(1800).max(new Date().getFullYear() + 2),
  address: z.object({
    street: z.string().min(1, "Street address is required"),
    city: z.string().min(1, "City is required"),
    state: z.string().min(2, "State is required"),
    zipCode: z.string().min(5, "ZIP code is required"),
    country: z.string().default("US"),
  }),
  location: z.object({
    latitude: z.number().min(-90).max(90),
    longitude: z.number().min(-180).max(180),
  }),
  features: z.array(z.string()),
  images: z.array(z.string().url()),
  agentId: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
})

export const PropertySearchSchema = z.object({
  query: z.string().optional(),
  type: PropertyTypeSchema.optional(),
  status: PropertyStatusSchema.optional(),
  minPrice: z.number().min(0).optional(),
  maxPrice: z.number().min(0).optional(),
  bedrooms: z.number().min(0).optional(),
  bathrooms: z.number().min(0).optional(),
  minSquareFootage: z.number().min(0).optional(),
  maxSquareFootage: z.number().min(0).optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zipCode: z.string().optional(),
  features: z.array(z.string()).optional(),
  sortBy: z.enum(["price", "created", "updated", "size"]).default("created"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
  page: z.number().min(1).default(1),
  limit: z.number().min(1).max(100).default(20),
})

// User-related schemas
export const UserRoleSchema = z.enum(["BUYER", "AGENT", "ADMIN"])

export const UserSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string().min(1, "Name is required"),
  role: UserRoleSchema,
  phone: z.string().optional(),
  avatar: z.string().url().optional(),
  preferences: z.object({
    theme: z.enum(["light", "dark"]).default("light"),
    notifications: z.boolean().default(true),
    newsletter: z.boolean().default(false),
  }).optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
})

export const SignUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
  role: UserRoleSchema.default("BUYER"),
  phone: z.string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

export const SignInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
  remember: z.boolean().default(false),
})

// Contact and inquiry schemas
export const ContactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
  propertyId: z.string().optional(),
  inquiryType: z.enum(["VIEWING", "INFO", "OFFER", "GENERAL"]).default("GENERAL"),
})

export const SavedSearchSchema = z.object({
  id: z.string(),
  userId: z.string(),
  name: z.string().min(1, "Search name is required"),
  criteria: PropertySearchSchema,
  notifications: z.boolean().default(true),
  createdAt: z.date(),
  updatedAt: z.date(),
})

// API response schemas
export const ApiResponseSchema = z.object({
  success: z.boolean(),
  message: z.string().optional(),
  data: z.unknown().optional(),
  error: z.string().optional(),
})

export const PaginatedResponseSchema = z.object({
  data: z.array(z.unknown()),
  pagination: z.object({
    page: z.number(),
    limit: z.number(),
    total: z.number(),
    pages: z.number(),
  }),
})

// Type exports
export type Property = z.infer<typeof PropertySchema>
export type PropertySearch = z.infer<typeof PropertySearchSchema>
export type PropertyType = z.infer<typeof PropertyTypeSchema>
export type PropertyStatus = z.infer<typeof PropertyStatusSchema>
export type User = z.infer<typeof UserSchema>
export type UserRole = z.infer<typeof UserRoleSchema>
export type SignUp = z.infer<typeof SignUpSchema>
export type SignIn = z.infer<typeof SignInSchema>
export type Contact = z.infer<typeof ContactSchema>
export type SavedSearch = z.infer<typeof SavedSearchSchema>
export type ApiResponse = z.infer<typeof ApiResponseSchema>
export type PaginatedResponse = z.infer<typeof PaginatedResponseSchema>
