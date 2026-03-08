# 🛍️ Product Management System

A full-stack CRUD application for managing products with React frontend, Express.js backend, JWT authentication, and a modern glassmorphic UI.

## ✨ Features

### 🔐 Authentication
- **Signup** with full name, email and password
- **Login / Logout** with JWT-based session management
- **Protected Routes** — Dashboard, Add Product, and Profile are accessible only when logged in
- **Redirect on logout** — Clears token from `localStorage` and redirects to `/login`

### 🎨 Frontend (React)
- **Modern Glassmorphic UI** — frosted-glass cards over gradient backgrounds
- **Responsive Grid Dashboard** — auto-fill product cards that adapt to screen size
- **Product Dashboard** — View all products in a card-based responsive layout
- **Detailed View** — Modal popup with full product information and stock status
- **Add Products** — Form to create new products (name, price, stock status) with validation and auto-redirect to dashboard on success
- **Edit Products** — Inline editing for price and stock status inside the detail modal, with Save and Cancel buttons
- **Delete Products** — Per-card delete button with a browser confirmation dialog before proceeding
- **Bulk Operations** — Select All checkbox + batch delete with item count and confirmation dialog
- **Empty State UI** — Friendly placeholder with an "Add Your First Product" CTA when no products exist
- **Loading Spinner** — Animated spinner shown while products are being fetched
- **Real-time Feedback** — Colour-coded success/error notification banners for all operations (auto-dismiss after 3 s)
- **Stock Indicators** — Colour-coded pill badges for in-stock / out-of-stock status
- **Sticky Navbar** — Persistent top navigation with brand logo, route links, user initials avatar badge, and logout button (unauthenticated users see Login / Sign Up links instead)
- **User Profile** — Dedicated profile page showing initials avatar, full name, email, and account status badge

### 🚀 Backend (Express.js + MongoDB)
- **RESTful API** — Complete CRUD operations for products
- **JWT Authentication** — Secure token-based auth (30-day expiry)
- **Password Hashing** — Secure bcrypt hashing via Mongoose `pre-save` hook on the User model
- **Duplicate-user Check** — Registration rejects an email that already exists
- **Input Validation** — Required-field checks with descriptive error messages
- **Error Handling** — Global error middleware with proper HTTP status codes
- **CORS Support** — Configured for cross-origin requests from the frontend origin
- **Timestamps** — `createdAt` and `updatedAt` fields automatically added to every product document
- **Environment Config** — Flexible configuration via environment variables

## 🛠️ Tech Stack

### Frontend
- **React 19** — UI library
- **React Router DOM 7** — Client-side routing + `PrivateRoute` guard
- **Axios** — HTTP client with auth interceptor
- **Google Fonts (Outfit)** — Modern typography
- **CSS** — Custom glassmorphism design system

### Backend
- **Node.js** — JavaScript runtime
- **Express.js 5** — Web framework
- **MongoDB** — NoSQL database
- **Mongoose 9** — ODM for MongoDB (with `timestamps` option)
- **bcryptjs** — Password hashing
- **jsonwebtoken** — JWT authentication
- **CORS** — Cross-origin resource sharing
- **Dotenv** — Environment variable management

## 📁 Project Structure

```
React-CRUD-main/
├── 📁 Backend/
│   ├── 📁 config/
│   │   └── database.js          # MongoDB connection
│   ├── 📁 controllers/
│   │   ├── authController.js    # Login & Register logic
│   │   └── productController.js # CRUD handlers
│   ├── 📁 middleware/
│   │   ├── auth.js              # JWT protect middleware
│   │   └── errorHandler.js      # Global error handling
│   ├── 📁 models/
│   │   ├── User.js              # User schema (name, email, password)
│   │   └── Product.js           # Product schema (with timestamps)
│   ├── 📁 routes/
│   │   ├── authRoutes.js        # /auth/register, /auth/login
│   │   └── productRoutes.js     # CRUD product endpoints
│   ├── .env                     # Backend environment variables
│   ├── package.json
│   └── server.js                # Express app entry point
│
└── 📁 frontend/
    ├── 📁 src/
    │   ├── 📁 components/
    │   │   ├── AddProduct.js    # Add product form (redirects on success)
    │   │   ├── Login.js         # Login page
    │   │   ├── Navbar.js        # Sticky navbar with initials avatar badge
    │   │   ├── ProductDetail.js # Product detail modal (edit price & stock)
    │   │   ├── ProductList.js   # Dashboard grid (bulk select & delete)
    │   │   ├── Profile.js       # User profile page (avatar, info, status)
    │   │   └── Signup.js        # Signup page (name, email, password)
    │   ├── 📁 context/
    │   │   └── AuthContext.js   # Auth state (token, user, login/logout)
    │   ├── 📁 services/
    │   │   └── api.js           # Axios instance + auth interceptor
    │   ├── App.js               # Routes (public + PrivateRoute-guarded)
    │   ├── index.css            # Global glassmorphic design system
    │   └── index.js
    ├── .env                     # Frontend environment variables
    └── package.json
```

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v16 or higher)
- **MongoDB** (local or MongoDB Atlas)
- **npm**

