# PixelMart 🛍️

A full-stack digital marketplace where users can discover, purchase, and sell digital products. PixelMart provides dedicated dashboards for buyers, sellers, and administrators, with product management, secure checkout, order tracking, reviews, and marketplace moderation.

---

## 🌐 Project Links

- **Live Website:** [Add your deployed frontend URL]
- **Backend API:** [Add your deployed backend URL]
- **GitHub Repository:** [Add your GitHub repository URL]

---

## 📖 About the Project

PixelMart is a digital marketplace designed to connect digital product creators and buyers through a user-friendly platform.

Sellers can apply for seller access, manage their products, track orders, and monitor their earnings. Buyers can explore products, make purchases, view their orders, and share reviews. Administrators can manage users, review seller applications, approve or reject products, and monitor marketplace activity.

The platform uses role-based access control to provide different features and permissions for buyers, sellers, and administrators.

---

## ✨ Key Features

### 👤 Authentication & User Management

- User authentication and session management.
- Google social login.
- User profile management.
- Role-based access control.
- Separate dashboards for buyers, sellers, and administrators.

### 🛒 Buyer Features

- Browse and search digital products.
- Filter products by category, price, rating, and file type.
- Sort products using available sorting options.
- View detailed product information.
- Purchase products through Stripe Checkout.
- View personal order history.
- Submit reviews for purchased products.

### 🏪 Seller Features

- Apply to become a seller.
- Manage seller profile information.
- Create, update, and delete products.
- Track product approval status.
- View orders containing their products.
- Monitor seller dashboard statistics and earnings.

### 🛡️ Admin Features

- View marketplace statistics.
- Manage users and their roles.
- Review seller applications.
- Approve or reject seller applications.
- View and manage marketplace products.
- Approve or reject submitted products.
- Monitor order activity and marketplace performance.

### ⭐ Review System

- Submit product reviews.
- Update and delete personal reviews.
- View product reviews.
- View seller reviews.
- Display featured customer reviews.

### 💳 Payment Integration

- Stripe Checkout integration.
- Payment verification.
- Stripe webhook handling.
- Payment and order status updates.

### 🎨 User Experience

- Responsive design.
- Animated UI elements using Framer Motion.
- Interactive product cards and modals.
- Toast notifications.
- Loading, error, and empty states.

---

## 🧰 Technology Stack

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- React Hot Toast

### Backend

- Node.js
- Express.js
- MongoDB
- Stripe
- Better Auth

### Tools & Services

- Git and GitHub
- Vercel
- Environment variables for configuration

---

## 🔐 Environment Configuration

PixelMart requires environment variables for database connectivity, authentication, API communication, and Stripe integration.

| Configuration            | Purpose                              |
| ------------------------ | ------------------------------------ |
| Frontend API URL         | Connects the frontend to the backend |
| MongoDB connection       | Database connectivity                |
| Better Auth database URL | Authentication database connection   |
| Google OAuth credentials | Google social authentication         |
| Stripe secret key        | Server-side Stripe operations        |
| Stripe webhook secret    | Verifies incoming Stripe webhooks    |

---

# 🔌 API Documentation

**Base URL:** `http://localhost:5000`

PixelMart provides REST API endpoints for user management, sellers, categories, products, creators, reviews, orders, and Stripe payment processing.

## 1. Admin APIs

**Base Path:** `/api/admin`

| Method | Endpoint                                         |
| ------ | ------------------------------------------------ |
| GET    | `/api/admin/overview`                            |
| GET    | `/api/admin/order-status-summary`                |
| GET    | `/api/admin/users`                               |
| PATCH  | `/api/admin/users/:userId/role`                  |
| GET    | `/api/admin/seller-applications`                 |
| PATCH  | `/api/admin/seller-applications/:userId/approve` |
| PATCH  | `/api/admin/seller-applications/:userId/reject`  |
| GET    | `/api/admin/products`                            |
| PATCH  | `/api/admin/products/:productId/approve`         |
| PATCH  | `/api/admin/products/:productId/reject`          |

**Purpose:**

- Retrieve admin dashboard statistics.
- View order status summaries.
- Search and manage users.
- Update user roles.
- Review seller applications.
- Approve or reject seller applications.
- View, approve, and reject products.

**Access:** Authenticated administrators.

## 2. Seller APIs

**Base Path:** `/api/sellers`

| Method | Endpoint                              |
| ------ | ------------------------------------- |
| GET    | `/api/sellers/overview`               |
| DELETE | `/api/sellers/my-products/:productId` |
| GET    | `/api/sellers/my-products`            |
| POST   | `/api/sellers/my-products`            |
| GET    | `/api/sellers/my-orders`              |
| GET    | `/api/sellers/profile`                |
| PATCH  | `/api/sellers/profile`                |
| GET    | `/api/sellers/my-application`         |
| POST   | `/api/sellers/apply`                  |

**Purpose:**

- Retrieve seller dashboard statistics.
- Manage seller products.
- View seller orders.
- Retrieve and update seller profiles.
- Check seller application status.
- Submit seller applications.

**Access:** Authentication required; seller-specific operations enforce seller authorization.

## 3. Category APIs

**Base Path:** `/api/categories`

| Method | Endpoint          |
| ------ | ----------------- |
| GET    | `/api/categories` |

