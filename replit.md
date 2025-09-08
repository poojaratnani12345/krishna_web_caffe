# Krishna Caffe - Coffee Shop Management System

## Overview

Krishna Caffe is a modern full-stack web application for a coffee shop business. The application provides a comprehensive digital experience for customers to browse the menu, make reservations, and stay connected with the business. Built with a focus on user experience and business functionality, it features a responsive design with both light and dark themes, real-time interactions, and a complete booking management system.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing with multiple pages (Home, Menu, Booking, About, Contact)
- **UI Components**: Radix UI primitives with shadcn/ui component library providing accessible, customizable components
- **Styling**: Tailwind CSS with custom design system featuring coffee-themed color palette and CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Animations**: Framer Motion for smooth page transitions and interactive animations

### Backend Architecture
- **Runtime**: Node.js with Express.js framework providing RESTful API endpoints
- **Language**: TypeScript throughout the entire stack for consistency and type safety
- **API Design**: RESTful endpoints for menu items, bookings, newsletter subscriptions, and reviews
- **Validation**: Zod schemas shared between frontend and backend for consistent data validation
- **Development**: Hot module replacement with Vite for fast development cycles

### Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Database Provider**: Neon Database (serverless PostgreSQL) for cloud-hosted data storage
- **Development Fallback**: In-memory storage implementation for development and testing scenarios

### Authentication and Authorization
- **Current Implementation**: Basic session-based structure with user schema defined
- **Session Storage**: PostgreSQL-backed session store using connect-pg-simple
- **Security**: Prepared for future authentication implementation with user management endpoints

### Component Organization
- **Layout Components**: Reusable navigation, footer, and page layout structures
- **Page Components**: Dedicated components for each route with specific functionality
- **UI Components**: Comprehensive component library with form controls, dialogs, and interactive elements
- **Feature Components**: Specialized components for bookings, menu display, reviews carousel, and newsletter subscription

## External Dependencies

### Database and ORM
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect
- **Neon Database**: Serverless PostgreSQL database hosting
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### UI and Styling
- **Radix UI**: Comprehensive set of accessible UI primitives including dialogs, forms, navigation
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing
- **Framer Motion**: Animation library for smooth transitions and interactions
- **Lucide React**: Modern icon library with consistent design

### Development Tools
- **Vite**: Fast build tool and development server with React plugin
- **ESBuild**: Fast JavaScript bundler for production builds
- **TypeScript**: Static type checking across the entire application
- **Replit Integration**: Development environment integration with cartographer and error overlay plugins

### Form and Validation
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: TypeScript-first schema validation library
- **@hookform/resolvers**: Integration between React Hook Form and Zod validation

### Data Fetching
- **TanStack Query**: Powerful data synchronization for server state management
- **Native Fetch API**: HTTP client for API communications with credential handling

### Utility Libraries
- **date-fns**: Modern date utility library for date formatting and manipulation
- **clsx & tailwind-merge**: Utility functions for conditional and merged CSS classes
- **class-variance-authority**: Type-safe variant API for component styling