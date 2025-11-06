# Overview

This is a full-stack AI chat application built with React and Express. The application provides a conversational interface powered by Google's Gemini AI API, allowing users to create multiple chat conversations and interact with an AI assistant. The system supports both regular and streaming responses from the AI model.

The application uses a flexible storage architecture that can operate with either MongoDB for persistent storage or an in-memory fallback for development/testing scenarios. The frontend is built with React using modern UI components from shadcn/ui and Radix UI, styled with Tailwind CSS, and features a fully responsive design that adapts seamlessly across mobile, tablet, and desktop devices.

# Recent Changes (November 2025)

- **Storage Fallback Mechanism**: Implemented robust MongoDB fallback using factory pattern (initStorage/getStorage) that automatically switches to in-memory storage when MongoDB connection fails
- **Request Validation**: Added comprehensive validation for all chat API endpoints that rejects empty/whitespace strings and returns user-friendly 400 errors
- **Error Handling**: Enhanced Gemini API error handling with graceful degradation and user-friendly error messages
- **Responsive Design**: Improved responsive layouts across all components with mobile-first approach, including adaptive font sizes, spacing, and button visibility

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

**Technology Stack**: React with Vite as the build tool and development server

**UI Framework**: The application uses shadcn/ui components built on top of Radix UI primitives, providing an accessible and customizable component library. The "new-york" style variant is configured.

**Styling**: Tailwind CSS with a custom design system using CSS variables for theming. The color palette is built around a neutral base color with support for semantic colors (primary, secondary, destructive, muted, accent) and component-specific colors (card, popover).

**State Management**: TanStack Query (React Query) is used for server state management with custom configuration that disables automatic refetching and sets infinite stale time, indicating a preference for manual data synchronization.

**Path Aliases**: The build system is configured with multiple path aliases (@, @shared, @assets) to simplify imports and maintain clean code organization.

**Rationale**: This modern React stack provides excellent developer experience with hot module replacement, strong TypeScript support, and a rich ecosystem of accessible UI components. The choice of TanStack Query indicates a focus on efficient server state management with fine-grained control over data freshness.

## Backend Architecture

**Server Framework**: Express.js running on Node.js with ES module syntax (type: "module")

**API Integration**: Google Gemini AI (gemini-2.0-flash-exp model) for chat completions with support for:
- Regular text responses
- Streaming responses for real-time AI interaction
- Conversation history context

**Middleware Stack**:
- JSON and URL-encoded body parsing
- Custom request/response logging middleware that captures API response times and payloads
- Vite middleware integration in development mode for seamless frontend/backend development

**Development vs Production**: The application uses different server configurations:
- Development: Vite dev server with HMR (Hot Module Replacement)
- Production: Static file serving from compiled assets

**Error Handling**: Custom error overlay plugin in development mode (@replit/vite-plugin-runtime-error-modal) for better debugging experience.

**Rationale**: Express provides a lightweight, flexible foundation for the REST API. The integration with Vite's middleware mode creates a unified development experience. Gemini AI was chosen for its advanced conversational capabilities and streaming support.

## Data Storage

**Dual Storage Strategy**: The application implements a flexible storage abstraction layer that supports:

1. **MongoDB (Production/Cloud)**: 
   - Primary database when `USE_MONGODB=true`
   - Collections: users, chats
   - Document-based schema for flexible chat message storage
   - Connection managed through singleton pattern (db.js)
   - Automatic fallback to in-memory storage on connection failure

2. **In-Memory Storage (Fallback)**:
   - Used when MongoDB is unavailable or in development
   - Implements the same interface as MongoStorage
   - Data lost on server restart
   - Initialized automatically via initStorage() factory function

**Storage Initialization**: Uses factory pattern with initStorage() and getStorage() functions to ensure storage is properly initialized before routes are registered. This prevents crashes when MongoDB connection fails and ensures seamless fallback.

**Database Schema**:
- Users: id, username, password (for future authentication)
- Chats: id, userId, title, createdAt, messages array
- Messages: stored as embedded documents within chats

**Request Validation**: All API endpoints validate request bodies to ensure:
- userId and message fields are non-empty strings (after trimming)
- Title field (if provided) is a non-empty string
- Returns 400 errors with clear messages for invalid input

**PostgreSQL Configuration Present**: The repository includes Drizzle ORM configuration for PostgreSQL (drizzle.config.js, shared/schema.js) with a users table schema, but the actual implementation uses MongoDB. This suggests either:
- A migration is planned from MongoDB to PostgreSQL
- The PostgreSQL setup is legacy/unused code
- Multiple deployment scenarios are supported

**Rationale**: The dual storage approach provides deployment flexibility - MongoDB for production persistence while maintaining the ability to run without external dependencies. The storage abstraction with factory pattern ensures robust error handling and seamless fallback behavior.

## Authentication & Authorization

**Current State**: Authentication infrastructure is partially implemented but not actively enforced:
- User schema exists with username/password fields
- Session management dependency included (connect-pg-simple)
- No active authentication middleware in routes
- userId passed directly in API requests (trust-based)

**Planned Architecture**: The presence of session storage and user schema suggests a planned session-based authentication system using PostgreSQL for session persistence.

**Security Consideration**: Current implementation trusts client-provided userId, which is not production-ready. This appears to be a development/prototype phase.

# External Dependencies

## Third-Party Services

**Google Gemini AI API**:
- Purpose: AI-powered chat completions
- Model: gemini-2.0-flash-exp
- Features: Text generation with conversation history, streaming responses
- Authentication: API key via environment variable (GEMINI_API_KEY)

## Database Services

**MongoDB**:
- Connection via @neondatabase/serverless (despite the package name, this works with standard MongoDB)
- Connection string: MONGODB_URI environment variable
- Database name: DB_NAME environment variable (default: "superai")
- Used for persistent storage of users and chat conversations

**PostgreSQL (Configured but Inactive)**:
- Drizzle ORM configured with @neondatabase/serverless
- Schema defined in shared/schema.js
- Session storage configured via connect-pg-simple
- DATABASE_URL environment variable required by drizzle.config.js
- Note: May be added or activated later despite current MongoDB usage

## UI Component Libraries

**Radix UI**: Comprehensive set of unstyled, accessible UI primitives including:
- Dialogs, dropdowns, popovers, tooltips
- Form controls (checkbox, radio, select, slider, switch)
- Navigation components (accordion, tabs, menubar)
- Feedback components (toast, progress, alert-dialog)

**shadcn/ui**: Pre-styled components built on Radix UI primitives, configured with the "new-york" style variant

## Development Tools

**Replit Integration**:
- @replit/vite-plugin-dev-banner: Development environment banner
- @replit/vite-plugin-runtime-error-modal: Enhanced error display
- Indicates this application is designed to run on the Replit platform

## Build Tools

- **Vite**: Frontend bundler and dev server
- **esbuild**: Server-side bundling for production
- **Drizzle Kit**: Database migration tool (configured but may not be actively used)
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing