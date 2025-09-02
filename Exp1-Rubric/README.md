# Blog Dashboard

A modern, responsive blog dashboard built with HTML, CSS, and JavaScript following Rubric architecture constraints.

## Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Accessibility**: Full ARIA support, keyboard navigation, and screen reader compatibility
- **Modern UI**: Clean, professional interface with smooth animations
- **Component Architecture**: Modular design following Rubric constraints
- **Mock Data**: Realistic blog post data for demonstration

## Architecture

This project follows Rubric architecture with:
- **Presentation Components**: Pure, props-only components
- **Container Components**: Orchestrating components with state management
- **Utility Functions**: Pure functions for data formatting
- **Type Safety**: TypeScript interfaces for data structures
- **External Stylesheets**: CSS-only styling with design tokens

## Components

- **Dashboard**: Main container orchestrating the layout
- **Header**: Navigation and user information
- **Sidebar**: Navigation menu with responsive behavior
- **Stats**: Dashboard statistics display
- **BlogList**: List of blog posts with view mode switching
- **BlogCard**: Individual blog post cards

## Getting Started

1. Open `index.html` in a modern web browser
2. Or serve locally:
   ```bash
   npm run serve
   ```
   Then visit `http://localhost:8000`

## Validation

Run Rubric validation:
```bash
npm run validate
```

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Accessibility Features

- ARIA labels and live regions
- Keyboard navigation support
- Focus management
- Screen reader compatibility
- High contrast support
- Proper semantic HTML

## Performance Features

- CSS-only animations
- Optimized DOM updates
- Efficient event handling
- Minimal JavaScript footprint
- Responsive images and layouts
