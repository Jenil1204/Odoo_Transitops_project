# TransitOps Theme Context & UI Guide

This document explains how the theme system works and how to use the improved UI components in the TransitOps Platform frontend.

## 🎨 Theme System Overview

The application uses a comprehensive theme context system that provides:
- **Light and Dark Modes**: Seamless switching between light and dark themes
- **Theme Persistence**: Theme preference is saved to localStorage
- **CSS Variables**: Dynamic color variables that update based on the current theme
- **Consistent Styling**: Tailwind CSS with enhanced dark mode support

### Theme Colors

#### Light Mode
```javascript
{
  bg: { primary, secondary, tertiary, card, hover },
  text: { primary, secondary, tertiary, inverse },
  border: '#e2e8f0',
  accent: { primary, secondary, success, warning, danger }
}
```

#### Dark Mode
Automatically adjusted for optimal contrast and readability.

## 🚀 Using the Theme Context

### Basic Setup (Already Done)
The `ThemeProvider` wraps the entire app in `main.jsx`:

```jsx
import { ThemeProvider } from './context/ThemeContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <ThemeProvider>
    <App />
  </ThemeProvider>
);
```

### Using Theme in Components

```jsx
import { useTheme } from '../context/ThemeContext';

function MyComponent() {
  const { theme, toggleTheme, colors, isDark } = useTheme();

  return (
    <div>
      <button onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'dark' : 'light'} mode
      </button>
      <p>Current theme: {theme}</p>
      <p>Is dark mode? {isDark ? 'Yes' : 'No'}</p>
    </div>
  );
}
```

### Theme Hook Properties

| Property | Type | Description |
|----------|------|-------------|
| `theme` | `'light' \| 'dark'` | Current theme mode |
| `toggleTheme` | `() => void` | Switch between light and dark |
| `colors` | `ThemeColors` | Color palette object for current theme |
| `isDark` | `boolean` | Quick check if dark mode is active |

## 🎯 UI Components

### KpiCard
Displays key performance indicators with optional icons and trends.

```jsx
import KpiCard from '../components/KpiCard';
import { Truck } from 'lucide-react';

<KpiCard 
  label="Available Vehicles"
  value={42}
  icon={Truck}
  accent="highlight"  // 'default', 'highlight', 'success', 'warning', 'danger'
  trend={{ positive: true, value: 12 }}  // Optional
  note="Last updated 5 min ago"  // Optional
/>
```

**Accent Types:**
- `default`: Light gray background with border
- `highlight`: Blue gradient
- `success`: Green gradient
- `warning`: Orange gradient
- `danger`: Red gradient

### Modal
A centered modal dialog with backdrop blur.

```jsx
import Modal from '../components/Modal';
import { useState } from 'react';

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>
      
      <Modal
        title="Dialog Title"
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      >
        <p>Modal content goes here</p>
      </Modal>
    </>
  );
}
```

### StatusBadge
Display status indicators with automatic color coding.

```jsx
import StatusBadge from '../components/StatusBadge';

// Available statuses:
<StatusBadge status="Available" size="md" />      {/* Green */}
<StatusBadge status="On Trip" size="md" />        {/* Blue */}
<StatusBadge status="Maintenance" size="md" />    {/* Amber */}
<StatusBadge status="Completed" size="md" />      {/* Green */}
<StatusBadge status="Pending" size="md" />        {/* Blue */}

// Sizes: 'sm', 'md', 'lg'
```

### Navbar
Enhanced navigation bar with theme toggle, search, and notifications.

Features:
- Theme toggle button
- Command palette search (Ctrl + K)
- Notification bell
- Mobile responsive menu
- User profile display
- Quick logout

### Sidebar
Collapsible navigation sidebar with role-based menu items.

Features:
- Smooth collapse/expand animation
- Gradient active state
- Role-specific navigation
- Quick summary card
- Mobile responsive

## 📐 Layout & Styling Classes

### Page Layout
```jsx
<section className="page-shell">
  <div className="page-header">
    <p className="eyebrow">Section label</p>
    <h1>Page Title</h1>
    <p>Description text</p>
  </div>
</section>
```

### Cards
```jsx
<div className="card-panel">
  {/* Content */}
</div>
```

### Buttons
```jsx
<button className="primary-button">Primary</button>
<button className="secondary-button">Secondary</button>
<button className="action-button">Action</button>
```

### Grids
```jsx
<div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
  {/* Cards */}
</div>
```

## 🌙 Dark Mode Styling

All components automatically respond to dark mode using Tailwind's `dark:` prefix.

Example:
```jsx
<div className="bg-white dark:bg-slate-800">
  Content
</div>
```

CSS Variables are also available:
```css
.my-class {
  background-color: var(--color-bg-primary);
  color: var(--color-text-primary);
  border-color: var(--color-border);
}
```

## 🎨 Color Palette Reference

### Accent Colors
- **Primary**: `#3b82f6` (light) / `#60a5fa` (dark)
- **Secondary**: `#06b6d4` (light) / `#22d3ee` (dark)
- **Success**: `#10b981` (light) / `#34d399` (dark)
- **Warning**: `#f59e0b` (light) / `#fbbf24` (dark)
- **Danger**: `#ef4444` (light) / `#f87171` (dark)

### Background Colors
- **Primary**: `#f8fafc` (light) / `#0f172a` (dark)
- **Secondary**: `#f1f5f9` (light) / `#1e293b` (dark)
- **Tertiary**: `#e2e8f0` (light) / `#334155` (dark)

## 📱 Responsive Design

All components use Tailwind's responsive breakpoints:

```jsx
<div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
  {/* Mobile: 1 column */}
  {/* Tablet: 2 columns */}
  {/* Desktop: 3 columns */}
</div>
```

## ✨ Best Practices

1. **Always use theme context** for custom colors instead of hardcoding
2. **Use semantic button classes**: `primary-button`, `secondary-button`, `action-button`
3. **Leverage Tailwind classes** for responsive design
4. **Test in both light and dark modes** when adding new features
5. **Use `dark:` prefix** for dark mode specific styles
6. **Keep accessibility** in mind with proper contrast ratios

## 🔧 Adding New Theme Colors

To add new theme colors, update `ThemeContext.jsx`:

```javascript
// In themeColors object
light: {
  accent: {
    primary: '#3b82f6',
    myNewColor: '#my-color-code',  // Add here
  }
}
```

Then update CSS variables in `styles.css` and use via `--color-accent-myNewColor`.

## 📋 File Structure

```
frontend/
├── src/
│   ├── context/
│   │   └── ThemeContext.jsx          # Theme provider & hook
│   ├── components/
│   │   ├── KpiCard.jsx               # KPI display card
│   │   ├── Modal.jsx                 # Modal dialog
│   │   ├── StatusBadge.jsx           # Status indicator
│   │   ├── Navbar.jsx                # Top navigation
│   │   └── Sidebar.jsx               # Side navigation
│   ├── styles.css                    # Global styles with theme vars
│   └── App.jsx                       # App layout
└── THEME_USAGE.md                    # This file
```

## 🐛 Troubleshooting

### Theme not persisting
- Check browser's localStorage is enabled
- Verify ThemeProvider wraps the entire app

### Colors not updating
- Ensure CSS variables are set in `styles.css`
- Clear browser cache
- Check dark mode is properly activated

### Dark mode not working
- Verify `html.dark` class is added to document root
- Check Tailwind `darkMode: 'class'` in config

---

**Happy theming! 🎨**
