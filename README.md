# 🧬 Rick & Morty – Human Character Explorer

A fun, polished React + TypeScript app to browse, search, and favorite **human characters** from the [Rick and Morty API](https://rickandmortyapi.com/). Built for performance, usability, and production-ready code quality with comprehensive testing and enterprise-level configuration.

---

## 🚀 Features

### ✅ Core Features (Per Requirements)
- Paginated list of **human characters** from the Rick & Morty REST API
- Click a character to view their:
  - ✅ Status
  - ✅ Origin
  - ✅ Current Location
- Built with **React**, **TypeScript**, **React Router**, **React Query**

---

### 💡 Bonus Features (Production-Ready!)
- 🔍 **Search by name** with intelligent debouncing
- 🖼️ Show character **image**
- 📅 Show character **created date**
- ❤️ **Favorite characters**, persisted to `localStorage`
- 📁 View all favorites on a dedicated `/favorites` page
- 🔄 Toggle to "Show only favorites" on homepage
- 🌀 **Skeleton loaders** and **spinner** while fetching
- ❌ **Error boundaries** and friendly error UI
- 🧪 **Comprehensive test suite** with 57 tests (unit + integration)
- 📸 **Snapshot tests** for UI consistency
- 🏗️ **Clean architecture** with separated business logic
- ⚙️ **Environment-based configuration** for different deployments
- 🎯 **Best practices** throughout the codebase

---

## 🧱 Tech Stack

| Tool/Library       | Purpose                      |
|--------------------|-------------------------------|
| React 19 + Vite    | Fast modern frontend          |
| TypeScript         | Type safety & IntelliSense    |
| React Router DOM   | Client-side routing           |
| TanStack Query     | Server state management       |
| Axios              | HTTP client with configuration |
| TailwindCSS        | Utility-first styling         |
| Vitest + RTL + MSW | Modern testing stack          |

---

## 🧪 Testing Strategy

### **57 Total Tests** - All Passing ✅

#### **Unit Tests (35 tests)**
- **Business Logic**: Character filtering, favorites management
- **Custom Hooks**: Debouncing, favorites context
- **Pure Functions**: Data transformations, utilities
- **API Configuration**: Environment variables, endpoints

#### **Integration Tests (22 tests)**
- **Component Behavior**: User interactions, API responses
- **Page Workflows**: Complete user journeys
- **Error Handling**: Network failures, edge cases

#### **Test Commands**
```bash
# Run all tests
npm run test:run

# Watch mode for development
npm test

# UI test runner
npm run test:ui

# Update snapshots
npm run test:run -u
```

---

## 🏗️ Architecture

### **Clean Code Structure**
```
src/
├── components/          # Reusable UI components
├── config/             # Application configuration
│   └── api.ts         # API configuration & endpoints
├── context/            # React Context providers
├── features/           # Feature-based modules
│   └── characters/     # Character-related logic
├── hooks/              # Custom React hooks
├── pages/              # Page components
├── routes/             # Routing configuration
├── services/           # External service integrations
└── tests/              # Test utilities & mocks
```

### **Business Logic Separation**
- **Pure Functions**: `filterHumanCharacters()`, `toggleFavoriteId()`
- **Custom Hooks**: `useDebounce()`, `useFavorites()`
- **API Configuration**: Centralized endpoints and environment variables
- **Type Safety**: Comprehensive TypeScript interfaces
- **Error Handling**: Graceful degradation & user feedback

---

## ⚙️ Configuration & Environment

### **API Configuration**
The app uses environment variables for flexible API configuration:

```typescript
// src/config/api.ts
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://rickandmortyapi.com/api';
export const API_CONFIG = { baseURL: API_BASE_URL, timeout: 10000, headers: {...} };
export const API_ENDPOINTS = { characters: '/character', character: (id) => `/character/${id}` };
```

### **Environment Setup**
```bash
# Copy example environment file
cp env.example .env.local

# Edit .env.local with your configuration
VITE_API_BASE_URL=https://rickandmortyapi.com/api
```

### **Environment Variables**
| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_BASE_URL` | `https://rickandmortyapi.com/api` | Rick & Morty API base URL |

---

## 🛠 Setup & Development

```bash
# Clone repository
git clone https://github.com/hlta/rick-and-morty-humans.git
cd rick-and-morty-humans

# Install dependencies
npm install

# Setup environment (optional)
cp env.example .env.local

# Start development server
npm run dev

# Run tests
npm run test:run

# Build for production
npm run build

# Preview production build
npm run preview
```

**App will be available at:** `http://localhost:5173`

---

## 📊 Code Quality

### **Linting & Type Checking**
```bash
# Run ESLint
npm run lint

# Type checking
npm run build
```

### **Performance**
- ⚡ **Vite** for fast development & optimized builds
- 🎯 **Tree shaking** for minimal bundle size
- 🔄 **React Query** for intelligent caching
- 🎨 **TailwindCSS** for optimized CSS
- 🚀 **Configured Axios** with timeouts and headers

### **Best Practices**
- ✅ **TypeScript strict mode** enabled
- ✅ **ESLint** with React-specific rules
- ✅ **Environment-based configuration**
- ✅ **Centralized API management**
- ✅ **Comprehensive error handling**
- ✅ **Production-ready security**

---

## 🧪 Testing Examples

### **Unit Test Example (Business Logic)**
```typescript
test('filters out non-human characters', () => {
  const result = filterHumanCharacters(mockCharacters);
  expect(result).toHaveLength(2);
  expect(result[0].species).toBe('Human');
});
```

### **Unit Test Example (API Configuration)**
```typescript
test('has correct API configuration', () => {
  expect(API_CONFIG.timeout).toBe(10000);
  expect(API_ENDPOINTS.characters).toBe('/character');
  expect(API_ENDPOINTS.character(123)).toBe('/character/123');
});
```

### **Integration Test Example**
```typescript
test('toggles favorites and filters them', async () => {
  // User clicks favorite button
  fireEvent.click(screen.getByRole('button', { name: /🤍/ }));
  
  // Toggle favorites filter
  fireEvent.click(screen.getByLabelText(/show only favorites/i));
  
  // Verify filtered results
  expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
  expect(screen.queryByText('Morty Smith')).not.toBeInTheDocument();
});
```

---

## 🚀 Deployment

### **Build for Production**
```bash
npm run build
```

### **Environment-Specific Deployment**
```bash
# Development
VITE_API_BASE_URL=http://localhost:3001/api npm run build

# Staging
VITE_API_BASE_URL=https://staging-api.example.com npm run build

# Production
VITE_API_BASE_URL=https://api.rickandmorty.com npm run build
```

### **Deploy Options**
- **Vercel**: Zero-config deployment with environment variables
- **Netlify**: Drag & drop deployment with build settings
- **GitHub Pages**: Static site hosting
- **Docker**: Containerized deployment with env config

---

## 🔗 Useful Links

- **API Documentation**: https://rickandmortyapi.com/documentation/#rest
- **React Query Docs**: https://tanstack.com/query/latest
- **Vitest Docs**: https://vitest.dev/
- **TailwindCSS Docs**: https://tailwindcss.com/docs
- **Vite Environment Variables**: https://vitejs.dev/guide/env-and-mode.html

---

## 🙌 Project Highlights

### **What Makes This Project Special**
- 🎯 **Production-Ready**: Clean, tested, and maintainable code
- 🧪 **Well-Tested**: 57 tests covering unit, integration, and UI
- 🏗️ **Scalable Architecture**: Feature-based organization
- ⚙️ **Flexible Configuration**: Environment-based API settings
- 🎨 **Modern UI**: Responsive design with TailwindCSS
- ⚡ **Performance**: Optimized with Vite and React Query
- 🔧 **Developer Experience**: TypeScript, ESLint, and hot reload

### **Best Practices Implemented**
- ✅ **Separation of Concerns**: Business logic separated from UI
- ✅ **Type Safety**: Comprehensive TypeScript coverage
- ✅ **Environment Configuration**: Flexible API endpoints
- ✅ **Error Handling**: Graceful error boundaries and user feedback
- ✅ **Testing Strategy**: Unit, integration, and snapshot tests
- ✅ **Code Quality**: ESLint, Prettier, and consistent formatting
- ✅ **Performance**: Optimized builds and intelligent caching
- ✅ **Security**: Environment variables for sensitive configuration

---

## 📄 License

MIT License - feel free to use this code for learning or commercial projects!
