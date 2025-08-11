# Luxury Property Showcase Website - Copilot Instructions

## Project Overview
A high-end real estate platform built with Next.js 15, TypeScript, and Tailwind CSS. This platform showcases luxury properties with immersive experiences, advanced search capabilities, and premium user interactions.

## Tech Stack & Architecture

### Frontend
- **Next.js 15** (App Router, SSR/SSG, TypeScript)
- **React 19** with modern hooks and patterns
- **Tailwind CSS 4** for responsive, utility-first styling
- **Framer Motion** for premium animations
- **Radix UI** for accessible, customizable components

### Maps & Location
- **Google Maps API** (primary) & **Mapbox GL** (alternative)
- `@googlemaps/js-api-loader` and `react-map-gl`
- Interactive property locations, neighborhood insights

### Authentication & Security
- **NextAuth.js** for authentication
- Support for OAuth (Google, LinkedIn) and credentials
- Prisma adapter for user management

### Form Handling & Validation
- **React Hook Form** for performance
- **Zod** for TypeScript-first schema validation
- **@hookform/resolvers** for integration

### UI Components & Styling
- **Lucide React** for consistent iconography
- **Class Variance Authority** for component variants
- **clsx** and **tailwind-merge** for conditional styling

## Development Guidelines

### Code Style & Patterns
1. **TypeScript First**: Use strict typing, interfaces, and type guards
2. **Component Structure**: Functional components with proper prop typing
3. **Custom Hooks**: Extract complex logic into reusable hooks
4. **Error Boundaries**: Implement for production resilience
5. **Performance**: Use React.memo, useMemo, useCallback strategically

### File Structure
```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth route group
│   ├── properties/        # Property pages
│   └── layout.tsx         # Root layout
├── components/            # Reusable UI components
│   ├── ui/               # Base UI components
│   ├── forms/            # Form components
│   ├── maps/             # Map-related components
│   └── property/         # Property-specific components
├── lib/                  # Utilities and configurations
│   ├── auth.ts           # NextAuth configuration
│   ├── db.ts             # Database connection
│   ├── utils.ts          # General utilities
│   └── validations.ts    # Zod schemas
├── hooks/                # Custom React hooks
├── types/                # TypeScript type definitions
└── styles/               # Global styles and Tailwind config
```

### Component Development
1. **Base Components**: Start with Radix UI primitives
2. **Composition**: Build complex components from simple ones
3. **Accessibility**: Follow WCAG guidelines, use semantic HTML
4. **Responsive Design**: Mobile-first approach with Tailwind breakpoints
5. **Animation**: Use Framer Motion for micro-interactions and page transitions

### State Management
- **React State**: useState, useReducer for component state
- **Server State**: React Query/SWR for data fetching
- **Global State**: Context API or Zustand for app-wide state
- **Form State**: React Hook Form for all forms

### API & Data
- **API Routes**: Use Next.js API routes for backend logic
- **Database**: Prisma ORM with PostgreSQL/MongoDB
- **Validation**: Zod schemas for API request/response validation
- **Error Handling**: Consistent error response format

### Security & Performance
- **Authentication**: Implement proper session management
- **Authorization**: Role-based access control
- **Image Optimization**: Next.js Image component with proper sizing
- **SEO**: Meta tags, Open Graph, structured data
- **Performance**: Core Web Vitals optimization

## Key Features to Implement

### 1. Property Listings & Search
- Advanced filtering (price, location, features, type)
- Interactive map integration
- High-quality image galleries with zoom
- Virtual tour integration
- Saved searches and favorites

### 2. User Experience
- Smooth page transitions and loading states
- Progressive image loading
- Infinite scroll for property lists
- Mobile-optimized touch interactions
- Dark/light theme support

### 3. Property Details
- Comprehensive property information
- Interactive floor plans
- Neighborhood insights and amenities
- Contact forms and inquiry handling
- Social sharing capabilities

### 4. Admin/Agent Features
- Property management dashboard
- Lead tracking and CRM integration
- Analytics and reporting
- Content management system

## Environment Variables Required
```
NEXTAUTH_URL=
NEXTAUTH_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GOOGLE_MAPS_API_KEY=
MAPBOX_ACCESS_TOKEN=
DATABASE_URL=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

## Testing Strategy
- **Unit Tests**: Jest + React Testing Library
- **Integration Tests**: API route testing
- **E2E Tests**: Playwright for critical user flows
- **Visual Regression**: Storybook + Chromatic

## Deployment & DevOps
- **Platform**: Vercel (recommended) or AWS
- **Database**: PostgreSQL on Vercel/AWS RDS
- **CDN**: Cloudinary for images, Vercel for static assets
- **Monitoring**: Error tracking and performance monitoring

## Best Practices
1. Follow Next.js 15 App Router conventions
2. Use TypeScript strict mode
3. Implement proper loading and error states
4. Optimize for Core Web Vitals
5. Ensure mobile responsiveness
6. Follow accessibility guidelines
7. Use semantic commit messages
8. Document complex business logic

## Development Workflow
1. Feature branches from main
2. Component-driven development
3. Test-driven development where applicable
4. Code review process
5. Continuous integration/deployment

Remember: This is a luxury platform - prioritize premium user experience, smooth animations, and polished interactions throughout the development process.
