# Elders Helping App - Getting Started Guide

## 🎯 Overview

This is a production-ready React frontend for the Elders Helping community care platform. It includes:

- ✅ OTP-based authentication
- ✅ Multi-role dashboards (Donor, NGO, Volunteer, Admin, CSR)
- ✅ Request management system
- ✅ Real-time notifications
- ✅ Donation integration (Razorpay stub)
- ✅ Responsive design (mobile-first)
- ✅ Accessibility (WCAG AA)
- ✅ Production-ready deployment

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18.x
- npm >= 9.x
- Git

### Setup in 3 Steps

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template
cp .env.example .env

# 3. Start development server
npm run dev
```

Your app opens at: **http://localhost:5173**

## 🔧 Configuration

### Environment Variables

Edit `.env` with your setup:

```env
# Backend API (required)
VITE_API_BASE=http://localhost:8000/api

# Optional: Payment gateway
VITE_RAZORPAY_KEY=rzp_test_your_key

# Optional: Firebase for image storage
VITE_FIREBASE_API_KEY=your_key
```

### Mock Mode (for development without backend)

```env
VITE_MOCK=true
```

This uses mock data from `src/mocks/mockData.js` for all API calls.

## 📁 Project Structure

```
src/
├── components/        # Reusable UI components
├── pages/            # Page-level components
├── services/         # API service layer
├── hooks/            # Custom React hooks
├── contexts/         # State management (Zustand)
├── utils/            # Helper functions
├── api/              # Axios configuration
├── design-system/    # Design tokens
├── routes/           # Route definitions
├── mocks/            # Mock data
└── tests/            # Unit tests
```

## 🎨 Design System

### Colors (via Tailwind)

- **Primary**: `#0F4C81` (blue) - Main actions
- **Secondary**: `#0FB5A1` (teal) - Accents
- **Accent**: `#F6C85F` (gold) - Highlights
- **Text**: `#2D2D2D` - Main text
- **Background**: `#FAFAFA` - App background

### Typography

- **Headings**: Poppins (Bold)
- **Body**: Inter (Regular)

### Components

Classes use Tailwind utilities. Example:

```jsx
<button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-700">
  Click me
</button>
```

## 🔐 Authentication Flow

1. **Phone Input** → User enters 10-digit mobile number
2. **OTP Sent** → Backend sends SMS
3. **OTP Verification** → User enters code + selects role
4. **Login Success** → JWT token stored, redirect to dashboard
5. **Protected Routes** → Only authenticated users can access

### Test Credentials

Use mock mode or these test numbers (backend-dependent):

- Phone: `9876543210`
- Any 6-digit OTP in mock mode: `123456`

## 🏠 Key Pages

| Route | Purpose |
|-------|---------|
| `/` | Home page with request list |
| `/login` | OTP-based login |
| `/create-request` | Multi-step request creation |
| `/request/:id` | Request details |
| `/profile` | User profile |
| `/ngo` | NGO dashboard |
| `/volunteer` | Volunteer dashboard |
| `/admin` | Admin panel |
| `/csr` | CSR dashboard |

## 🧪 Testing

```bash
# Run all tests
npm run test

# Watch mode
npm run test -- --watch

# Coverage report
npm run test:coverage

# UI dashboard
npm run test:ui
```

## 📖 Storybook

View components in isolation:

```bash
npm run storybook
```

Opens at: **http://localhost:6006**

Pre-built stories for:
- RequestCard
- CategoryChips
- FormStepper

## 🔨 Build & Deploy

### Development Build

```bash
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

### Deploy to Vercel

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

Quick version:

```bash
npm i -g vercel
vercel --prod
```

## 🐛 Debugging

### Browser Console

```javascript
// Check auth state
console.log(localStorage.getItem('auth-storage'));

