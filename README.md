# Municipal Complaints Management System

A professional municipal complaints management system for authorities and department officials.

## Getting Started

### Prerequisites

Make sure you have Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

### Development Setup

Follow these steps to set up the development environment:

```sh
# Step 1: Clone the repository
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory
cd civic-fix-pro

# Step 3: Install the necessary dependencies
npm install

# Step 4: Start the development server
npm run dev
```

### Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run build:dev` - Build the project in development mode
- `npm run lint` - Run ESLint for code quality checks
- `npm run preview` - Preview the production build

## Technologies Used

This project is built with:

- **Vite** - Build tool and development server
- **TypeScript** - Type-safe JavaScript
- **React** - UI library
- **shadcn/ui** - Component library
- **Tailwind CSS** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **React Hook Form** - Form handling
- **Recharts** - Data visualization
- **Radix UI** - Headless UI components

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── dashboard/       # Dashboard-specific components
│   ├── layout/          # Layout components
│   └── ui/              # Base UI components
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions
└── pages/               # Application pages
```

## Features

- Dashboard with analytics and metrics
- Complaint management system
- User and department management
- Interactive map view
- Responsive design
- Dark/light theme support
