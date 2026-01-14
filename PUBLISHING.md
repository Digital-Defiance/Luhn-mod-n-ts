# Publishing to NPM

## Prerequisites

1. Create an NPM account at https://www.npmjs.com/signup
2. Login to NPM: `npm login`

## Before Publishing

1. **Update package.json**:
   - Set your author name and email
   - Update repository URL
   - Choose a unique package name (check availability: `npm search luhn-mod-n-ts`)

2. **Verify package contents**:
   ```bash
   yarn build
   npm pack --dry-run
   ```

3. **Run tests**:
   ```bash
   yarn test
   ```

4. **Check package size**:
   ```bash
   npm pack
   tar -xzf luhn-mod-n-ts-1.0.0.tgz
   du -sh package
   rm -rf package luhn-mod-n-ts-1.0.0.tgz
   ```

## Publishing

### First Release

```bash
# Build and test
yarn build
yarn test

# Publish to NPM
npm publish
```

### Subsequent Releases

```bash
# Update version (choose one)
npm version patch  # 1.0.0 -> 1.0.1
npm version minor  # 1.0.0 -> 1.1.0
npm version major  # 1.0.0 -> 2.0.0

# Publish
npm publish
```

## Post-Publishing

1. **Verify installation**:
   ```bash
   npm install luhn-mod-n-ts
   ```

2. **Add badges to README**:
   ```markdown
   [![npm version](https://badge.fury.io/js/luhn-mod-n-ts.svg)](https://www.npmjs.com/package/luhn-mod-n-ts)
   [![npm downloads](https://img.shields.io/npm/dm/luhn-mod-n-ts.svg)](https://www.npmjs.com/package/luhn-mod-n-ts)
   ```

## Package Contents

The published package includes:
- `dist/` - Compiled JavaScript and TypeScript declarations
- `README.md` - Documentation
- `LICENSE` - MIT license
- `package.json` - Package metadata

## Troubleshooting

- **Name taken**: Choose a different package name or use scoped package `@yourname/luhn-mod-n-ts`
- **Permission denied**: Run `npm login` again
- **Build errors**: Ensure `yarn build` completes successfully
