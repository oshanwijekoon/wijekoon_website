# Cream Mobile Accessories

This is a premium mobile accessories shop built with MERN stack (MongoDB, Express, React, Node.js).

## Features
- **Modern Premium Design**: Glassmorphism, dark mode, smooth transitions.
- **Product Catalog**: View products with high-quality images.
- **Product Details**: Detailed view with reviews, stock status.
- **Shopping Cart**: Add to cart, view cart with dynamic total.
- **Responsive**: Works on all devices.

## Tech Stack
- **Frontend**: Vite + React, React Router, Context API, CSS3 Variables.
- **Backend**: Express.js, Node.js.
- **Database**: MongoDB (Mock data used by default if no URI provided).

## Getting Started

### Prerequisites
- Node.js installed.

### Installation

1. **Server Setup**
   ```bash
   cd server
   npm install
   ```

2. **Client Setup**
   ```bash
   cd client
   npm install
   ```

### Running the App

1. **Start the Backend Server**
   Open a terminal:
   ```bash
   cd server
   npm run dev
   ```
   Server runs on http://localhost:5000

2. **Start the Frontend**
   Open a new terminal:
   ```bash
   cd client
   npm run dev
   ```
   Client runs on http://localhost:5173

3. Open your browser and navigate to `http://localhost:5173`.

## Customization
- To connect to real MongoDB, add `MONGO_URI` in `server/.env`.
- To add more products, edit `server/data/products.js`.
