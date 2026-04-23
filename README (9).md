# La Crémoire

A full-stack e-commerce web application for an artisan cheesecake brand, built with the MERN stack.



---

## Screenshots

[Homepage](./screenshots/Homepage.png)
[Menu](./screenshots/Menu.png) 
[Slider](./screenshots/Slider.png) 
[Cart](./screenshots/Cart.png)
[Checkout](./screenshots/Checkout.png)
---

## Features

**Frontend**
- Hero section with real cheesecake photography and animated floating elements
- Momentum-based drag slider with snapping, parallax, and smooth lerp animation
- Product catalogue with category filters (Classic, Seasonal, Signature, Vegan) and live search
- Slide-in cart drawer with quantity controls and dynamic free delivery threshold
- Checkout flow with address form and payment method selection (COD, UPI, Card)
- JWT authentication — register, login, protected routes
- Fully responsive across mobile, tablet, and desktop

**Backend**
- REST API for Products, Users, and Orders
- JWT-based authentication with bcrypt password hashing
- Role-based access control — admin and user roles
- Order lifecycle tracking (Placed → Confirmed → Baking → Out for Delivery → Delivered)
- Centralized error handling middleware
- Database seed script with 6 products and an admin account

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, React Router v6, Vite |
| Styling | CSS Modules, Cormorant Garamond, Josefin Sans |
| State | React Context + useReducer |
| HTTP | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JSON Web Tokens, bcryptjs |
| Dev | Nodemon, Concurrently |

---

## Project Structure

```
la-cremoire/
├── screenshots/
├── client/
│   └── src/
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── CartDrawer.jsx
│       │   ├── CakeCard.jsx
│       │   ├── CakeSlider.jsx
│       │   └── Footer.jsx
│       ├── context/
│       │   ├── CartContext.jsx
│       │   └── AuthContext.jsx
│       ├── hooks/
│       │   └── useProducts.js
│       ├── pages/
│       │   ├── HomePage.jsx
│       │   ├── MenuPage.jsx
│       │   ├── LoginPage.jsx
│       │   ├── RegisterPage.jsx
│       │   └── CheckoutPage.jsx
│       └── utils/
│           └── api.js
└── server/
    ├── controllers/
    │   ├── productController.js
    │   ├── userController.js
    │   └── orderController.js
    ├── middleware/
    │   ├── authMiddleware.js
    │   └── errorMiddleware.js
    ├── models/
    │   ├── Product.js
    │   ├── User.js
    │   └── Order.js
    ├── routes/
    │   ├── productRoutes.js
    │   ├── userRoutes.js
    │   └── orderRoutes.js
    ├── seed.js
    └── index.js
```

---

## Getting Started

### Prerequisites

- Node.js v18 or higher
- MongoDB running locally or a MongoDB Atlas connection string
- npm

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/YOUR_USERNAME/la-cremoire.git
cd la-cremoire
```

**2. Install dependencies**

```bash
npm run install-all
```

**3. Configure environment variables**

```bash
cd server
copy .env.example .env
```

Open `server/.env` and set the following:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/lacremoire
JWT_SECRET=lacremoire_super_secret_2026
NODE_ENV=development
```

**4. Seed the database**

```bash
cd server
node seed.js
```

Default admin credentials after seeding:

```
Email:    admin@lacremoire.in
Password: admin123
```

**5. Start the development servers**

```bash
cd ..
npm run dev
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:5000 |

---

## API Reference

### Products

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/products` | — | Get all products |
| GET | `/api/products?category=classic` | — | Filter by category |
| GET | `/api/products/slug/:slug` | — | Get product by slug |
| POST | `/api/products` | Admin | Create product |
| PUT | `/api/products/:id` | Admin | Update product |
| DELETE | `/api/products/:id` | Admin | Delete product |
| POST | `/api/products/:id/reviews` | User | Add review |

### Users

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/users/register` | — | Register |
| POST | `/api/users/login` | — | Login |
| GET | `/api/users/profile` | User | Get profile |
| PUT | `/api/users/profile` | User | Update profile |

### Orders

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/orders` | User | Create order |
| GET | `/api/orders/mine` | User | Get my orders |
| GET | `/api/orders/:id` | User | Get order by ID |
| GET | `/api/orders` | Admin | Get all orders |
| PUT | `/api/orders/:id/status` | Admin | Update order status |

---

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Port for the Express server | `5000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/lacremoire` |
| `JWT_SECRET` | Secret key for signing JWTs | `your_secret_here` |
| `NODE_ENV` | Environment | `development` |

---

## Contributing

1. Fork the repository
2. Create a feature branch — `git checkout -b feature/your-feature`
3. Commit your changes — `git commit -m "Add your feature"`
4. Push to the branch — `git push origin feature/your-feature`
5. Open a pull request

---

## License

MIT License. Copyright 2026 La Crémoire.
