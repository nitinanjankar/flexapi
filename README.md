# FlexAPI

<div align="center">
  <img src="assets/icons/logo.png" alt="FlexAPI Logo" width="200"/>
  
  <h3>Portable API Testing Tool with AI Assistant</h3>
  
  <p><strong>Test APIs Anywhere • No Installation Required • AI-Powered</strong></p>
  
  [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
  [![Version](https://img.shields.io/badge/version-1.0.0-green.svg)]()
  [![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS-lightgrey.svg)]()
  [![Made with Electron](https://img.shields.io/badge/Made%20with-Electron-47848f.svg)](https://www.electronjs.org/)
  [![React](https://img.shields.io/badge/React-18.2-61dafb.svg)](https://react.dev/)
</div>

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Download & Installation](#-download--installation)
- [Quick Start Guide](#-quick-start-guide)
- [Usage](#-usage)
- [Development](#-development)
- [Building from Source](#-building-from-source)
- [Project Structure](#-project-structure)
- [Tech Stack](#-tech-stack)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)
- [Support](#-support)

---

## 🌟 Overview

**FlexAPI** is a modern, portable API testing tool designed for developers who need a powerful, yet lightweight solution for testing REST APIs. Unlike traditional API testing tools that require installation, FlexAPI runs directly from anywhere - your desktop, USB drive, or cloud storage.

### **Why FlexAPI?**

- 🚀 **Truly Portable** - No installation, no admin rights, run from USB
- 🤖 **AI-Powered** - Smart assistant for request generation and testing
- 🎨 **Beautiful UI** - Clean, Postman-like interface
- 🔒 **Privacy First** - All data stored locally, fully offline
- ⚡ **Fast & Lightweight** - Quick startup, low memory footprint
- 🌍 **Cross-Platform** - Works on Windows and macOS

---

## ✨ Features

### **Core API Testing**
- ✅ Full HTTP method support (GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS)
- ✅ Request builder with params, headers, body, and authorization
- ✅ Multiple body formats (JSON, XML, form-data, raw, binary)
- ✅ Response viewer with syntax highlighting
- ✅ Pre-request and test scripts (JavaScript)
- ✅ Variable support with {{variable}} syntax

### **Collections Management**
- 📁 Organize APIs in collections and folders
- 📂 Nested folder structure (folders within folders)
- 🔄 Drag & drop organization
- 💾 Save and reuse requests
- 📤 Export/Import collections
- 🏷️ Add descriptions and documentation

### **Environment Variables**
- 🌍 Multiple environments (Dev, Staging, Production)
- 🌐 Global environment for universal variables
- 🔐 Secret variables (masked values)
- 📥 Import/Export environments
- 🔄 Quick environment switching
- 🎯 Variable scoping and inheritance

### **Import/Export Capabilities**
- 📥 **Import From:**
  - Postman Collections (v2, v2.1)
  - OpenAPI/Swagger (2.0, 3.0)
  - cURL commands
  - Raw JSON
  
- 📤 **Export To:**
  - Native FlexAPI format (JSON)
  - Postman Collection v2.1
  - OpenAPI 3.0 specification
  - Code snippets (Python, JavaScript, cURL)

### **AI Assistant** 🤖
- 💡 Generate API requests from natural language
- 🔍 Explain responses and errors in plain English
- ✨ Auto-generate test scripts
- 💻 Convert requests to code (20+ languages)
- 📝 Create documentation from collections
- 🎯 Suggest missing tests and validations
- 🔧 Debug and troubleshoot API issues

### **Authentication Support**
- 🔑 Bearer Token
- 🔐 Basic Authentication
- 🎟️ API Key
- 🔓 OAuth 2.0
- 🔒 Custom headers

### **Developer Tools**
- 📜 Request history
- 🔍 Search across collections
- ⌨️ Keyboard shortcuts
- 🎨 Dark/Light mode (coming soon)
- 📊 Response time tracking
- 📁 Folder-based organization

---

## 📸 Screenshots

### Main Interface
![FlexAPI Main Interface](assets/screenshots/main-interface.png)
*Clean, intuitive interface inspired by Postman*

### Collections Management
![Collections](assets/screenshots/collections.png)
*Organize your APIs with nested folders*

### Environments
![Environments](assets/screenshots/environments.png)
*Manage multiple environments with global variables*

### AI Assistant
![AI Assistant](assets/screenshots/ai-assistant.png)
*Get intelligent help with API testing*

---

## 💾 Download & Installation

### **Quick Start (Recommended)**

#### **For Windows Users:**

1. **Download** the latest release:
   ```
   FlexAPI-1.0.0-Windows-Portable.exe
   ```

2. **Run** the executable - that's it! No installation needed.

3. **First Launch:**
   - Double-click `FlexAPI-1.0.0-Windows-Portable.exe`
   - FlexAPI will create a `FlexAPI-Data` folder next to the executable
   - All your collections, environments, and settings are stored there

4. **Portable Usage:**
   - Copy the `.exe` and `FlexAPI-Data` folder to a USB drive
   - Run from anywhere, anytime
   - Your data travels with you

#### **For macOS Users:**

1. **Download** the latest release:
   ```
   FlexAPI-1.0.0-macOS.zip
   ```

2. **Extract** the zip file

3. **Move** `FlexAPI.app` to your Applications folder (or anywhere)

4. **First Launch:**
   - Right-click on `FlexAPI.app`
   - Select "Open" (required first time to bypass Gatekeeper)
   - Click "Open" in the security dialog

5. **Subsequent Launches:**
   - Just double-click `FlexAPI.app`

### **System Requirements**

**Minimum:**
- Windows 10 (64-bit) or macOS 10.13+
- 4 GB RAM
- 200 MB disk space
- Internet connection (for AI features only)

**Recommended:**
- Windows 11 or macOS 12+
- 8 GB RAM
- 500 MB disk space

---

## 🚀 Quick Start Guide

### **1. Launch FlexAPI**
- **Windows:** Double-click the `.exe` file
- **macOS:** Open the `.app` from Applications

### **2. Create Your First Collection**
```
1. Click "Collections" tab in the sidebar
2. Click "New" button
3. Enter collection name (e.g., "My API")
4. Click "Create"
```

### **3. Add a Request**
```
1. Select your collection
2. Click the "+" icon or right-click → "Add Request"
3. Enter request details:
   - Method: GET
   - URL: https://api.example.com/users
4. Click "Send"
```

### **4. Save & Organize**
```
1. Click "Save" after sending a request
2. Organize with folders (right-click collection → "Add Folder")
3. Drag & drop to reorganize
```

### **5. Use Variables**
```
1. Go to "Environments" tab
2. Click "New" to create environment
3. Add variables:
   - base_url = https://api.example.com
4. Use in requests: {{base_url}}/users
```

### **6. Try the AI Assistant**
```
1. Click the "AI" button (top-right)
2. Ask: "Generate a POST request to create a user"
3. AI creates the request with proper structure
4. Click "Send" to test
```

---

## 📚 Usage

### **Working with Collections**

#### **Creating Collections**
```
Collections Tab → New Button
├── Collection Name: "Users API"
├── Parent Directory: Root or select existing folder
└── Create as folder: ☑️ (to allow sub-collections)
```

#### **Organizing Requests**
- **Add Folder:** Right-click collection → "Add Folder"
- **Add Request:** Click "+" or right-click → "Add Request"
- **Nested Structure:** Create folders within folders
- **Drag & Drop:** Reorganize by dragging items

#### **Importing Collections**
```
Collections Tab → Import Button
├── Select Source:
│   ├── Postman Collection (v2/v2.1)
│   ├── OpenAPI/Swagger (2.0/3.0)
│   ├── cURL command
│   └── JSON file
├── Choose File or Paste Text
└── Select Destination Folder
```

### **Managing Environments**

#### **Environment Types**

1. **Global Environment** (Purple Badge)
   - Variables available everywhere
   - Cannot be deleted
   - Use for API version, timeouts, etc.

2. **Custom Environments** (Blue Badge)
   - Environment-specific variables
   - Switch between Dev/Staging/Prod
   - Can be exported/imported

#### **Creating Environment**
```
Environments Tab → New Button
├── Environment Name: "Development"
├── Add Variables:
│   ├── base_url: http://localhost:3000
│   ├── api_key: dev_key_12345
│   └── timeout: 5000
└── Create
```

#### **Importing Environment Variables**
```
Environments Tab → Import Button
├── Select File (JSON)
├── Import Into:
│   ├── Create New Environment
│   ├── Global Environment
│   └── Existing Environment (merges variables)
└── Import
```

#### **Using Variables**
```
URL: {{base_url}}/users/{{user_id}}
Headers: Authorization: Bearer {{api_token}}
Body: {"version": "{{api_version}}"}
```

### **Request Configuration**

#### **Params Tab**
Add query parameters:
```
Key: page     | Value: 1      | Description: Page number
Key: limit    | Value: 10     | Description: Items per page
```

#### **Authorization Tab**
Select authentication method:
- **Bearer Token:** Enter token or use `{{token_variable}}`
- **Basic Auth:** Username and password
- **API Key:** Header or query parameter
- **OAuth 2.0:** Configure OAuth flow

#### **Headers Tab**
Add custom headers:
```
Content-Type: application/json
Accept: application/json
X-API-Key: {{api_key}}
```

#### **Body Tab**
Choose body type:
- **none:** No request body
- **form-data:** Multipart form data
- **x-www-form-urlencoded:** URL encoded
- **raw:** JSON, XML, Text, HTML, JavaScript
- **binary:** File upload
- **GraphQL:** GraphQL query

#### **Pre-request Script**
JavaScript executed before sending:
```javascript
// Set dynamic timestamp
pm.environment.set("timestamp", Date.now());

// Generate random ID
const randomId = Math.floor(Math.random() * 1000);
pm.variables.set("randomId", randomId);

// Log for debugging
console.log("Request sent at:", new Date());
```

#### **Tests Tab**
JavaScript for response validation:
```javascript
// Check status code
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

// Validate response structure
pm.test("Response has users array", function () {
    const data = pm.response.json();
    pm.expect(data).to.have.property('users');
    pm.expect(data.users).to.be.an('array');
});

// Extract data for next request
pm.test("Save user ID", function () {
    const data = pm.response.json();
    pm.environment.set("user_id", data.users[0].id);
});
```

### **AI Assistant Features**

#### **Request Generation**
```
You: "Create a POST request to add a new user with name, email, and role"

AI: Generates complete request:
- Method: POST
- URL: {{base_url}}/users
- Headers: Content-Type: application/json
- Body: {
    "name": "John Doe",
    "email": "john@example.com",
    "role": "admin"
  }
```

#### **Error Explanation**
```
Response: 401 Unauthorized

AI: "This error indicates your authentication token is invalid or expired. 
     Possible solutions:
     1. Check if the token is correctly formatted
     2. Verify the token hasn't expired
     3. Ensure you're using 'Bearer' prefix if required"
```

#### **Test Generation**
```
You: "Generate tests for this user creation endpoint"

AI: Creates test scripts:
- Status code validation
- Response structure checks
- Data type verification
- Error handling tests
```

#### **Code Conversion**
```
You: "Convert this request to Python"

AI: Generates Python code using requests library
- Includes imports
- Handles authentication
- Proper error handling
- Comments for clarity
```

### **Keyboard Shortcuts**

| Action | Windows/Linux | macOS |
|--------|---------------|-------|
| Send Request | `Ctrl + Enter` | `⌘ + Enter` |
| Save Request | `Ctrl + S` | `⌘ + S` |
| New Request | `Ctrl + N` | `⌘ + N` |
| Search | `Ctrl + F` | `⌘ + F` |
| Toggle AI | `Ctrl + I` | `⌘ + I` |
| Close Modal | `Esc` | `Esc` |

---

## 🛠️ Development

### **Prerequisites**

Before you begin, ensure you have:
- **Node.js** 18.x or higher ([Download](https://nodejs.org/))
- **npm** 9.x or higher (comes with Node.js)
- **Git** ([Download](https://git-scm.com/))
- Code editor (VS Code recommended)

### **Clone the Repository**

```bash
# Clone from GitHub
git clone https://github.com/yourusername/flexapi.git
cd flexapi

# Switch to develop branch
git checkout develop
```

### **Install Dependencies**

```bash
# Install all dependencies
npm install

# This will install:
# - React & React DOM
# - Electron
# - Vite (build tool)
# - Tailwind CSS
# - Lucide React (icons)
# - Other dev dependencies
```

### **Run Development Server**

```bash
# Option 1: Use npm script
npm run electron:dev

# Option 2: Use startup scripts
# Windows:
scripts\start.bat

# macOS/Linux:
./scripts/start.sh
```

The application will:
1. Start Vite dev server on `http://localhost:5173`
2. Launch Electron window with hot-reload
3. Open DevTools automatically

### **Development Workflow**

```bash
# 1. Create a new feature branch
git checkout -b feature/my-new-feature

# 2. Make changes to the code
# Edit files in src/

# 3. Test your changes
npm run electron:dev

# 4. Commit your changes
git add .
git commit -m "Add new feature: description"

# 5. Push to repository
git push origin feature/my-new-feature

# 6. Create Pull Request on GitHub
```

### **Project Scripts**

```bash
# Development
npm run dev              # Run Vite dev server only
npm run electron:dev     # Run full Electron app with hot-reload

# Building
npm run build           # Build app (Vite + Electron Builder)
npm run build:win       # Build Windows portable executable
npm run build:mac       # Build macOS application
npm run build:all       # Build for all platforms

# Testing
npm run preview         # Preview production build

# Utilities
npm run postinstall     # Install app dependencies (runs automatically)
```

---

## 🔨 Building from Source

### **Build Requirements**

**For Windows builds:**
- Windows 10/11 or Linux with Wine
- Node.js 18+
- 2 GB free disk space

**For macOS builds:**
- macOS 10.13+ (required for signing)
- Xcode Command Line Tools
- Node.js 18+
- 2 GB free disk space

### **Build Instructions**

#### **1. Prepare for Build**

```bash
# Ensure you're on the correct branch
git checkout develop

# Pull latest changes
git pull origin develop

# Clean install dependencies
rm -rf node_modules package-lock.json
npm install

# Update version in package.json if needed
# Edit package.json: "version": "1.0.0"
```

#### **2. Add Logo Assets**

Place your logo files in `assets/icons/`:
```
assets/icons/
├── logo.ico       # 256x256 for Windows
├── logo.icns      # macOS icon bundle
├── logo.png       # 512x512 high-res
└── logo.svg       # Vector (optional)
```

**Create .icns from PNG (macOS):**
```bash
# Using iconutil (macOS only)
mkdir icon.iconset
sips -z 16 16     logo.png --out icon.iconset/icon_16x16.png
sips -z 32 32     logo.png --out icon.iconset/icon_16x16@2x.png
sips -z 32 32     logo.png --out icon.iconset/icon_32x32.png
sips -z 64 64     logo.png --out icon.iconset/icon_32x32@2x.png
sips -z 128 128   logo.png --out icon.iconset/icon_128x128.png
sips -z 256 256   logo.png --out icon.iconset/icon_128x128@2x.png
sips -z 256 256   logo.png --out icon.iconset/icon_256x256.png
sips -z 512 512   logo.png --out icon.iconset/icon_256x256@2x.png
sips -z 512 512   logo.png --out icon.iconset/icon_512x512.png
sips -z 1024 1024 logo.png --out icon.iconset/icon_512x512@2x.png
iconutil -c icns icon.iconset
mv icon.icns assets/icons/logo.icns
```

**Create .ico from PNG (any platform):**
- Use online tool: https://convertico.com/
- Or install `imagemagick` and run:
```bash
convert logo.png -define icon:auto-resize=256,128,64,48,32,16 logo.ico
```

#### **3. Build Executables**

```bash
# Build for Windows (creates portable .exe)
npm run build:win

# Build for macOS (creates .zip with .app)
npm run build:mac

# Build for both platforms
npm run build:all
```

#### **4. Locate Built Files**

Built applications will be in `release/` directory:

```
release/
├── FlexAPI-1.0.0-Windows-Portable.exe    # Windows portable
├── FlexAPI-1.0.0-macOS-x64.zip           # macOS Intel
└── FlexAPI-1.0.0-macOS-arm64.zip         # macOS Apple Silicon
```

#### **5. Test Built Applications**

**Windows:**
```bash
# Navigate to release folder
cd release

# Run the portable executable
./FlexAPI-1.0.0-Windows-Portable.exe

# Verify:
# - Application launches
# - FlexAPI-Data folder is created
# - All features work correctly
```

**macOS:**
```bash
# Extract the zip
unzip release/FlexAPI-1.0.0-macOS-arm64.zip

# Run the app
open FlexAPI.app

# Verify:
# - Application launches
# - No Gatekeeper errors (if signed)
# - All features work correctly
```

### **Build Configuration**

Edit `electron-builder.yml` for custom build settings:

```yaml
appId: com.flexapi.app
productName: FlexAPI

# Windows specific
win:
  target: portable
  icon: assets/icons/logo.ico
  
# macOS specific  
mac:
  target: zip
  icon: assets/icons/logo.icns
  category: public.app-category.developer-tools
  
# Compression
compression: normal
asar: true
```

### **Code Signing (Optional)**

**Windows:**
```bash
# Requires code signing certificate
# Add to electron-builder.yml:
win:
  certificateFile: path/to/cert.pfx
  certificatePassword: ${env.CERT_PASSWORD}
```

**macOS:**
```bash
# Requires Apple Developer account
# Add to electron-builder.yml:
mac:
  identity: "Developer ID Application: Your Name (TEAMID)"
  hardenedRuntime: true
  
# Notarize after build:
npx electron-notarize --bundle-id com.flexapi.app \
  --app-path release/FlexAPI.app \
  --apple-id your@email.com \
  --apple-id-password @keychain:AC_PASSWORD
```

### **Troubleshooting Build Issues**

**Issue: "electron-builder not found"**
```bash
npm install electron-builder --save-dev
```

**Issue: "Icon file not found"**
```bash
# Ensure logo files exist:
ls -la assets/icons/
# Should show: logo.ico, logo.icns, logo.png
```

**Issue: "Module not found" errors**
```bash
# Clean and reinstall
rm -rf node_modules dist dist-electron
npm install
npm run build
```

**Issue: Build size too large (>200MB)**
```bash
# Check what's being bundled:
npm run build -- --dir
du -sh dist/
# Remove unnecessary files in electron-builder.yml
```

---

## 📁 Project Structure

```
flexapi/
├── .github/
│   └── workflows/
│       └── build.yml                 # CI/CD automation
│
├── assets/
│   ├── icons/
│   │   ├── logo.ico                  # Windows icon
│   │   ├── logo.icns                 # macOS icon
│   │   ├── logo.png                  # High-res logo
│   │   └── logo.svg                  # Vector logo
│   └── screenshots/                  # App screenshots
│
├── build/
│   ├── entitlements.mac.plist        # macOS entitlements
│   └── notarize.js                   # Notarization script
│
├── public/
│   ├── index.html                    # HTML template
│   └── favicon.ico                   # Browser favicon
│
├── scripts/
│   ├── start.bat                     # Windows startup
│   └── start.sh                      # macOS/Linux startup
│
├── src/
│   ├── components/
│   │   ├── Sidebar/
│   │   │   ├── CollectionsTab.jsx    # Collections panel
│   │   │   ├── EnvironmentsTab.jsx   # Environments panel
│   │   │   └── HistoryTab.jsx        # History panel
│   │   ├── Request/
│   │   │   ├── RequestBuilder.jsx    # Request editor
│   │   │   └── ResponseViewer.jsx    # Response display
│   │   ├── Modals/
│   │   │   ├── NewCollectionModal.jsx
│   │   │   ├── ImportModal.jsx
│   │   │   └── EnvironmentModal.jsx
│   │   └── AIAssistant/
│   │       └── AIPanel.jsx           # AI assistant UI
│   │
│   ├── utils/
│   │   ├── storage.js                # Local data persistence
│   │   ├── importer.js               # Import Postman/OpenAPI
│   │   ├── exporter.js               # Export collections
│   │   └── httpClient.js             # HTTP request handler
│   │
│   ├── App.jsx                       # Main app component
│   ├── main.js                       # Electron main process
│   ├── preload.js                    # Electron preload
│   ├── index.jsx                     # React entry point
│   └── index.css                     # Global styles (Tailwind)
│
├── .gitignore                        # Git ignore rules
├── electron-builder.yml              # Build configuration
├── package.json                      # Dependencies & scripts
├── postcss.config.js                 # PostCSS config
├── tailwind.config.js                # Tailwind CSS config
├── vite.config.js                    # Vite bundler config
├── LICENSE                           # MIT License
├── README.md                         # This file
└── CHANGELOG.md                      # Version history
```

### **Key Files Explained**

| File | Purpose |
|------|---------|
| `src/main.js` | Electron main process - handles window creation, IPC |
| `src/preload.js` | Secure bridge between Electron and React |
| `src/App.jsx` | Main React component - UI logic |
| `src/index.css` | Tailwind CSS imports and global styles |
| `vite.config.js` | Build configuration for Vite |
| `electron-builder.yml` | Packaging configuration for distributions |
| `package.json` | Dependencies, scripts, and metadata |

---

## 🔧 Tech Stack

### **Frontend**
- **[React 18](https://react.dev/)** - UI framework
- **[Tailwind CSS 3](https://tailwindcss.com/)** - Utility-first CSS
- **[Lucide React](https://lucide.dev/)** - Beautiful icons
- **[Zustand](https://github.com/pmndrs/zustand)** - State management

### **Desktop Framework**
- **[Electron 28](https://www.electronjs.org/)** - Cross-platform desktop apps
- **[Electron Builder](https://www.electron.build/)** - Build & packaging

### **Build Tools**
- **[Vite 5](https://vitejs.dev/)** - Fast build tool & dev server
- **[PostCSS](https://postcss.org/)** - CSS processing
- **[Autoprefixer](https://github.com/postcss/autoprefixer)** - CSS vendor prefixes

### **HTTP & Data**
- **[Axios](https://axios-http.com/)** - HTTP client
- **[js-yaml](https://github.com/nodeca/js-yaml)** - YAML parser for OpenAPI

### **Development**
- **[Concurrently](https://github.com/open-cli-tools/concurrently)** - Run multiple commands
- **[wait-on](https://github.com/jeffbski/wait-on)** - Wait for resources

---

## 🗺️ Roadmap

### **Version 1.0 (Current)** ✅
- [x] Core API testing (GET, POST, PUT, DELETE)
- [x] Collections & folders
- [x] Environment variables
- [x] Import/Export (Postman, OpenAPI)
- [x] AI assistant integration
- [x] Portable builds (Windows & macOS)

### **Version 1.1 (Q1 2025)** 🚧
- [ ] Collection Runner (automated testing)
- [ ] Test script snippets library
- [ ] Response history & comparison
- [ ] Code generation (20+ languages)
- [ ] WebSocket support
- [ ] Dark mode theme

### **Version 1.2 (Q2 2025)** 📋
- [ ] GraphQL query builder
- [ ] Mock server
- [ ] Performance testing
- [ ] Environment templates
- [ ] Bulk edit variables
- [ ] Advanced search & filters

### **Version 2.0 (Q3 2025)** 🔮
- [ ] Team collaboration features
- [ ] Cloud sync (optional)
- [ ] Plugin system
- [ ] Custom themes
- [ ] Advanced AI features
- [ ] gRPC support

### **Community Requests**
Vote for features on our [GitHub Discussions](https://github.com/yourusername/flexapi/discussions)!

---

## 🤝 Contributing

We love contributions! Whether it's bug reports, feature requests, or code contributions, we welcome them all.

### **How to Contribute**

#### **1. Report Bugs**
Found a bug? [Open an issue](https://github.com/yourusername/flexapi/issues/new?template=bug_report.md)

Include:
- FlexAPI version
- Operating system
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)

#### **2. Request Features**
Have an idea? [Open a feature request](https://github.com/yourusername/flexapi/issues/new?template=feature_request.md)

#### **3. Submit Code**

```bash
# 1. Fork the repository
# Click "Fork" on GitHub

# 2. Clone your fork
git clone https://github.com/YOUR_USERNAME/flexapi.git
cd flexapi

# 3. Create a feature branch
git checkout -b feature/amazing-feature

# 4. Make your changes
# Edit code, add tests, update docs

# 5. Commit your changes
git add .
git commit -m "Add amazing feature"

# 6. Push to your fork
git push origin feature/amazing-feature

# 7. Open a Pull Request
# Go to GitHub and click "New Pull Request"
```

### **Code Guidelines**

- **Style:** Follow existing code style (use Prettier)
- **Commits:** Use clear, descriptive commit messages
- **Tests:** Add tests for new features
- **Docs:** Update README for significant changes

### **Development Setup**

```bash
# Install dependencies
npm install

# Run in development mode
npm run electron:dev

# Run tests (when available)
npm test

# Format code
npm run format

# Lint code
npm run lint
```

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

```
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

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND...
```

### **What This Means:**
- ✅ Use FlexAPI for personal or commercial projects
- ✅ Modify the source code
- ✅ Distribute your modifications
- ✅ Include in proprietary software
- ⚠️ Include copyright notice and license in distributions

---

## 💬 Support

### **Getting Help**

- 📖 **Documentation:** [docs.flexapi.dev](https://docs.flexapi.dev) (coming soon)
- 💬 **Discussions:** [GitHub Discussions](https://github.com/yourusername/flexapi/discussions)
- 🐛 **Bug Reports:** [GitHub Issues](https://github.com/yourusername/flexapi/issues)
- 💌 **Email:** support@flexapi.dev

### **Community**

- 🌟 **Star us on GitHub:** [github.com/yourusername/flexapi](https://github
