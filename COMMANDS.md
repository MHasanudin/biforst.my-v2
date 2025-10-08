# 🏃‍♂️ Run Commands Reference

## Quick Commands Summary

| Command           | Description        | When to Use       |
| ----------------- | ------------------ | ----------------- |
| `pnpm dev`        | Development server | Daily development |
| `pnpm build`      | Production build   | Before deployment |
| `pnpm start`      | Production server  | After build       |
| `pnpm lint:fix`   | Fix code issues    | Before commit     |
| `pnpm format`     | Format code        | Before commit     |
| `pnpm pre-commit` | All quality checks | Before commit     |

## 🔥 Development Commands

### Start Development

```bash
# Standard development (most common)
pnpm dev

# With Turbopack (faster, experimental)
pnpm dev:turbo

# Custom port
pnpm dev -- -p 3001

# With environment
NODE_ENV=development pnpm dev
```

### Development with Debugging

```bash
# With inspector (for debugging)
NODE_OPTIONS='--inspect' pnpm dev

# With specific hostname
pnpm dev -- -H 0.0.0.0

# Verbose output
DEBUG=* pnpm dev
```

## 🏗️ Build Commands

### Production Build

```bash
# Standard build
pnpm build

# Build with bundle analysis
pnpm analyze

# Build with specific environment
NODE_ENV=production pnpm build

# Clean build (removes cache)
pnpm clean && pnpm build
```

### Build Verification

```bash
# Build and immediately start
pnpm build && pnpm start

# Build and check bundle size
pnpm build && ls -la .next/static/chunks/
```

## 🚀 Production Commands

### Start Production Server

```bash
# Standard production start
pnpm start

# With custom port
pnpm start -- -p 8080

# With PM2 (process manager)
pm2 start "pnpm start" --name biforst-app
```

## 🔍 Quality Assurance Commands

### Linting

```bash
# Check for issues
pnpm lint

# Fix auto-fixable issues
pnpm lint:fix

# Lint specific files
pnpm lint -- --file components/**/*.tsx
```

### Formatting

```bash
# Format all files
pnpm format

# Check formatting without fixing
pnpm format:check

# Format specific files
npx prettier --write "components/**/*.tsx"
```

### Type Checking

```bash
# Check TypeScript types
pnpm type-check

# Watch for type changes
pnpm type-check -- --watch

# Type check specific files
npx tsc --noEmit components/ui/button.tsx
```

### Pre-commit Checks

```bash
# Run all quality checks
pnpm pre-commit

# Individual checks
pnpm lint:fix
pnpm format
pnpm type-check
```

## 🧹 Maintenance Commands

### Cleanup

```bash
# Clean build artifacts
pnpm clean

# Deep clean (removes node_modules)
rm -rf node_modules pnpm-lock.yaml
pnpm install

# Clean TypeScript cache
rm -rf .next/cache
```

### Package Management

```bash
# Update dependencies
pnpm update

# Add new dependency
pnpm add package-name

# Add dev dependency
pnpm add -D package-name

# Remove dependency
pnpm remove package-name
```

## 🐳 Docker Commands

```bash
# Build Docker image
docker build -t biforst-app .

# Run container
docker run -p 3000:3000 biforst-app

# Run with environment file
docker run --env-file .env.local -p 3000:3000 biforst-app
```

## 🔧 Environment-Specific Commands

### Development

```bash
NODE_ENV=development pnpm dev
```

### Staging

```bash
NODE_ENV=staging pnpm build
NODE_ENV=staging pnpm start
```

### Production

```bash
NODE_ENV=production pnpm build
NODE_ENV=production pnpm start
```

## 🚨 Emergency Commands

### When Things Break

```bash
# Nuclear option - fresh start
rm -rf node_modules .next pnpm-lock.yaml
pnpm install
pnpm dev

# Fix permission issues
sudo chown -R $(whoami) node_modules

# Kill processes using port 3000
lsof -ti:3000 | xargs kill -9
```

### Performance Issues

```bash
# Analyze bundle size
pnpm analyze

# Check for large files
du -sh .next/static/chunks/*

# Clear Next.js cache
rm -rf .next/cache
```

## 💡 Pro Tips

### Daily Workflow

```bash
# Morning routine
git pull
pnpm install  # if package.json changed
pnpm dev

# Before committing
pnpm pre-commit
git add .
git commit -m "feat: your message"
```

### Performance Monitoring

```bash
# Check bundle size after changes
pnpm build && npx bundlesize

# Lighthouse CI (if configured)
npx lighthouse-ci --upload.target=filesystem
```

### Debugging

```bash
# Debug build issues
DEBUG=next:* pnpm build

# Debug runtime issues
DEBUG=next:* pnpm start
```
