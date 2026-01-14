# 🎮 Tic Tac Toe - Modern React Implementation

A professional, fully-featured Tic Tac Toe game built with modern web technologies. This project demonstrates clean code architecture, TypeScript best practices, and responsive design principles.

[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.1-38B2AC.svg)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Demo](#demo)
- [Technologies](#technologies)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Game Logic](#game-logic)
- [Testing](#testing)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

This is a modern implementation of the classic Tic Tac Toe game, featuring a clean and intuitive user interface, real-time score tracking, game history, and responsive design that works seamlessly across all devices.

The project is built with a component-based architecture using React and TypeScript, ensuring type safety and maintainability. It showcases best practices in modern web development including:

- **Type-safe development** with TypeScript
- **Component composition** and reusability
- **State management** with React Hooks
- **Responsive design** with Tailwind CSS
- **Clean code architecture** with separation of concerns
- **Unit testing** with Vitest

## ✨ Features

### Core Gameplay
- 🎮 **Full Tic Tac Toe implementation** - Classic 3x3 grid gameplay
- 🎯 **Turn-based system** - Alternating turns between X and O
- 🏆 **Win detection** - Automatic detection of winning combinations
- 🤝 **Draw detection** - Identifies stalemate situations
- ✨ **Visual feedback** - Highlights winning combinations

### User Experience
- 📊 **Real-time score tracking** - Persistent scores for both players and draws
- 📜 **Game history** - Complete timeline of all games played with timestamps
- 🔄 **Quick reset** - Restart current game or reset all statistics
- 📱 **Responsive design** - Optimized for desktop, tablet, and mobile devices
- 🎨 **Modern UI** - Clean, gradient-based design with smooth animations

### Technical Features
- ⚡ **Fast performance** - Built with Vite for lightning-fast development and builds
- 🔒 **Type safety** - Full TypeScript implementation
- 🧪 **Unit tested** - Game logic covered with comprehensive tests
- 📦 **Modular architecture** - Easily maintainable and extensible code

## 🎬 Demo

![Screenshot 2025-03-04 at 7 16 48 PM](https://github.com/user-attachments/assets/7ed79f9c-9144-4870-accd-500085a15592)

![image](https://github.com/user-attachments/assets/5b2813a5-f493-4665-8964-77359b5be93a)

## 🛠 Technologies

### Frontend Framework
- **React 18.3.1** - Modern React with hooks and concurrent features
- **TypeScript 5.5.3** - Type-safe JavaScript with advanced type features

### Styling & UI
- **Tailwind CSS 3.4.1** - Utility-first CSS framework
- **Lucide React 0.344.0** - Beautiful & consistent icon pack
- **PostCSS & Autoprefixer** - CSS processing and vendor prefixing

### Build Tools
- **Vite 5.4.2** - Next-generation frontend tooling
- **@vitejs/plugin-react** - React plugin for Vite with Fast Refresh

### Development Tools
- **ESLint** - Code linting and quality enforcement
- **Vitest** - Fast unit testing framework
- **TypeScript ESLint** - TypeScript-specific linting rules

## 📁 Project Structure

```
devsecops-demo/
├── src/
│   ├── components/          # React components
│   │   ├── Board.tsx        # Game board grid component
│   │   ├── Square.tsx       # Individual square/cell component
│   │   ├── ScoreBoard.tsx   # Score tracking display
│   │   └── GameHistory.tsx  # Game history timeline
│   ├── utils/              # Utility functions
│   │   └── gameLogic.ts    # Core game logic and algorithms
│   ├── __tests__/          # Test files
│   │   └── gameLogic.test.ts
│   ├── App.tsx             # Main application component
│   ├── main.tsx            # Application entry point
│   ├── index.css           # Global styles
│   └── vite-env.d.ts       # Vite type definitions
├── kubernetes/             # Kubernetes deployment configs
│   ├── deployment.yaml
│   ├── service.yaml
│   ├── ingress.yaml
│   └── README.md
├── public/                 # Static assets
├── Dockerfile             # Docker container configuration
├── package.json           # Dependencies and scripts
├── vite.config.ts         # Vite configuration
├── tsconfig.json          # TypeScript configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── eslint.config.js       # ESLint configuration
└── README.md             # This file
```

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16.0 or higher) - [Download here](https://nodejs.org/)
- **npm** (v7.0 or higher) or **yarn** (v1.22 or higher)

Check your versions:
```bash
node --version
npm --version
```

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/MohamedElweza/devsecop-project.git
   cd devsecop-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   or with yarn:
   ```bash
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   or with yarn:
   ```bash
   yarn dev
   ```

4. **Open your browser**
   
   Navigate to `http://localhost:5173` to see the application running.

## 📜 Available Scripts

In the project directory, you can run:

### `npm run dev`
Starts the development server with hot-module replacement.
- Local: `http://localhost:5173`
- Network access available for testing on other devices

### `npm run build`
Creates an optimized production build in the `dist/` directory.
- Minified and optimized for best performance
- Ready for deployment

### `npm run preview`
Preview the production build locally before deploying.

### `npm run lint`
Runs ESLint to check code quality and style.
- Enforces consistent code style
- Catches potential bugs

### `npm run test`
Runs the test suite using Vitest.
- Executes all unit tests
- Generates coverage reports

## 🎲 Game Logic

### Rules

The game implements standard Tic Tac Toe rules:

1. **Turn System**: Player X always starts first, followed by Player O
2. **Winning Condition**: First player to get 3 marks in a row wins
   - Horizontal lines (rows)
   - Vertical lines (columns)
   - Diagonal lines (both directions)
3. **Draw Condition**: If all 9 squares are filled with no winner, the game is a draw
4. **Visual Feedback**: Winning combinations are highlighted in the UI

### Algorithm

The game uses an efficient algorithm to determine winners:

```typescript
// Winning line combinations (indices)
const lines = [
  [0, 1, 2], // Top row
  [3, 4, 5], // Middle row
  [6, 7, 8], // Bottom row
  [0, 3, 6], // Left column
  [1, 4, 7], // Middle column
  [2, 5, 8], // Right column
  [0, 4, 8], // Diagonal \
  [2, 4, 6], // Diagonal /
];
```

The algorithm checks all possible winning combinations after each move, ensuring O(1) time complexity for win detection.

### State Management

- **Board State**: Array of 9 elements representing the grid
- **Turn State**: Boolean tracking current player (X or O)
- **Score State**: Object tracking wins and draws
- **History State**: Array of completed games with timestamps
- **Game Status**: Enum for 'playing', 'won', or 'draw' states

## 🧪 Testing

The project includes comprehensive unit tests for game logic:

```bash
npm run test
```

Tests cover:
- ✅ Win detection for all possible combinations
- ✅ Draw detection
- ✅ Invalid move prevention
- ✅ Game state transitions

## 🚢 Deployment

### Docker Deployment

Build and run with Docker:

```bash
# Build the image
docker build -t tic-tac-toe .

# Run the container
docker run -p 8080:80 tic-tac-toe
```

### Kubernetes Deployment

Deploy to Kubernetes cluster:

```bash
# Apply configurations
kubectl apply -f kubernetes/

# Check deployment status
kubectl get deployments
kubectl get services
kubectl get ingress
```

See [kubernetes/README.md](kubernetes/README.md) for detailed instructions.

### Static Hosting

The production build can be deployed to any static hosting service:

- **Vercel**: `npm run build && vercel --prod`
- **Netlify**: Drag and drop `dist/` folder or connect to Git
- **GitHub Pages**: Use `gh-pages` branch workflow
- **AWS S3**: Upload `dist/` contents to S3 bucket

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Coding Standards

- Follow the existing code style
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Mohamed Elweza**
- GitHub: [@MohamedElweza](https://github.com/MohamedElweza)

## 🙏 Acknowledgments

- Original concept inspired by classic Tic Tac Toe
- Built with modern web development best practices
- Icons provided by [Lucide](https://lucide.dev/)

---

⭐ If you found this project helpful, please consider giving it a star on GitHub!

