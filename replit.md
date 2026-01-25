# Brilliant Kids - Kindergarten Website

## Overview

This is a marketing website for "Brilliant Kids", a kindergarten located in Astana, Kazakhstan. The application is a full-stack TypeScript project featuring a React frontend with a contact inquiry form that submits to an Express backend, which stores data in a PostgreSQL database. The site is primarily in Russian and showcases the kindergarten through pages for Home, About, Gallery, and Contact.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **Styling**: Tailwind CSS with shadcn/ui component library
- **State Management**: TanStack React Query for server state
- **Forms**: React Hook Form with Zod validation
- **Animations**: Framer Motion for page transitions and scroll effects
- **Build Tool**: Vite

The frontend follows a component-based architecture with:
- Pages located in `client/src/pages/`
- Reusable components in `client/src/components/`
- UI primitives from shadcn/ui in `client/src/components/ui/`
- Custom hooks in `client/src/hooks/`

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM
- **Database**: PostgreSQL
- **API Design**: Type-safe API routes defined in `shared/routes.ts` with Zod schemas

The backend follows a simple layered architecture:
- `server/routes.ts` - API endpoint definitions
- `server/storage.ts` - Data access layer (repository pattern)
- `server/db.ts` - Database connection configuration

### Shared Code
The `shared/` directory contains code used by both frontend and backend:
- `schema.ts` - Drizzle database schema definitions and Zod validation schemas
- `routes.ts` - API route definitions with input/output types

### Build System
- Development: Vite dev server with HMR for frontend, tsx for backend
- Production: Vite builds frontend to `dist/public`, esbuild bundles server to `dist/index.cjs`
- Database migrations: Drizzle Kit with `db:push` command

## External Dependencies

### Database
- **PostgreSQL**: Primary data store, connection via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database queries and schema management

### UI Component Libraries
- **shadcn/ui**: Pre-built accessible components based on Radix UI primitives
- **Radix UI**: Low-level UI primitives for dialogs, menus, tooltips, etc.
- **Embla Carousel**: Touch-friendly image carousel for the gallery

### Third-Party Services
- **Google Fonts**: Architects Daughter and DM Sans typefaces (loaded via CDN)
- **2GIS**: External map link for location (linked, not embedded)

### Key NPM Packages
- `@tanstack/react-query` - Server state management
- `framer-motion` - Animation library
- `zod` - Runtime type validation
- `react-hook-form` - Form state management
- `drizzle-zod` - Generate Zod schemas from Drizzle tables