### Installation

**1. Install backend dependencies:**
```bash
cd Backend
npm install
```

**2. Install frontend dependencies:**
```bash
cd frontend
npm install
```

**3. Create `Backend/.env`:**
```env
MONGODB_URI=mongodb://127.0.0.1:27017/products-db
FRONTEND_URL=http://localhost:3002
JWT_SECRET=your_super_secret_key_here
NODE_ENV=development
```

**4. Create `frontend/.env`:**
```env
PORT=3002
BROWSER=none
REACT_APP_API_URL=http://localhost:5000
```

**5. Start the application:**

*Terminal 1 — Backend:*
```bash
cd Backend
npm start
```

*Terminal 2 — Frontend:*
```bash
cd frontend
npm start
```

**6. Access the application:**
- **Frontend:** http://localhost:3002
- **Backend API:** http://localhost:5000

## �️ App Routes

| Path | Component | Auth Required | Description |
|------|-----------|:---:|-------------|
| `/login` | `Login` | ❌ | Email + password login |
| `/signup` | `Signup` | ❌ | Register with name, email, password |
| `/` | `ProductList` | ✅ | Dashboard — view, select, delete products |
| `/add` | `AddProduct` | ✅ | Create a new product |
| `/profile` | `Profile` | ✅ | View account info and logout |

## �📡 API Endpoints

### Auth Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|:---:|
| POST | `/auth/register` | Register a new user | ❌ |
| POST | `/auth/login` | Login and receive JWT | ❌ |

### Product Routes (all require Bearer token)
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|:---:|
| GET | `/products` | Get all products | ✅ |
| GET | `/products/:id` | Get product by ID | ✅ |
| POST | `/products` | Create new product | ✅ |
| PUT | `/products/:id` | Update product (price, stock) | ✅ |
| DELETE | `/products/:id` | Delete product | ✅ |

## 🗄️ Database Schemas

### User Model
```javascript
{
  name:     String, // required
  email:    String, // required, unique
  password: String  // required, bcrypt hashed (via pre-save hook)
}
```

### Product Model
```javascript
{
  name:      String,  // required, trimmed
  price:     Number,  // required, min 0
  inStock:   Boolean, // default: true
  createdAt: Date,    // auto-managed by Mongoose timestamps
  updatedAt: Date     // auto-managed by Mongoose timestamps
}
```

## 🔐 Authentication Flow

1. **Register** at `/signup` — enter name, email, and password
2. A **JWT token** is returned and stored in `localStorage`
3. All subsequent API requests automatically attach the token via an **Axios interceptor**
4. Protected routes use a `PrivateRoute` component that redirects to `/login` if no valid token is found
5. **Logout** clears the token from `localStorage` and redirects to the login page

## 🎨 Design System

The UI uses a custom **glassmorphism** design system defined in `index.css`:
- Semi-transparent frosted glass cards (`.glass-card`, `.glass-container`)
- Gradient background (indigo to purple)
- Responsive product grid (`auto-fill`, `minmax(280px, 1fr)`)
- Animated fade-in-up cards with staggered delay
- Google Fonts — *Outfit* for all typography
- CSS custom properties for consistent theming (`--primary`, `--danger`, `--secondary`, etc.)

## 📝 Available Scripts

**Backend:**
```bash
npm start      # Start with node
npm run dev    # Start with nodemon (hot reload)
```

**Frontend:**
```bash
npm start      # Start development server
npm run build  # Build for production
npm test       # Run tests
```