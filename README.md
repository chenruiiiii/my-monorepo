# My Monorepo

A modern monorepo project containing a React web application and a Node.js music API backend.

## 📁 Project Structure

```
my-monorepo/
├── apps/
│   ├── web_app_react/          # React frontend application
│   └── node_music/             # Node.js music API backend
├── packages/                   # Shared packages (if any)
├── .eslintrc.js               # ESLint configuration
├── .gitignore                 # Git ignore rules
├── .prettierrc.js             # Prettier configuration
├── package.json               # Root package.json with workspace configuration
├── pnpm-workspace.yaml        # PNPM workspace configuration
├── turbo.json                 # Turbo build system configuration
└── README.md                  # This file
```

## 🚀 Applications

### Web App React
A modern React web application built with:
- **React 19.2.0** - Latest React version
- **TypeScript** - Type-safe development
- **Ant Design** - UI component library
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Styled Components** - CSS-in-JS styling
- **Axios** - HTTP client

### Node Music
A Node.js API backend for music services:
- **Express.js** - Web framework
- **TypeScript** - Type-safe development
- **MongoDB with Mongoose** - Database and ODM
- **CORS** - Cross-origin resource sharing
- **Morgan** - HTTP request logger

## 🛠️ Tech Stack

- **Package Manager**: PNPM
- **Build System**: Turbo
- **Language**: TypeScript
- **Code Quality**: ESLint + Prettier
- **Version Control**: Git

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd my-monorepo
```

2. Install dependencies:
```bash
pnpm install
```

## 🏃‍♂️ Development

### Start all applications in parallel:
```bash
pnpm start
```

### Individual application commands:

#### React Web App
```bash
cd apps/web_app_react
pnpm start          # Start development server
pnpm build          # Build for production
pnpm test           # Run tests
```

#### Node Music API
```bash
cd apps/node_music
pnpm dev            # Start development server with hot reload
pnpm build          # Build TypeScript
pnpm start          # Start production server
```

## 🔧 Scripts

Available root-level scripts:

- `pnpm start` - Start the React web application
- `pnpm build` - Build the React web application
- `pnpm preview` - Preview the built React application
- `pnpm lint` - Run ESLint on packages
- `pnpm format` - Format code with Prettier

## 📝 Code Quality

- **ESLint**: JavaScript/TypeScript linting with React and TypeScript rules
- **Prettier**: Code formatting with consistent style
- **TypeScript**: Type checking across the monorepo

## 🏗️ Build System

This project uses **Turbo** for efficient build orchestration:
- Parallel builds and caching
- Incremental builds
- Dependency-aware task scheduling

## 🌐 Environment Setup

1. Make sure you have Node.js installed (recommended version 18+)
2. Install PNPM globally:
```bash
npm install -g pnpm
```

## 📄 License

ISC License

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📞 Support

For questions or support, please open an issue in the repository.
