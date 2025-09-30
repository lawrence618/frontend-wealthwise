# WealthWise Frontend - File Structure

This document outlines the file and folder structure for the WealthWise frontend application built with Nuxt 4.

## 📁 Directory Structure

```
frontend-nuxt4-ww/
├── app/                          # Client-side application code
│   ├── main.vue                  # Root component (replaces app.vue)
│   ├── app.config.ts             # App configuration
│   ├── error.vue                 # Global error page
│   ├── router.options.ts         # Router configuration
│   ├── assets/                   # Static assets (CSS, images, fonts)
│   │   ├── css/
│   │   │   └── main.css          # Main stylesheet
│   │   ├── images/
│   │   │   ├── icons/
│   │   │   └── illustrations/
│   │   └── fonts/
│   ├── components/               # Vue components
│   │   ├── ui/                   # Reusable UI components
│   │   │   ├── Button/
│   │   │   │   └── index.vue
│   │   │   └── Input/
│   │   │       └── index.vue
│   │   ├── UserProfile/          # Feature-specific components
│   │   │   └── UserAvatar.vue
│   │   └── Dashboard/
│   │       └── StatsCard.vue
│   ├── composables/              # Vue composables
│   │   ├── useAuth.ts            # Authentication logic
│   │   └── useApi.ts             # API utilities
│   ├── layouts/                  # Layout components
│   │   ├── default.vue           # Default layout
│   │   └── auth.vue              # Authentication layout
│   ├── middleware/               # Route middleware
│   │   ├── auth.global.ts        # Global auth middleware
│   │   └── admin.ts              # Admin-only middleware
│   ├── pages/                    # File-based routing
│   │   ├── index.vue             # Home page (/)
│   │   ├── users/
│   │   │   ├── index.vue         # Users listing (/users)
│   │   │   └── [id].vue          # User profile (/users/[id])
│   │   ├── dashboard/
│   │   │   └── index.vue         # Dashboard (/dashboard)
│   │   └── auth/
│   │       └── login.vue         # Login page (/auth/login)
│   ├── plugins/                  # Vue plugins
│   │   ├── 01.pinia.client.ts    # State management
│   │   └── 02.i18n.client.ts     # Internationalization
│   └── utils/                    # Utility functions
│       ├── formatters.ts         # Data formatting utilities
│       ├── validators.ts         # Input validation utilities
│       └── constants.ts          # Application constants
├── server/                       # Server-side code
│   ├── api/                      # API routes
│   │   ├── health.get.ts         # Health check endpoint
│   │   ├── auth/
│   │   │   └── login.post.ts     # Login endpoint
│   │   └── users/
│   │       └── index.get.ts      # Users listing endpoint
│   ├── middleware/               # Server middleware
│   ├── routes/                   # Custom server routes
│   └── utils/                    # Server utilities
├── types/                        # Global TypeScript types
│   └── index.ts                  # Type definitions
├── content/                      # Content files (if using @nuxt/content)
├── layers/                       # Nuxt layers
├── modules/                      # Custom Nuxt modules
├── public/                       # Static assets (served as-is)
├── .nuxt/                        # Build output (auto-generated)
├── .output/                      # Production build (auto-generated)
├── nuxt.config.ts                # Main configuration
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
└── STRUCTURE.md                  # This file
```

## 🏗️ Architecture Principles

### App-Centric Design
- **Client-side code** is organized under the `app/` directory
- **Server-side code** is placed in the `server/` directory
- This separation improves performance, type safety, and build optimization

### Component Organization
- **Feature-based grouping**: Components are organized by feature/domain rather than file type
- **UI components**: Reusable components in `app/components/ui/`
- **Feature components**: Domain-specific components in feature folders
- **PascalCase** for component files and directories

### File Naming Conventions
- **Components**: PascalCase (`UserProfile.vue`)
- **Composables**: camelCase with `use` prefix (`useAuth.ts`)
- **Pages**: kebab-case (`user-profile.vue`)
- **API routes**: HTTP method suffix (`users.get.ts`)

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

## 📝 Key Features

### Auto-imports
- **Components**: Automatically imported from `app/components/`
- **Composables**: Automatically imported from `app/composables/`
- **Utils**: Automatically imported from `app/utils/`

### Type Safety
- Full TypeScript support with type definitions in `types/`
- Interface definitions for all major data structures
- Type-safe API calls and component props

### Performance Optimizations
- Route-based code splitting (automatic)
- Component lazy loading support
- Asset optimization for images and CSS
- Tree-shaking for unused code

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the project root:
```env
NUXT_PUBLIC_API_BASE_URL=http://localhost:3000/api
NUXT_SECRET_KEY=your-secret-key
```

### Nuxt Configuration
The main configuration is in `nuxt.config.ts`. Key settings:
- App directory structure
- Auto-imports configuration
- Build optimizations
- Module configurations

## 📚 Documentation

- **Component documentation**: Each component includes JSDoc comments
- **API documentation**: Server routes include parameter and response documentation
- **Type definitions**: Comprehensive TypeScript interfaces in `types/`

## 🎯 Next Steps

1. **Add more pages**: Create additional pages in `app/pages/`
2. **Implement components**: Build out the UI component library
3. **Add state management**: Implement Pinia stores for complex state
4. **Set up testing**: Add unit and integration tests
5. **Configure CI/CD**: Set up automated testing and deployment

## 🤝 Contributing

When adding new features:
1. Follow the established file structure
2. Use TypeScript for type safety
3. Add proper documentation
4. Follow the naming conventions
5. Update this structure document if needed
