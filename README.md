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

### In React Projects

1. Copy the `icons` folder to your project:
   ```bash
   cp -r cosmos-icons/icons src/components/icons
   ```

2. Import icons in your components:
   ```typescript
   import userIcon from './components/icons/user.svg';
   import calendarIcon from './components/icons/calendar.svg';
   ```

3. Use with your icon component (e.g., react-inlinesvg):
   ```tsx
   import Icon from 'react-inlinesvg';
   
   <Icon src={userIcon} />
   ```

### With Cosmos Icon Component

If you're using the Cosmos Icon component:

```typescript
import Icon from '@cosmos/components/icon/icon';
import userIcon from '@cosmos/components/icon/icons/user.svg';

<Icon path={userIcon} size={24} strokeColor="#000" />
```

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
