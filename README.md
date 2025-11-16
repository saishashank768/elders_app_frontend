# Elders Helping App - Frontend

A production-ready React frontend for the Elders Helping community care platform. Built with Vite, Tailwind CSS, and modern React patterns.

## 🚀 Features

- **OTP-based Authentication** - Secure phone verification
- **Multi-role Dashboard** - Donor, NGO, Volunteer, Admin, CSR
- **Request Management** - Create, view, and fulfill requests
- **Donation Integration** - Razorpay payment processing
- **Responsive Design** - Mobile-first, accessible UI
- **Real-time Notifications** - Toast alerts and notification system
- **Mock API Mode** - Development without backend
- **Dark Mode Support** - Theme persistence
- **TypeScript Support** - Type-safe development
- **Testing Ready** - Vitest + React Testing Library
- **Storybook** - Component library documentation

## 📋 Tech Stack

- **React 18** - UI framework
- **Vite 5** - Build tool
- **Tailwind CSS 3** - Styling
- **React Router v6** - Navigation
- **Axios** - HTTP client
- **Zustand** - State management
- **Lucide Icons** - Icon library
- **Recharts** - Data visualization
- **Vitest** - Unit testing
- **Storybook** - Component documentation

## 🛠️ Setup

### Prerequisites

- Node.js >= 18.x
- npm >= 9.x

### Installation

```bash
# Clone the repository
git clone <repo-url> elders-helping-frontend
cd elders-helping-frontend

# Copy environment variables
cp .env.example .env

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at `http://localhost:5173`

### Environment Variables

Edit `.env` with your configuration:

```env
# API Configuration
VITE_API_BASE=https://elders-backend.onrender.com/api

# Payment Integration (Razorpay)
VITE_RAZORPAY_KEY=your_razorpay_key

# Firebase (optional, for image uploads)
VITE_FIREBASE_API_KEY=your_firebase_key
VITE_FIREBASE_PROJECT_ID=your_project_id

# Development
VITE_MOCK=false
```

## 📦 Available Scripts

```bash
# Development server (with hot reload)
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format

# Run tests
npm run test

# Run tests with UI
npm run test:ui

# Generate coverage report
npm run test:coverage

# Start Storybook
npm run storybook

# Build Storybook
npm run build-storybook
```

## 📁 Project Structure

```
src/
├── api/                    # API client & request handlers
│   └── apiClient.js       # Axios instance with interceptors
├── components/            # Reusable components
│   ├── Navbar/           # Navigation bar
│   ├── RequestCard/      # Request display card
│   ├── Modal/            # Modal dialogs
│   ├── Toast/            # Toast notifications
│   └── ...               # Other components
├── pages/                # Page components
│   ├── HomePage.jsx
│   ├── LoginPage.jsx
│   ├── CreateRequestPage.jsx
│   └── ...
├── contexts/             # React Context providers
│   └── AuthContext.jsx   # Authentication context
├── hooks/                # Custom React hooks
│   └── useAuth.js       # Auth hook
├── services/             # Business logic
│   ├── authService.js
│   ├── requestService.js
│   ├── donationService.js
│   └── notificationService.js
├── utils/                # Helper functions
│   ├── validators.js
│   └── formatters.js
├── mocks/                # Mock data for development
│   └── mockData.js
├── design-system/        # Design tokens & documentation
│   └── tokens.js
├── routes/               # Route configuration
│   └── index.jsx
├── tests/                # Test files
│   └── RequestCard.test.jsx
├── main.jsx             # Entry point
├── App.jsx              # Root component
└── index.css            # Global styles
```

## 🎨 Design System

### Colors

- **Primary**: `#0F4C81` - Main brand color
- **Secondary**: `#0FB5A1` - Accent color
- **Accent**: `#F6C85F` - Call-to-action
- **Background**: `#FAFAFA` - Light background
- **Text**: `#2D2D2D` - Primary text

### Typography

- **Headings**: Poppins (Bold)
- **Body**: Inter (Regular)

### Spacing

Uses Tailwind's default 4px grid system.

### Responsive Breakpoints

- **xs**: 375px (mobile)
- **sm**: 640px
- **md**: 768px (tablet)
- **lg**: 1024px
- **xl**: 1280px (desktop)

## 🔐 Authentication Flow

1. **Phone Input** - User enters phone number
2. **OTP Send** - Backend sends OTP via SMS
3. **OTP Verification** - User enters OTP
4. **Role Selection** - Choose account type (Donor/NGO/Volunteer/Admin)
5. **Token Storage** - JWT token stored in memory + localStorage
6. **Dashboard Redirect** - Route to role-specific dashboard

## 🚀 Deployment to Vercel

### Steps