**Purpose:**

- Retrieve available product categories.

**Access:** Public.

## 4. Product APIs

**Base Path:** `/api/products`

| Method | Endpoint            |
| ------ | ------------------- |
| GET    | `/api/products`     |
| GET    | `/api/products/:id` |

**Purpose:**

- Retrieve products with search, filtering, sorting, and pagination.
- Retrieve individual product details using a product ID.

**Supported query parameters for product listing:**

- `search`
- `category`
- `minPrice`
- `maxPrice`
- `rating`
- `fileType`
- `sort`
- `page`
- `limit`

**Access:** Public.

## 5. Creator APIs

**Base Path:** `/api/creators`

| Method | Endpoint                  |
| ------ | ------------------------- |
| GET    | `/api/creators`           |
| GET    | `/api/creators/all`       |
| GET    | `/api/creators/:sellerId` |

**Purpose:**

- Retrieve creator information.
- Retrieve the complete creator listing.
- Retrieve an individual creator's information using their seller ID.

**Access:** As configured in the backend routes.

## 6. Review APIs

**Base Path:** `/api/reviews`

| Method | Endpoint                          |
| ------ | --------------------------------- |
| POST   | `/api/reviews/product/:productId` |
| PATCH  | `/api/reviews/:reviewId`          |
| DELETE | `/api/reviews/:reviewId`          |
| GET    | `/api/reviews/my-reviews`         |
| GET    | `/api/reviews/seller-reviews`     |
| GET    | `/api/reviews/product/:productId` |
| GET    | `/api/reviews/featured`           |

**Purpose:**

- Submit product reviews.
- Update existing reviews.
- Delete reviews.
- Retrieve reviews submitted by the authenticated user.
- Retrieve seller-related reviews.
- Retrieve reviews for an individual product.
- Retrieve featured customer reviews.

**Access:** Public access for public review listings; authentication and ownership checks apply to restricted review operations.

## 7. Order APIs

**Base Path:** `/api/orders`

| Method | Endpoint                       |
| ------ | ------------------------------ |
| GET    | `/api/orders`                  |
| GET    | `/api/orders/my-orders`        |
| POST   | `/api/orders/checkout-session` |
| GET    | `/api/orders/verify-payment`   |

**Purpose:**

- Retrieve order-related information.
- Retrieve the authenticated buyer's orders.
- Create Stripe Checkout sessions.
- Verify Stripe payment sessions.

**Access:** Authentication required for buyer-specific order and payment operations.

## 8. Stripe Webhook API

**Base Path:** `/api/stripe`

| Method | Endpoint              |
| ------ | --------------------- |
| POST   | `/api/stripe/webhook` |

**Purpose:**

- Receive Stripe webhook events.
- Verify webhook signatures.
- Process payment and checkout status updates.

The webhook uses the raw request body and the `stripe-signature` header for signature verification.

The webhook route must be registered before Express JSON body parsing middleware.

## 9. Server Status API

**Base URL:** `http://localhost:5000`

| Method | Endpoint |
| ------ | -------- |
| GET    | `/`      |

**Purpose:**

- Check whether the backend server is running.

**Successful response:**

```text
PixelMart Server is Running!
```

---

## 📊 API Summary

| Route Group                       | Endpoints |
| --------------------------------- | --------: |
| Admin                             |        10 |
| Sellers                           |         9 |
| Categories                        |         1 |
| Products                          |         2 |
| Creators                          |         3 |
| Reviews                           |         7 |
| Orders                            |         4 |
| Stripe Webhook                    |         1 |
| **Total API Endpoints**           |    **37** |
| Server Status                     |         1 |
| **Total Including Server Status** |    **38** |

---

## 🗄️ Database

PixelMart uses MongoDB to store application data.

The backend manages collections for:

- Users
- Products
- Categories
- Orders
- Reviews
- Seller applications

Database connectivity and collection initialization are handled through the backend configuration and collection modules.

---

## 💳 Payment Flow

1. A buyer selects a digital product.
2. The buyer initiates checkout.
3. The backend creates a Stripe Checkout session.
4. The buyer completes payment through Stripe.
5. The backend verifies payment information.
6. Stripe sends webhook events to the backend.
7. The application updates the corresponding payment and order status.

---

## 🔒 Security

- Authentication middleware protects restricted routes.
- Role-based authorization separates buyer, seller, and admin permissions.
- Seller and admin operations enforce role checks.
- Product and review operations validate ownership and eligibility where required.
- Stripe webhook signatures are verified before processing events.
- Sensitive configuration is stored in environment variables.

---

## 🚀 Deployment

PixelMart uses separate frontend and backend deployments to keep the application organized and scalable.

- **Frontend:** Deployed using Vercel.
- **Backend:** Deployed using Vercel.

The production deployment requires the following configurations:

- Production environment variables.
- MongoDB database connection.
- Google OAuth credentials and redirect URLs.
- Stripe API keys and webhook configuration.
- Frontend API URL pointing to the deployed backend.
- CORS configuration to allow requests from the deployed frontend.

Both applications must be properly configured to communicate with each other in the production environment.

---

## 📄 License

This project was developed for educational and portfolio purposes.

---

**Built with ❤️ using Next.js, Express.js, MongoDB, and Stripe.**
