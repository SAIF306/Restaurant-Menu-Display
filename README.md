# Restaurant Menu Display

A React app showcasing a restaurant menu with reusable components and list rendering, built with Vite.

## Overview

This project is a simple Restaurant Menu Website that displays a list of menu items using a reusable `MenuItem` component. The app demonstrates:
- React component-based UI
- Props and conditional rendering
- Rendering multiple lists using the `map()` method
- Basic layout and styling with CSS

## Components

- **MenuItem** (`src/components/MenuItem.jsx`): Reusable component to display individual menu items.  
  Props:
  - `name` - Dish name  
  - `category` - Category (e.g., Appetizer, Main Course, Dessert, Beverage)  
  - `price` - Price of the item  
  - `description` - Brief description of the dish  
  - `isVegetarian` - Boolean to show the vegetarian badge

- **App** (`src/App.jsx`):
  - Stores menu data in separate arrays for each category (Main Courses and Desserts)
  - Uses `map()` to render `MenuItem` components for each category
  - Shows restaurant info: total items, hours, contact, and address
  - Renders header and footer sections

## Project Structure

```text
restaurantmenu_meermohammedsaif/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    └── components
        └── MenuItem.jsx
```

## Links

> Replace the placeholders below after you push to GitHub and deploy.

- **GitHub Repository:** https://github.com/SAIF306/restaurant-menu-display.git
- **Live Website:** https://steady-hummingbird-ae728f.netlify.app

## Run Locally

1. **Clone the repository**
   ```bash
   git clone YOUR_REPOSITORY_URL
   cd restaurantmenu_meermohammedsaif
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for Production

```bash
npm run build
```

Then you can deploy the `dist` folder to any static hosting service (Vercel/Netlify recommended).

## Deployment Notes

- This project is ready to be deployed on **Vercel** or **Netlify**.
- After deployment, update the **Live Website** link in this README.
- Make sure the `node_modules` folder is **not** included when you create the final ZIP for submission.
