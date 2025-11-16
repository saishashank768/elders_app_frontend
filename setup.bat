@echo off
REM Initialize Git repository and set up commits (Windows version)

echo 🚀 Initializing git repository...
git init

echo ✅ Adding files...
git add .

echo 📝 Creating initial commit...
git commit -m "chore: initial react vite scaffold

- Configure Vite with React
- Setup Tailwind CSS with design tokens
- Configure TypeScript
- Add ESLint and Prettier
- Setup authentication with Zustand
- Create core components and pages
- Add API client with axios
- Configure routing with React Router
- Add testing setup (Vitest)
- Add Storybook for components
- Prepare for Vercel deployment"

echo.
echo ✅ Git repository initialized!
echo.
echo Next steps:
echo 1. Create a repository on GitHub
echo 2. Run: git remote add origin ^<your-repo-url^>
echo 3. Run: git branch -M main
echo 4. Run: git push -u origin main
echo.
echo For development:
echo   npm install       - Install dependencies
echo   npm run dev       - Start dev server
echo   npm run build     - Build for production
echo   npm run test      - Run tests
