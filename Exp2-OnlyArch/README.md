# PhD Student Personal Website

A modern, responsive personal website for a PhD student in Computer Science, built with React, TypeScript, and Tailwind CSS following strict architectural principles.

## 🏗️ Architecture

This project follows a strict layered architecture as defined in `ARCHITECTURE.yaml`:

- **Components Layer**: React components following presentation/container patterns
- **Stores Layer**: Zustand-based state management
- **Services Layer**: Business logic and data transformation
- **Data Layer**: Mock data access layer
- **Utils Layer**: Pure utility functions
- **Types Layer**: TypeScript type definitions

## 🚀 Features

- **Modern Design**: Clean, professional design with smooth animations
- **Responsive**: Mobile-first design that works on all devices
- **Performance**: Optimized with lazy loading and efficient state management
- **Accessibility**: Built with accessibility best practices
- **Type Safety**: Full TypeScript coverage

## 📱 Sections

- **Hero**: Introduction and profile overview
- **Research**: Research interests and featured projects
- **Publications**: Academic publications with filtering
- **CV**: Education, experience, and awards
- **Contact**: Contact form and social links

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Linting**: ESLint

## 🏃‍♂️ Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview production build**:
   ```bash
   npm run preview
   ```

## 🔧 Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components
│   ├── layout/         # Layout components
│   └── sections/       # Page sections
├── stores/             # Zustand stores
├── services/           # Business logic
├── data/               # Mock data layer
├── types/              # TypeScript types
├── utils/              # Utility functions
└── main.tsx            # Entry point
```

## 🎨 Customization

To customize this website for your own profile:

1. Update the mock data in `src/data/`
2. Replace the profile image URL
3. Modify colors in `tailwind.config.js`
4. Update contact information and social links

## 📄 License

This project is open source and available under the MIT License.
