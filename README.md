# Luxury Property Showcase Website

A premium real estate platform built with modern web technologies, offering an immersive and sophisticated property browsing experience for luxury real estate.

## ✨ Features

### 🏡 Property Management
- **Advanced Property Search**: Filter by price, location, property type, amenities, and more
- **Interactive Maps**: Google Maps and Mapbox integration for property locations
- **High-Quality Galleries**: Optimized image viewing with zoom and lightbox functionality
- **Virtual Tours**: Immersive 360° property experiences
- **Neighborhood Insights**: Local amenities, schools, and market data

### 🎨 User Experience
- **Premium Design**: Luxury-focused UI with smooth animations
- **Responsive Layout**: Optimized for all devices and screen sizes
- **Dark/Light Themes**: Customizable viewing preferences
- **Progressive Loading**: Fast image loading with optimization
- **Accessibility**: WCAG compliant with full keyboard navigation

### 🔐 Authentication & Security
- **Multi-Provider Auth**: Google, LinkedIn, and credential-based login
- **Role-Based Access**: Different permissions for buyers, agents, and admins
- **Secure Sessions**: NextAuth.js powered authentication
- **Data Protection**: Enterprise-grade security measures

### 📊 Analytics & Insights
- **Property Analytics**: Market trends and pricing insights
- **User Behavior**: Advanced tracking and optimization
- **Lead Management**: CRM integration for agents
- **Performance Monitoring**: Real-time application monitoring

## 🚀 Tech Stack

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS 4** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and interactions
- **Radix UI** - Accessible component primitives

### Backend & Database
- **Next.js API Routes** - Serverless backend functions
- **Prisma ORM** - Type-safe database access
- **PostgreSQL** - Primary database
- **NextAuth.js** - Authentication solution

### Maps & Location
- **Google Maps API** - Primary mapping service
- **Mapbox GL** - Alternative mapping solution
- **Geocoding** - Address and location services

### Development Tools
- **ESLint** - Code linting and quality
- **TypeScript** - Static type checking
- **React Hook Form** - Performant form handling
- **Zod** - Schema validation

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- PostgreSQL database

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd luxury-property-showcase-website
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment Setup**
Create a `.env.local` file in the root directory:
```env
# Authentication
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key

# OAuth Providers
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Maps
GOOGLE_MAPS_API_KEY=your-google-maps-key
MAPBOX_ACCESS_TOKEN=your-mapbox-token

# Database
DATABASE_URL=postgresql://username:password@localhost:5432/luxury_properties

# Image Storage
CLOUDINARY_CLOUD_NAME=your-cloudinary-name
CLOUDINARY_API_KEY=your-cloudinary-key
CLOUDINARY_API_SECRET=your-cloudinary-secret
```

4. **Database Setup**
```bash
npx prisma generate
npx prisma db push
```

5. **Run the development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Authentication pages
│   ├── properties/        # Property listing pages
│   ├── api/               # API routes
│   └── layout.tsx         # Root layout
├── components/            # Reusable components
│   ├── ui/               # Base UI components
│   ├── forms/            # Form components
│   ├── maps/             # Map components
│   └── property/         # Property-specific components
├── lib/                  # Utilities and configurations
├── hooks/                # Custom React hooks
├── types/                # TypeScript definitions
└── styles/               # Global styles
```

## 🎯 Key Components

### Property Search
- Advanced filtering with real-time results
- Map-based property discovery
- Saved searches and alerts
- Price range and feature filtering

### Property Details
- Comprehensive property information
- High-resolution image galleries
- Interactive floor plans
- Neighborhood data and insights
- Contact forms and lead capture

### User Dashboard
- Saved properties and searches
- Inquiry history and status
- Personal preferences and settings
- Market insights and recommendations

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Manual Deployment
```bash
npm run build
npm start
```

## 🧪 Testing

Run the test suite:
```bash
npm run test        # Unit tests
npm run test:e2e    # End-to-end tests
npm run test:watch  # Watch mode
```

## 📈 Performance

- **Core Web Vitals**: Optimized for excellent performance scores
- **Image Optimization**: Next.js Image component with responsive loading
- **Code Splitting**: Automatic route-based code splitting
- **Caching Strategy**: Intelligent caching for static and dynamic content

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is proprietary and confidential. All rights reserved.

## 🔗 Links

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Prisma Documentation](https://www.prisma.io/docs)
- [NextAuth.js](https://next-auth.js.org)

## 📞 Support

For support and questions, please contact the development team or create an issue in the repository.
