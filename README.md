# Dynamips JS

A modern React application built with Vite for managing customers, products, and orders. This project features a clean, responsive UI built with Tailwind CSS and Headless UI components.

## Features

- 📊 **Customer Management** - View and manage customer information
- 📦 **Product Management** - Manage product catalog
- 🛒 **Order Management** - Track and manage orders
- 🎨 **Modern UI** - Built with Tailwind CSS and Headless UI
- ⚡ **Fast Development** - Powered by Vite for instant HMR (Hot Module Replacement)

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 18 or higher recommended)
- **npm** (comes with Node.js) or **yarn**

You can check your Node.js version by running:

```bash
node --version
```

## Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd dynamips-js
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

   This will install all the required dependencies including:

   - React 19
   - Vite
   - Tailwind CSS
   - Headless UI
   - Heroicons

## Available Scripts

Once the dependencies are installed, you can use the following scripts:

### Development

Start the development server with hot module replacement:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the next available port).

### Build

Create a production build:

```bash
npm run build
```

The optimized production files will be generated in the `dist` directory.

### Preview

Preview the production build locally:

```bash
npm run preview
```

### Linting

Run ESLint to check for code quality issues:

```bash
npm run lint
```

## Project Structure

```
dynamips-js/
├── public/          # Static assets
├── src/
│   ├── assets/      # Images and other assets
│   ├── App.jsx      # Main application component
│   ├── Customers.jsx # Customer management component
│   ├── Orders.jsx   # Order management component
│   ├── Products.jsx # Product management component
│   ├── Sidebar.jsx  # Sidebar navigation component
│   ├── index.css    # Global styles
│   └── main.jsx     # Application entry point
├── index.html       # HTML template
├── package.json     # Project dependencies and scripts
├── vite.config.js   # Vite configuration
└── eslint.config.js # ESLint configuration
```

## Technologies Used

- **React 19** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Headless UI** - Unstyled, accessible UI components
- **Heroicons** - Beautiful hand-crafted SVG icons
- **ESLint** - Code linting and quality checks
- **React Compiler** - Optimized React rendering

## Development

The project uses Vite as the build tool, which provides:

- ⚡ Lightning fast HMR (Hot Module Replacement)
- 🎯 Optimized production builds
- 🔧 Easy configuration

The React Compiler is enabled in this project, which automatically optimizes React components for better performance.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is private and not licensed for public use.
