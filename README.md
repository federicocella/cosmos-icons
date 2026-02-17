# Cosmos Icons

A collection of **515+ SVG icons** for use in React projects with the Cosmos design system.

## Installation

### Option 1: Clone the repository

```bash
git clone https://github.com/federicocella/cosmos-icons.git
cd cosmos-icons
```

### Option 2: Use as a submodule

```bash
git submodule add https://github.com/federicocella/cosmos-icons.git src/cosmos-icons
```

### Option 3: Download specific icons

You can download individual icons or the entire collection directly from GitHub.

## Usage

### Option 1: With Cosmos Icon Component (Recommended)

The repository includes a ready-to-use React Icon component with full TypeScript support, accessibility features, and consistent styling.

1. **Install dependencies:**
   ```bash
   npm install react-inlinesvg styled-components polished dompurify
   npm install -D @types/react-inlinesvg @types/dompurify
   ```

2. **Copy the Icon component and icons to your project:**
   ```bash
   cp -r cosmos-icons/components/icon src/components/icon
   cp -r cosmos-icons/icons src/components/icons
   ```

3. **Add TypeScript declarations** (create `src/vite-env.d.ts` or `src/types.d.ts`):
   ```typescript
   declare module '*.svg' {
     const content: string;
     export default content;
   }
   ```

4. **Use the component:**
   ```tsx
   import Icon from './components/icon';
   import userIcon from './components/icons/user.svg';
   
   <Icon path={userIcon} size={24} strokeColor="#000" />
   ```

See [Icon Component Documentation](./components/icon/README.md) for full usage details.

### Option 2: Direct SVG Usage

1. Copy the `icons` folder to your project:
   ```bash
   cp -r cosmos-icons/icons src/components/icons
   ```

2. Import icons in your components:
   ```typescript
   import userIcon from './components/icons/user.svg';
   import calendarIcon from './components/icons/calendar.svg';
   ```

3. Use with react-inlinesvg or your own icon component:
   ```tsx
   import InlineSVG from 'react-inlinesvg';
   
   <InlineSVG src={userIcon} />
   ```

## Icon Component

The included Icon component provides:

- ✅ **Inline SVG rendering** with react-inlinesvg
- ✅ **Customizable styling** (size, stroke color, stroke width)
- ✅ **Accessibility support** (ARIA labels, roles)
- ✅ **Security** (optional DOMPurify sanitization)
- ✅ **TypeScript support** with full type definitions
- ✅ **Styled components** for consistent theming

```tsx
<Icon 
  path={userIcon} 
  size={32} 
  strokeColor="#3B82F6" 
  strokeWidth={2}
  ariaLabel="User profile"
/>
```

See the [Icon Component README](./components/icon/README.md) for complete documentation.

## Icon Naming

Icons use **kebab-case** naming (e.g., `chart-pie.svg`, `user-group.svg`).

## Available Icons

Run the following command to list all available icons:

```bash
npm run list-icons
```

Or manually:
```bash
find icons -name "*.svg" | xargs -I {} basename {} .svg | sort
```

## Common Icons

- **User & People**: `user.svg`, `users.svg`, `user-group.svg`, `user-circle.svg`
- **Communication**: `mail.svg`, `phone.svg`, `chat-lines.svg`, `megaphone.svg`
- **Files & Documents**: `file.svg`, `file-text.svg`, `folder.svg`
- **Navigation**: `arrow-down.svg`, `arrow-up.svg`, `arrow-left.svg`, `arrow-right.svg`
- **Actions**: `plus.svg`, `check.svg`, `trash.svg`, `pencil.svg`
- **Media**: `image.svg`, `video-camera.svg`, `play.svg`
- **Business**: `briefcase.svg`, `building.svg`, `calendar.svg`
- **Settings**: `cog.svg`, `tools.svg`

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
