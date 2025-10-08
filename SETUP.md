# 🚀 Quick Setup Guide

## Prerequisites Check

```bash
# Check Node.js version (requires 18.0+)
node --version

# Check pnpm (recommended)
pnpm --version

# If pnpm not installed:
npm install -g pnpm
```

## 1-Minute Setup

```bash
# Clone & setup
git clone https://github.com/MHasanudin/biforst.my-v2.git
cd biforst.my-v2
pnpm install

# Environment setup
cp .env.example .env.local

# Start development
pnpm dev
```

🎉 Open http://localhost:3000

## Available Commands

### 🔥 Development

```bash
pnpm dev          # Start development server
pnpm dev:turbo    # Start with Turbopack (faster)
pnpm build        # Build for production
pnpm start        # Start production server
```

### 🔍 Code Quality

```bash
pnpm lint         # Check code issues
pnpm lint:fix     # Fix auto-fixable issues
pnpm format       # Format all files
pnpm type-check   # Check TypeScript
pnpm pre-commit   # Run all checks
```

### 🧹 Maintenance

```bash
pnpm clean        # Clean build artifacts
pnpm analyze      # Analyze bundle size
```

## Troubleshooting

**Port in use?**

```bash
pnpm dev -- -p 3001
```

**Dependencies issues?**

```bash
pnpm clean
pnpm install
```

**Need help?**

```bash
pnpm dev --help
```
