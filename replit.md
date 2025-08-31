# Vive Health DME B2B Platform

## Overview

Vive Health is a B2B e-commerce platform designed for Durable Medical Equipment (DME) partners. The application serves as a comprehensive medical supply marketplace that enables healthcare professionals and DME businesses to browse categories, purchase products, access resources, and utilize retail solutions. The platform focuses on providing a clean, professional interface optimized for B2B transactions with features like product catalogs, sales promotions, warehouse deals, and partner resources.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React + TypeScript**: Component-based SPA using React 18 with TypeScript for type safety
- **Tailwind CSS + shadcn/ui**: Utility-first CSS framework with pre-built component library for consistent, professional UI
- **Wouter**: Lightweight client-side routing solution for navigation
- **TanStack Query**: Server state management for API data fetching, caching, and synchronization
- **Vite**: Modern build tool providing fast development server and optimized production builds

### Backend Architecture  
- **Express.js**: RESTful API server handling business logic and data operations
- **TypeScript**: Full-stack type safety with shared types between client and server
- **Memory Storage**: In-memory data storage with abstracted storage interface for easy database migration
- **Middleware Stack**: Request logging, JSON parsing, and error handling middleware

### Data Layer
- **Drizzle ORM**: Type-safe database toolkit configured for PostgreSQL
- **Shared Schema**: Centralized database schema definitions shared between frontend and backend
- **Database Models**: Users, categories, products, resources, and retail solutions with proper relationships

### Component Architecture
- **Modular Components**: Reusable UI components for different sections (hero, categories, products, etc.)
- **Loading States**: Skeleton components for better user experience during data fetching  
- **Responsive Design**: Mobile-first approach with responsive layouts across all components
- **Accessibility**: Semantic HTML and ARIA attributes throughout the component tree

### API Design
- **RESTful Endpoints**: Clean resource-based API structure
- **Product Management**: Multiple product endpoints for different views (best sellers, new products, featured)
- **Category System**: Hierarchical product categorization for easy browsing
- **Resource Management**: Content management for DME partner resources and retail solutions

### Development Workflow
- **TypeScript Configuration**: Shared tsconfig with path aliases for clean imports
- **Build Process**: Separate client and server builds with ESBuild for production optimization
- **Development Server**: Hot module replacement and runtime error overlay for developer experience
- **Database Migrations**: Drizzle-kit integration for schema management and migrations

## External Dependencies

### UI Framework
- **@radix-ui/react-***: Unstyled, accessible UI primitives for complex components
- **shadcn/ui**: Pre-styled component library built on Radix UI primitives
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for consistent iconography

### Data Management
- **TanStack React Query**: Server state management and caching
- **Drizzle ORM**: Type-safe database operations
- **@neondatabase/serverless**: PostgreSQL database driver for serverless environments

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Static type checking
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Autoprefixer

### Form Handling
- **React Hook Form**: Form state management
- **@hookform/resolvers**: Form validation resolvers
- **Zod**: Schema validation (via drizzle-zod integration)

### Styling
- **class-variance-authority**: Utility for creating component variants
- **clsx**: Utility for conditional CSS classes
- **tailwind-merge**: Utility for merging Tailwind CSS classes

### Additional Libraries
- **date-fns**: Date manipulation utilities
- **embla-carousel-react**: Carousel/slider components
- **cmdk**: Command palette and search interfaces