# Biforst Container Rental - Development Guide

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18.0+
- **pnpm** 8.0+ (recommended) atau npm/yarn
- **Git** untuk version control

### Installation

```bash
# Clone repository
git clone https://github.com/MHasanudin/biforst.my-v2.git
cd biforst.my-v2

# Install dependencies
pnpm install

# Setup environment variables
cp .env.example .env.local
# Edit .env.local dengan values yang sesuai

# Run development server
pnpm dev
```

## 🛠️ Development Commands

### Core Commands

```bash
# Development server (http://localhost:3000)
pnpm dev

# Production build
pnpm build

# Start production server
pnpm start

# Lint code
pnpm lint
pnpm lint:fix

# Format code
pnpm format
pnpm format:check

# Type checking
pnpm type-check

# Pre-commit checks (lint + format + type-check)
pnpm pre-commit
```

### Advanced Commands

```bash
# Clean build artifacts
pnpm clean

# Analyze bundle size
pnpm analyze

# Database operations (if applicable)
pnpm db:push
pnpm db:migrate
pnpm db:seed

# Testing (when implemented)
pnpm test
pnpm test:watch
pnpm test:coverage
```

## 🏗️ Project Structure

```
biforst-my-v2/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── biforst/          # Business-specific components
│   └── error-boundary.tsx # Error handling
├── lib/                   # Utilities & configurations
│   ├── config/           # App configurations
│   ├── errors.ts         # Error handling utilities
│   └── utils.ts          # General utilities
├── types/                 # TypeScript type definitions
├── hooks/                 # Custom React hooks
├── public/               # Static assets
└── styles/               # Additional styles
```

## 🔧 Environment Setup

### Required Environment Variables

```bash
# Copy .env.example to .env.local
cp .env.example .env.local
```

### Key Variables

```bash
# App Configuration
NEXT_PUBLIC_APP_NAME="Biforst Container Rental"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_CONTACT_EMAIL="sales@biforst.my"

# Development
NODE_ENV="development"
```

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to Vercel
vercel

# Production deployment
vercel --prod
```

### Docker

```bash
# Build Docker image
docker build -t biforst-app .

# Run container
docker run -p 3000:3000 biforst-app
```

### Manual Deployment

```bash
# Build for production
pnpm build

# Start production server
pnpm start
```

## 🔍 Development Workflow

### 1. Feature Development

```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes and test
pnpm dev

# Run quality checks
pnpm pre-commit

# Commit and push
git add .
git commit -m "feat: add new feature"
git push origin feature/new-feature
```

### 2. Code Quality

```bash
# Before committing, always run:
pnpm lint:fix     # Fix linting issues
pnpm format       # Format code
pnpm type-check   # Check TypeScript
pnpm build        # Ensure build works
```

### 3. Testing (when implemented)

```bash
# Run tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Generate coverage report
pnpm test:coverage
```

## 🐛 Troubleshooting

### Common Issues

**Port already in use:**

```bash
# Kill process using port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
pnpm dev -- -p 3001
```

**Node modules issues:**

```bash
# Clean install
rm -rf node_modules
rm pnpm-lock.yaml
pnpm install
```

**TypeScript errors:**

```bash
# Check types
pnpm type-check

# Restart TypeScript server in VS Code
Cmd+Shift+P > "TypeScript: Restart TS Server"
```

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is private and proprietary to Biforst Sdn Bhd.
