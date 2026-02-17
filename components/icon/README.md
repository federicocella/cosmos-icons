# Cosmos Icon Component

A React component for rendering Cosmos SVG icons with consistent styling and accessibility features.

## Features

- **Inline SVG rendering** using react-inlinesvg
- **Customizable size and colors** (stroke color, stroke width)
- **Accessibility support** (aria labels, roles)
- **Sanitization** (optional DOMPurify sanitization)
- **Styled components** for consistent styling

## Installation

### 1. Install Dependencies

```bash
npm install react-inlinesvg styled-components polished dompurify
npm install -D @types/react-inlinesvg @types/dompurify
```

### 2. Copy the Component

Copy the `components/icon` folder to your project:

```bash
cp -r cosmos-icons/components/icon src/components/icon
```

### 3. Copy Icons

Copy the icons folder to your project:

```bash
cp -r cosmos-icons/icons src/components/icons
```

## Usage

### Basic Usage

```tsx
import Icon from './components/icon';
import userIcon from './components/icons/user.svg';

function MyComponent() {
  return <Icon path={userIcon} size={24} strokeColor="#000" />;
}
```

### With Custom Styling

```tsx
<Icon 
  path={userIcon} 
  size={32} 
  strokeColor="#3B82F6" 
  strokeWidth={2}
  ariaLabel="User profile"
/>
```

### With Accessibility

```tsx
<Icon 
  path={userIcon} 
  size={24} 
  strokeColor="#000"
  ariaLabel="View user profile"  // Makes icon accessible
/>
```

### With Sanitization

```tsx
<Icon 
  path={userIcon} 
  size={24} 
  strokeColor="#000"
  sanityCheck={true}  // Sanitizes SVG with DOMPurify
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `path` | `string` | **required** | Path to the SVG icon file |
| `size` | `number` | `24` | Icon size in pixels |
| `strokeColor` | `string` | `'currentColor'` | Stroke color (CSS color value) |
| `strokeWidth` | `number` | `1.5` | Stroke width |
| `ariaLabel` | `string` | `undefined` | Accessibility label (adds role="img") |
| `dataTestId` | `string` | `'icon'` | Test ID for testing |
| `sanityCheck` | `boolean` | `false` | Enable DOMPurify sanitization |
| `className` | `string` | `undefined` | CSS class name |

## TypeScript Support

The component includes full TypeScript support with the `IconProps` interface:

```tsx
import Icon, { IconProps } from './components/icon';
```

## SVG Module Declaration

Add this to your `vite-env.d.ts` or `types.d.ts`:

```typescript
declare module '*.svg' {
  const content: string;
  export default content;
}
```

## Examples

### Navigation Icons

```tsx
import Icon from './components/icon';
import arrowLeftIcon from './components/icons/arrow-left.svg';
import arrowRightIcon from './components/icons/arrow-right.svg';

<Icon path={arrowLeftIcon} size={20} strokeColor="#6B7280" />
<Icon path={arrowRightIcon} size={20} strokeColor="#6B7280" />
```

### Action Icons

```tsx
import Icon from './components/icon';
import plusIcon from './components/icons/plus.svg';
import trashIcon from './components/icons/trash.svg';
import checkIcon from './components/icons/check.svg';

<Icon path={plusIcon} size={16} strokeColor="#10B981" />
<Icon path={trashIcon} size={16} strokeColor="#EF4444" />
<Icon path={checkIcon} size={16} strokeColor="#3B82F6" />
```

### User Icons with Status

```tsx
import Icon from './components/icon';
import userIcon from './components/icons/user.svg';
import checkCircleIcon from './components/icons/check-circle.svg';

<div className="relative">
  <Icon path={userIcon} size={40} strokeColor="#374151" />
  <Icon 
    path={checkCircleIcon} 
    size={16} 
    strokeColor="#10B981"
    className="absolute bottom-0 right-0"
  />
</div>
```

## Customization

### Custom Styling

You can modify `icon.style.ts` to customize default styles:

```typescript
const DEFAULT_SIZE = 24;  // Change default size
const DEFAULT_STROKE_WIDTH = 1.5;  // Change default stroke width
```

### Extending the Component

Create a custom wrapper for specific use cases:

```tsx
import Icon, { IconProps } from './components/icon';

interface AppIconProps extends Omit<IconProps, 'strokeColor'> {
  variant?: 'primary' | 'secondary' | 'danger';
}

const AppIcon: React.FC<AppIconProps> = ({ variant = 'primary', ...props }) => {
  const colors = {
    primary: '#3B82F6',
    secondary: '#6B7280',
    danger: '#EF4444'
  };

  return <Icon strokeColor={colors[variant]} {...props} />;
};
```

## License

MIT
