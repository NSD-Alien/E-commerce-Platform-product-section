# High Zalvance E-commerce Platform

A modern, responsive e-commerce platform built with React, Tailwind CSS, and Vite. This project features a cannabis dispensary theme with advanced filtering, search capabilities, and a fully functional shopping cart.

## 🚀 Features

### Core Functionality

- **Product Catalog**: Display products with images, pricing, and detailed information
- **Advanced Filtering**: Filter by category, price range, flavor, strain, and scent
- **Search System**: Real-time search across product names, categories, and descriptions
- **Shopping Cart**: Full cart functionality with quantity management and total calculations
- **Responsive Design**: Mobile-first approach with touch-friendly interactions

### User Experience

- **Product Modals**: Detailed product views with image carousels
- **Smooth Animations**: CSS transitions and hover effects
- **Accessibility**: Proper alt texts, ARIA labels, and keyboard navigation
- **Performance**: Optimized with debounced search and efficient filtering

### Technical Features

- **Modern React**: Built with React 19 and modern hooks
- **Tailwind CSS**: Utility-first CSS framework with custom configurations
- **Vite Build**: Fast development and optimized production builds
- **ESLint**: Code quality and consistency enforcement

## 🛠️ Tech Stack

- **Frontend**: React 19.1.1
- **Styling**: Tailwind CSS 4.1.11
- **Build Tool**: Vite 7.1.0
- **Icons**: Lucide React
- **Fonts**: Google Fonts, CDN Fonts
- **Linting**: ESLint 9.32.0

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── CartModal.jsx   # Shopping cart modal
│   ├── FilterSection.jsx # Product filtering sidebar
│   ├── Header.jsx      # Navigation header
│   ├── ProductCard.jsx # Individual product display
│   └── ProductModal.jsx # Product detail modal
├── data/               # Static data and mock content
│   └── products.js    # Product catalog and filter options
├── hooks/              # Custom React hooks
│   └── useCart.js     # Shopping cart state management
├── utils/              # Utility functions
│   └── helpers.js     # Helper functions and calculations
├── assets/             # Images and static assets
├── App.jsx            # Main application component
├── main.jsx           # Application entry point
└── styles.css         # Global styles and custom CSS
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd ""
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint for code quality

## 🎨 Design System

### Color Palette

- **Primary**: Purple (#a855f7, #9333ea, #7c3aed)
- **Secondary**: Orange (#f97316, #ea580c)
- **Background**: Dark Purple (#1f132c, #2d1c40)
- **Accent**: Pink (#ec4899, #be185d)

### Typography

- **Primary**: Inter (UI text)
- **Display**: Poppins (Headings)
- **Brand**: Nexa (Navigation)
- **Special**: Vanity (Hero text)

### Components

- **Cards**: Rounded corners with glass morphism effects
- **Buttons**: Gradient backgrounds with hover animations
- **Modals**: Backdrop blur with smooth transitions
- **Forms**: Consistent styling with focus states

## 🔧 Configuration

### Tailwind CSS

Custom configuration in `tailwind.config.js` includes:

- Extended color palette
- Custom animations and keyframes
- Responsive breakpoints
- Custom spacing and border radius

### ESLint

Configuration in `eslint.config.js` includes:

- React Hooks rules
- React Refresh for Vite
- Custom variable naming patterns

## 📱 Responsive Design

The application is built with a mobile-first approach:

- **Mobile**: Optimized touch interactions
- **Tablet**: Adaptive layouts and navigation
- **Desktop**: Full sidebar filters and enhanced navigation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run linting: `npm run lint`
5. Test the build: `npm run build`
6. Submit a pull request

**Built with ❤️ using React, Tailwind CSS, and Vite**