1. **Connect Repository**
   ```bash
   git init
   git add .
   git commit -m "chore: initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to https://vercel.com/new
   - Select your repository
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`

3. **Set Environment Variables**
   - `VITE_API_BASE`: Your Django backend URL on Render
   - `VITE_RAZORPAY_KEY`: Your Razorpay key
   - Any other required env vars from `.env.example`

4. **Deploy**
   - Click Deploy
   - Wait for build to complete
   - Your app is live!

### Preview Deployments

Push to a PR branch to get automatic preview deployments.

## 📱 Mobile Optimization

- Touch targets minimum 44x44px
- Mobile-first responsive design
- Optimized images and lazy loading
- Bottom sheet modals on mobile
- Swipe gestures where applicable

## ♿ Accessibility

- WCAG AA color contrast
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Screen reader friendly
- Focus management in modals

## 🧪 Testing

### Unit Tests

```bash
# Run all tests
npm run test

# Watch mode
npm run test -- --watch

# With UI
npm run test:ui

# Coverage
npm run test:coverage
```

### Component Tests

Tests are located in `src/tests/` and follow the naming convention `*.test.jsx`.

Example:
```jsx
import { render, screen } from '@testing-library/react';
import { RequestCard } from '@components/RequestCard';

describe('RequestCard', () => {
  it('renders request information', () => {
    render(<RequestCard request={mockRequest} />);
    expect(screen.getByText(mockRequest.title)).toBeInTheDocument();
  });
});
```

## 📖 Storybook

View component documentation in isolation:

```bash
npm run storybook
```

Opens at `http://localhost:6006`

## 🔄 API Integration

### Base URL

All requests use the base URL from `VITE_API_BASE` environment variable.

### Axios Instance

```javascript
import { apiClient, setAuthToken } from '@api/apiClient';

// Set token after login
setAuthToken(jwtToken);

// Make requests
const response = await apiClient.get('/requests/');
```

### Request/Response Interceptors

- Automatically adds Authorization header
- Handles 401 responses (logout)
- Adds request/response logging in dev mode

## 💳 Payment Integration

### Razorpay Setup

1. Get API key from [Razorpay Dashboard](https://dashboard.razorpay.com/)
2. Add to `.env`: `VITE_RAZORPAY_KEY=your_key`
3. Load Razorpay script in component
4. Create payment order on backend
5. Initialize Razorpay checkout

See `DonationModal.jsx` for implementation example.

## 🗂️ Mock Mode

For development without backend:

```env
VITE_MOCK=true
```

This intercepts API calls and returns mock data from `src/mocks/mockData.js`.

## 📸 Image Upload

### Local Development
Images are stored temporarily in `public/uploads/`

### Firebase (Production)
Optional Firebase Storage integration for scalable image hosting.

Setup:
1. Create Firebase project
2. Add credentials to `.env`
3. Use `uploadToFirebase()` helper from `utils/firebase.js`

## 🐛 Debugging

### Browser DevTools

- React Developer Tools extension
- Redux DevTools (if using Redux)
- Network tab for API debugging

### Vite Debug

```bash
# Verbose output
npm run dev -- --clearScreen=false

# Inspect config
npm run dev -- --debug
```

### Mock API Requests

Enable logging:
```javascript
// In apiClient.js
if (import.meta.env.DEV) {
  console.log('Request:', config);
}
```

## 📊 Performance

### Metrics

- Lighthouse score target: 90+
- First Contentful Paint: < 1.5s
- Cumulative Layout Shift: < 0.1
- Time to Interactive: < 3.5s

### Optimization Strategies

- Code splitting by route
- Image lazy loading
- CSS minification
- Tree shaking
- Vendor bundle optimization

### Check Performance

```bash
npm run build
npm run preview
# Open DevTools > Lighthouse
```

## 🔒 Security

### Best Practices

1. **Token Management**
   - Access tokens stored in memory
   - Refresh tokens in httpOnly cookies (backend)
   - Clear on logout

2. **CORS**
   - Backend must allow Vercel domain
   - API requests from browser

3. **Input Validation**
   - Validate on client (UX)
   - Validate on server (security)
   - Sanitize user input

4. **Secrets**
   - Never commit `.env` files
   - Use `.env.example` for reference
   - Rotate API keys regularly

## 📝 Git Workflow

```bash
# Branch for features
git checkout -b feat/feature-name

# Commit with conventional messages
git commit -m "feat(component): description"

# Push and create PR
git push origin feat/feature-name

# Merge after review
git checkout main
git merge feat/feature-name
git push origin main
```

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

MIT

## 📞 Support

For issues and questions, please create an issue in the repository.

---

Built with ❤️ for elderly care and community support.