// Mock API response
import { mockRequests } from '@mocks/mockData';
console.log(mockRequests);
```

### API Requests

Enable logging:

```javascript
// In apiClient.js
if (import.meta.env.DEV) {
  console.log('🔵 Request:', config);
}
```

### React DevTools

Install: [React Developer Tools](https://react-devtools-tutorial.vercel.app/)

## 🚀 Performance

### Metrics Target

- ⚡ Lighthouse Score: 90+
- ⏱️ First Contentful Paint: < 1.5s
- 📊 Cumulative Layout Shift: < 0.1

### Optimization Done

- ✅ Code splitting by route
- ✅ Image lazy loading
- ✅ CSS minification
- ✅ Tree shaking
- ✅ Vendor bundle optimization

### Check Performance

```bash
npm run build
npm run preview
# Open http://localhost:4173 → DevTools → Lighthouse
```

## 🎯 Common Tasks

### Add a New Page

1. Create `src/pages/NewPage.jsx`
2. Add route in `src/routes/index.jsx`
3. Export in routes array

```jsx
{
  path: '/new-page',
  element: <NewPage />,
}
```

### Create a New Component

1. Create `src/components/MyComponent.jsx`
2. Export as named export
3. Import and use elsewhere

### Update Styles

Edit `tailwind.config.js` to extend theme:

```javascript
extend: {
  colors: {
    mycolor: '#123456',
  },
}
```

### Connect to Backend API

Use services in `src/services/`:

```jsx
import { requestService } from '@services/requestService';

// In component
const { data } = await requestService.getRequests();
```

## 📱 Responsive Breakpoints

- **xs**: 375px (mobile)
- **sm**: 640px (tablet)
- **md**: 768px (small desktop)
- **lg**: 1024px (desktop)
- **xl**: 1280px (large desktop)

Example:

```jsx
<div className="hidden md:block">Only visible on medium+ screens</div>
```

## ♿ Accessibility Features

- ✅ WCAG AA color contrast
- ✅ Semantic HTML (`<button>`, `<nav>`, etc.)
- ✅ ARIA labels and roles
- ✅ Keyboard navigation
- ✅ Focus management
- ✅ Screen reader friendly

## 🔒 Security

### Token Management

- Access tokens stored in memory (secure)
- localStorage has auth-storage (for persistence)
- Auto-logout on 401 response
- CORS configured for API requests

### Input Validation

- Client-side validation (UX)
- Server-side validation (security)
- Sanitized user input

### Secrets

- `.env` file ignored by git
- Use `.env.example` as template
- Never commit API keys
- Rotate keys regularly

## 🤝 Contributing

### Branch Naming

```
feat/feature-name
fix/bug-fix-name
docs/documentation
```

### Commit Messages

```
feat(component): add new feature
fix(bug): fix specific issue
docs: update documentation
style: format code
test: add unit tests
chore: dependencies, config
```

### Pull Request Process

1. Create feature branch
2. Make changes with tests
3. Ensure tests pass
4. Submit PR
5. Wait for review
6. Merge to main

## 📞 Support

### Useful Links

- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite Guide](https://vitejs.dev)
- [React Router](https://reactrouter.com)
- [Zustand](https://github.com/pmndrs/zustand)

### Common Issues

**Q: Port 5173 already in use**
```bash
npm run dev -- --port 3000
```

**Q: Module not found errors**
- Check import paths
- Verify file exists
- Check `tsconfig.json` path aliases

**Q: Styling not applying**
- Clear cache: `rm -rf node_modules .vite`
- Rebuild: `npm install && npm run dev`

**Q: API not responding**
- Check `VITE_API_BASE` is correct
- Verify backend is running
- Check CORS is configured

## ✅ Checklist Before Deployment

- [ ] Environment variables set
- [ ] Tests passing: `npm run test`
- [ ] Linting passes: `npm run lint`
- [ ] Build succeeds: `npm run build`
- [ ] No console errors
- [ ] Performance audit done
- [ ] Accessibility tested
- [ ] Mobile responsive verified
- [ ] API endpoints verified
- [ ] Analytics configured (optional)

## 📊 Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Configure `.env` file
3. ✅ Start dev server: `npm run dev`
4. 🔄 Connect to backend API
5. 🚀 Deploy to Vercel (see DEPLOYMENT.md)

---

**Happy coding! 🎉**

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)
