#!/bin/bash

# FlexAPI Complete Repository Setup Script
# Run this script to create the entire FlexAPI project structure

echo "=========================================="
echo "   FlexAPI Repository Setup"
echo "=========================================="
echo ""

# Create project directory
PROJECT_NAME="flexapi"
echo "[1/15] Creating project directory: $PROJECT_NAME"
mkdir -p $PROJECT_NAME
cd $PROJECT_NAME

# Initialize Git
echo "[2/15] Initializing Git repository..."
git init
git checkout -b develop

# Create directory structure
echo "[3/15] Creating directory structure..."
mkdir -p src/components/Sidebar
mkdir -p src/components/Request
mkdir -p src/components/Modals
mkdir -p src/components/AIAssistant
mkdir -p src/utils
mkdir -p assets/icons
mkdir -p assets/screenshots
mkdir -p build
mkdir -p public
mkdir -p scripts
mkdir -p .github/workflows

# Create package.json
echo "[4/15] Creating package.json..."
cat > package.json << 'EOF'
{
  "name": "flexapi",
  "version": "1.0.0",
  "description": "FlexAPI - Portable API Testing Tool with AI Assistant",
  "author": {
    "name": "Your Name",
    "email": "your.email@example.com"
  },
  "license": "MIT",
  "main": "dist-electron/main.js",
  "scripts": {
    "dev": "vite",
    "build": "vite build && electron-builder",
    "build:win": "vite build && electron-builder --win portable",
    "build:mac": "vite build && electron-builder --mac",
    "build:all": "vite build && electron-builder --win portable --mac",
    "preview": "vite preview",
    "electron:dev": "concurrently \"vite\" \"wait-on http://localhost:5173 && electron .\"",
    "postinstall": "electron-builder install-app-deps"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "lucide-react": "^0.263.1",
    "axios": "^1.6.0",
    "js-yaml": "^4.1.0",
    "zustand": "^4.4.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.0",
    "electron": "^28.0.0",
    "electron-builder": "^24.9.0",
    "vite": "^5.0.0",
    "vite-plugin-electron": "^0.28.0",
    "vite-plugin-electron-renderer": "^0.14.5",
    "tailwindcss": "^3.3.0",
    "autoprefixer": "^10.4.16",
    "postcss": "^8.4.32",
    "concurrently": "^8.2.2",
    "wait-on": "^7.2.0"
  }
}
EOF

# Create .gitignore
echo "[5/15] Creating .gitignore..."
cat > .gitignore << 'EOF'
# Dependencies
node_modules/
package-lock.json
yarn.lock

# Build outputs
dist/
dist-electron/
release/
out/
build/

# Development
.vscode/
.idea/
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# OS files
.DS_Store
Thumbs.db
desktop.ini

# Environment
.env
.env.local
.env.development
.env.production

# Electron
*.app
*.exe
*.dmg
*.zip

# User data
FlexAPI-Data/

# Temporary files
*.tmp
*.temp
*.swp
*.swo
*~
EOF

# Create vite.config.js
echo "[6/15] Creating vite.config.js..."
cat > vite.config.js << 'EOF'
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import electron from 'vite-plugin-electron';
import renderer from 'vite-plugin-electron-renderer';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    electron([
      {
        entry: 'src/main.js',
        vite: {
          build: {
            outDir: 'dist-electron',
            rollupOptions: {
              external: ['electron']
            }
          }
        }
      },
      {
        entry: 'src/preload.js',
        onstart(options) {
          options.reload();
        },
        vite: {
          build: {
            outDir: 'dist-electron'
          }
        }
      }
    ]),
    renderer()
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  server: {
    port: 5173,
    strictPort: true
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html')
      }
    }
  }
});
EOF

# Create tailwind.config.js
echo "[7/15] Creating tailwind.config.js..."
cat > tailwind.config.js << 'EOF'
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
EOF

# Create postcss.config.js
echo "[8/15] Creating postcss.config.js..."
cat > postcss.config.js << 'EOF'
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
EOF

# Create index.html
echo "[9/15] Creating index.html..."
cat > index.html << 'EOF'
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/logo.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>FlexAPI - Portable API Testing Tool</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/index.jsx"></script>
  </body>
</html>
EOF

# Create src/index.css
echo "[10/15] Creating src/index.css..."
cat > src/index.css << 'EOF'
@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

code {
  font-family: source-code-pro, Menlo, Monaco, Consolas, 'Courier New',
    monospace;
}

#root {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}
EOF

# Create src/index.jsx
echo "[11/15] Creating src/index.jsx..."
cat > src/index.jsx << 'EOF'
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
EOF

# Create startup scripts
echo "[12/15] Creating startup scripts..."
cat > scripts/start.bat << 'EOF'
@echo off
echo ========================================
echo     FlexAPI - Starting Application
echo ========================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

set "SCRIPT_DIR=%~dp0"
cd /d "%SCRIPT_DIR%\.."

echo [INFO] Checking dependencies...
if not exist "node_modules\" (
    echo [INFO] Installing dependencies...
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to install dependencies!
        pause
        exit /b 1
    )
)

echo [INFO] Starting FlexAPI...
call npm run electron:dev
pause
EOF

cat > scripts/start.sh << 'EOF'
#!/bin/bash

echo "========================================"
echo "    FlexAPI - Starting Application"
echo "========================================"
echo ""

SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR/.."

if ! command -v node &> /dev/null; then
    echo "[ERROR] Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    read -p "Press Enter to exit..."
    exit 1
fi

if [ ! -d "node_modules" ]; then
    echo "[INFO] Installing dependencies..."
    npm install
    if [ $? -ne 0 ]; then
        echo "[ERROR] Failed to install dependencies!"
        read -p "Press Enter to exit..."
        exit 1
    fi
fi

echo "[INFO] Starting FlexAPI..."
npm run electron:dev
EOF

chmod +x scripts/start.sh

# Create LICENSE
echo "[13/15] Creating LICENSE..."
cat > LICENSE << 'EOF'
MIT License

Copyright (c) 2025 FlexAPI

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
EOF

# Create README.md placeholder
echo "[14/15] Creating README.md..."
cat > README.md << 'EOF'
# FlexAPI

Portable API Testing Tool with AI Assistant

## Quick Start

See full documentation in the repository.
EOF

# Create placeholder files
echo "[15/15] Creating placeholder files..."
touch assets/icons/README.md
echo "Place your logo files here:" > assets/icons/README.md
echo "- logo.ico (256x256, Windows)" >> assets/icons/README.md
echo "- logo.icns (macOS)" >> assets/icons/README.md
echo "- logo.png (512x512)" >> assets/icons/README.md
echo "- logo.svg (Vector)" >> assets/icons/README.md

# Git add and commit
echo ""
echo "=========================================="
echo "   Adding files to Git..."
echo "=========================================="
git add .
git commit -m "Initial commit: FlexAPI project structure"

echo ""
echo "=========================================="
echo "   ✅ Setup Complete!"
echo "=========================================="
echo ""
echo "Next steps:"
echo "1. cd $PROJECT_NAME"
echo "2. Add your logo files to assets/icons/"
echo "3. Run: npm install"
echo "4. Run: npm run electron:dev"
echo ""
echo "Repository created on 'develop' branch"
echo "=========================================="
EOF

chmod +x setup-flexapi.sh
