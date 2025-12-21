# annabanAI

## Overview

annabanAI is an intelligent AI chat assistant application built as a full-stack TypeScript project. The application provides a conversational interface inspired by modern AI platforms like ChatGPT and Claude, featuring conversation management, message history, model selection, and a polished dark/light theme UI.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack React Query for server state and data fetching
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **Build Tool**: Vite with React plugin

The frontend follows a component-based architecture with:
- Reusable UI components in `client/src/components/ui/`
- Feature-specific components in `client/src/components/`
- Page components in `client/src/pages/`
- Custom hooks in `client/src/hooks/`

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ES modules
- **API Style**: RESTful JSON API under `/api` prefix
- **Development**: Hot module replacement via Vite middleware integration

The server uses a clean separation between:
- Route definitions in `server/routes.ts`
- Data storage abstraction in `server/storage.ts`
- Vite/static file handling in `server/vite.ts`

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Defined in `shared/schema.ts` using Drizzle's table builders
- **Validation**: Zod schemas generated from Drizzle schemas via drizzle-zod
- **Current Implementation**: In-memory storage (MemStorage class) with interface ready for database migration

Database schema includes:
- `users` - User authentication (id, username, password)
- `conversations` - Chat conversations (id, title, timestamps)
- `messages` - Individual messages (id, conversationId, role, content, timestamp)

### Shared Code
The `shared/` directory contains code used by both frontend and backend:
- Database schema definitions
- TypeScript types for entities
- Zod validation schemas

### Design System
The application follows a custom design system documented in `design_guidelines.md`:
- Dark mode primary with light mode support
- AI-focused color palette with blues and teals
- Inter font for UI, JetBrains Mono for code
- Modern border radius and spacing conventions

## External Dependencies

### Database
- **PostgreSQL**: Primary database (via `@neondatabase/serverless` for Neon PostgreSQL)
- **Drizzle Kit**: Database migrations and schema push (`npm run db:push`)
- Requires `DATABASE_URL` environment variable

### UI Libraries
- **Radix UI**: Accessible component primitives (dialogs, dropdowns, tooltips, etc.)
- **Lucide React**: Icon library
- **class-variance-authority**: Component variant management
- **Tailwind CSS**: Utility-first styling

### Data & Forms
- **TanStack React Query**: Server state management and caching
- **React Hook Form**: Form handling with `@hookform/resolvers`
- **Zod**: Schema validation

### Build & Development
- **Vite**: Frontend bundler with HMR
- **esbuild**: Server bundling for production
- **TypeScript**: Full-stack type safety