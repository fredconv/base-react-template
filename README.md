# Modern React Template

A modern, modular, mobile-first React template built with Vite, TypeScript, and following SOLID principles.

![App Screenshot](https://github.com/user-attachments/assets/f56e0a82-ca71-469d-b3de-b4fe8ab53ce2)

## 🚀 Tech Stack

- **Framework:** React 19 (Strict Mode)
- **Build Tool:** Vite.js
- **Language:** TypeScript
- **Styling:** Styled Components with Container Queries
- **State Management:** Zustand
- **Data Fetching:** TanStack Query (React Query)
- **Internationalization:** i18next with JSON files (EN/FR)
- **Animations:** Framer Motion

## ✨ Features

- ⚛️ React 19 with Strict Mode
- 🎨 Styled Components with CSS Container Queries
- 🌍 Internationalization (i18n) with JSON files
- 📦 Global state management with Zustand
- 🔄 Efficient data fetching with TanStack Query
- 🎭 Smooth animations with Framer Motion
- 📱 Mobile-first responsive design
- 🏗️ SOLID principles and Logicless Components
- 🎯 TypeScript for type safety
- ⚡ Fast HMR with Vite
- 🧩 Modular component architecture

## 📦 Installation

```bash
npm install
```

## 🛠️ Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

## 🏗️ Build

```bash
npm run build
```

## 👀 Preview

```bash
npm run preview
```

## 🧹 Lint

```bash
npm run lint
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components (Button, Card, Text, Title)
│   ├── Counter.tsx     # Counter component example
│   └── LanguageSwitcher.tsx
├── hooks/              # Custom React hooks
│   └── useCounter.ts   # Counter logic hook
├── store/              # Zustand stores
│   ├── counterStore.ts
│   └── languageStore.ts
├── styles/             # Global styles
│   └── GlobalStyle.ts  # Styled-components global styles
├── i18n/               # Internationalization
│   ├── index.ts        # i18n configuration
│   └── locales/        # Translation files
│       ├── en.json
│       └── fr.json
├── utils/              # Utility functions
│   └── queryClient.ts  # TanStack Query configuration
├── types/              # TypeScript type definitions
├── App.tsx             # Main App component
├── main.tsx            # Application entry point
└── vite-env.d.ts       # Vite type definitions
```

## 🎯 Architecture Principles

### SOLID Principles
- **Single Responsibility:** Each component has one clear purpose
- **Open/Closed:** Components are open for extension but closed for modification
- **Liskov Substitution:** Components can be replaced with their subtypes
- **Interface Segregation:** Small, focused component interfaces
- **Dependency Inversion:** Components depend on abstractions (hooks, stores)

### Logicless Components
- UI components focus solely on presentation
- Business logic is extracted to custom hooks
- State management is handled by Zustand stores
- Components receive data and callbacks as props

## 🎨 Styling with Container Queries

This template uses CSS Container Queries for responsive design, allowing components to adapt based on their container size rather than viewport size.

```typescript
@container main-container (min-width: 500px) {
  font-size: 1.125rem;
}
```

## 🌍 Internationalization

The template includes i18next for multi-language support. Translation files are located in `src/i18n/locales/`.

To add a new language:
1. Create a new JSON file in `src/i18n/locales/`
2. Add the language to the i18n configuration in `src/i18n/index.ts`

## 📸 Screenshots

### English Version
![English](https://github.com/user-attachments/assets/f56e0a82-ca71-469d-b3de-b4fe8ab53ce2)

### French Version
![French](https://github.com/user-attachments/assets/6d201ed2-125b-4375-86fb-faaae485a0d0)

### Interactive Counter
![Counter](https://github.com/user-attachments/assets/e276f02c-3e6f-4331-ab1b-8fe987a96c44)

## 📝 License

MIT

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
