# TypeScript Practice - ts-practice-01

A comprehensive TypeScript learning project featuring 20 practice tasks covering fundamental and intermediate TypeScript concepts.

## Project Overview

This project is designed to help developers master TypeScript through hands-on practice with real-world scenarios. It includes tasks covering interfaces, types, functions, async operations, and more.

## Tech Stack

- **TypeScript** ~5.9.3 - Typed superset of JavaScript
- **Vite** ^7.2.4 - Fast build tool and development server
- **Axios** ^1.13.2 - HTTP client for API requests

## Project Structure

```
src/
├── main.ts          # Entry point that imports all tasks
├── task-1.ts        # Interface basics
├── task-2.ts        # Task 2
├── task-3.ts        # Task 3
├── task-4.ts        # Task 4
├── task-5.ts        # Function interfaces and type extraction
├── task-6.ts        # Task 6
├── task-7.ts        # Task 7
├── task-8.ts        # Task 8
├── task-9.ts        # Task 9
├── task-10.ts       # Task 10
├── task-11.ts       # Task 11
├── task-12.ts       # Task 12
├── task-13.ts       # Task 13
├── task-14.ts       # Task 14
├── task-15.ts       # Task 15
├── task-16.ts       # Task 16
├── task-17.ts       # Task 17
├── task-18.ts       # Task 18
├── task-19.ts       # Task 19
├── task-20.ts       # Task 20
├── style.css        # Styles
└── vite-env.d.ts    # Vite client types

Configuration Files:
├── index.html       # HTML entry point
├── package.json     # Project dependencies and scripts
├── tsconfig.json    # TypeScript configuration
├── prettierc.json   # Code formatting configuration
└── vite.config.ts   # Vite configuration (if present)
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher recommended)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install
```

## Available Scripts

### Development
```bash
npm run dev
```
Starts the development server with hot module replacement. Open your browser to the URL shown in the terminal (typically `http://localhost:5173`).

### Build
```bash
npm run build
```
Compiles TypeScript and bundles the project for production using Vite.

### Preview
```bash
npm run preview
```
Previews the production build locally before deployment.

## TypeScript Configuration

The project is configured with strict TypeScript settings:
- **Target**: ES2022
- **Module**: ESNext
- **Strict Mode**: Enabled
- **Module Resolution**: Bundler
- **No Unused Locals**: Enabled
- **No Unused Parameters**: Enabled
- **No Fallthrough Cases**: Enabled

These settings ensure high code quality and catch potential bugs during development.

## Learning Path

The tasks progress through various TypeScript concepts:

1. **Tasks 1-5**: Interfaces, type definitions, and basic type extraction
2. **Tasks 6-10**: Advanced type operations and generics
3. **Tasks 11-15**: Advanced types and utility types
4. **Tasks 16-20**: Real-world scenarios and async operations

Each task builds upon previous knowledge, allowing you to gradually master TypeScript.

## Usage

Tasks are automatically imported in `src/main.ts`. When you run the development server, all tasks execute and log their output to the browser console. You can:

- View console output in the browser DevTools (F12)
- Edit task files to modify implementations
- Save changes to see hot module replacement in action
- Check TypeScript compilation errors in the terminal

## Code Formatting

The project uses Prettier for consistent code formatting. Configuration is in `prettierc.json`.

## Dependencies

- **axios**: HTTP client for making API requests used in certain practice tasks
- **typescript**: TypeScript compiler
- **vite**: Modern build tool and development server

## Contributing

These are practice exercises. Feel free to:
- Modify task implementations
- Add console logs to understand behavior
- Experiment with different solutions
- Extend tasks with additional features

## Learning Resources

- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Documentation](https://vitejs.dev/)
- [Axios Documentation](https://axios-http.com/)

## License

This project is a learning resource from GoIt courses.

---

**Happy Learning!** 🚀
