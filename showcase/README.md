# Luhn Mod N Showcase

This is the GitHub Pages showcase site for **Luhn Mod N**, the enterprise-grade check digit algorithm implementation for TypeScript. Built with React, TypeScript, and Vite.

## About Luhn Mod N

Luhn Mod N provides:
- **Multi-Base Support** - Works with bases 2 through 16 (binary to hexadecimal)
- **Error Detection** - Detects single-digit errors and transposition errors
- **Type-Safe** - Full TypeScript support with generics for arrays, strings, numbers, and BigInts
- **Zero Dependencies** - No external runtime dependencies
- **Enterprise Architecture** - SOLID principles, dependency injection, factory pattern
- **Comprehensive Testing** - 100% test coverage with unit and integration tests

## Development

```bash
cd showcase
yarn install
yarn dev
```

Visit `http://localhost:5173` to see the site.

## Building

```bash
yarn build
```

The built site will be in the `dist` directory.

## Deployment

The site is automatically deployed to GitHub Pages when changes are pushed to the `main` branch. The deployment is handled by the `.github/workflows/deploy-showcase.yml` workflow.

## Technology Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Framer Motion** - Animations
- **React Icons** - Icon library
- **React Intersection Observer** - Scroll animations

## Structure

- `/src/components` - React components
- `/src/assets` - Static assets
- `/public` - Public files
- `index.html` - Entry HTML file
- `vite.config.ts` - Vite configuration

## Learn More

- [Luhn Mod N Repository](https://github.com/Digital-Defiance/Luhn-mod-n-ts)
- [NPM Package](https://www.npmjs.com/package/@digitaldefiance/luhn-mod-n)
