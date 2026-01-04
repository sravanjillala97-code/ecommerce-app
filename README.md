# E-Commerce Application with Seller Portal

Full-stack e-commerce platform with separate customer and seller portals sharing the same database.

## 🛍️ Features

### Customer Portal (http://localhost)
- Product listing with category filtering
- Product detail pages with image galleries
- Shopping cart with quantity management
- Checkout process with customer information
- Order confirmation page
- Responsive design for mobile and desktop
- React Router for seamless navigation

### Seller Portal (http://localhost:81)
- Dashboard with real-time statistics (products, orders, revenue)
- Product management (add, edit, delete products)
- Order management (view all orders, update status)
- Inventory tracking with low stock alerts
- Order status workflow (Pending → Processing → Shipped → Delivered)
- Responsive admin interface

### Backend (Spring Boot)
- RESTful API for products and orders
- Separate customer and seller endpoints
- Product CRUD operations
- Order processing with order items
- Category-based filtering
- Automatic stock management
- CORS enabled for frontend access

### Database (MySQL)
- Product catalog (25 pre-loaded products)
- Order management system
- Customer information storage
- 5 product categories: Electronics, Clothing, Home, Books, Sports

## 🏗️ Architecture

```
┌─────────────────────┐      ┌─────────────────────┐
│  Customer Frontend  │      │  Seller Frontend    │
│  React (Port 80)    │      │  React (Port 81)    │
│  - Shop & Browse    │      │  - Admin Dashboard  │
│  - Cart & Checkout  │      │  - Manage Products  │
└──────────┬──────────┘      └──────────┬──────────┘
           │                            │
           ↓ REST API                   ↓ REST API
┌──────────────────────┐    ┌──────────────────────┐
│  Customer Backend    │    │  Seller Backend      │
│  Spring (Port 8080)  │    │  Spring (Port 9090)  │
│  - /api/products     │    │  - /api/seller/*     │
│  - /api/orders       │    │  - Dashboard Stats   │
└──────────┬───────────┘    └──────────┬───────────┘
           │                           │
           └───────────┬───────────────┘
                       ↓ JDBC
           ┌──────────────────────┐
           │   Shared Database    │
           │   MySQL (Port 3306)  │
           │   - products         │
           │   - orders           │
           │   - order_items      │
           └──────────────────────┘
```

## 🚀 Quick Start

### Using Docker Compose (Recommended)

```bash
cd ecommerce-app
docker-compose up --build
```

Wait 2-3 minutes for all services to start, then access:
- **Customer Portal**: http://localhost
- **Seller Portal**: http://localhost:81
- **Customer API**: http://localhost:8080
- **Seller API**: http://localhost:9090
- **Database**: localhost:3306

### Stop the Application

```bash
docker-compose down
```

To remove all data including database:
```bash
docker-compose down -v
```

## 📡 API Endpoints

### Customer Backend (Port 8080)

#### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID  
- `GET /api/products/category/{category}` - Get products by category

#### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/{id}` - Get order by ID

### Seller Backend (Port 9090)

#### Products
- `GET /api/seller/products` - Get all products
- `GET /api/seller/products/{id}` - Get product by ID
- `POST /api/seller/products` - Create new product
- `PUT /api/seller/products/{id}` - Update product
- `DELETE /api/seller/products/{id}` - Delete product

#### Orders
- `GET /api/seller/orders` - Get all orders
- `GET /api/seller/orders/{id}` - Get order by ID
- `PUT /api/seller/orders/{id}/status` - Update order status

#### Dashboard
- `GET /api/seller/dashboard/stats` - Get statistics (products, orders, revenue)

## 🗂️ Project Structure

```
ecommerce-app/
├── frontend/                 # Customer shopping interface
│   ├── src/
│   │   ├── components/      # React components
│   │   └── services/        # API integration
│   ├── Dockerfile
│   └── package.json
├── seller-frontend/         # Seller admin portal
│   ├── src/
│   │   ├── components/      # Dashboard, Products, Orders
│   │   └── services/        # Seller API integration
│   ├── Dockerfile
│   └── package.json
├── backend/                 # Customer API
│   ├── src/main/java/
│   │   └── com/ecommerce/
│   │       ├── controller/  # REST endpoints
│   │       ├── model/       # JPA entities
│   │       ├── repository/  # Data access
│   │       └── service/     # Business logic
│   ├── Dockerfile
│   └── pom.xml
├── seller-backend/          # Seller API
│   ├── src/main/java/
│   │   └── com/ecommerce/seller/
│   │       ├── controller/  # Seller endpoints
│   │       ├── dto/         # Data transfer objects
│   │       ├── model/       # Shared entities
│   │       ├── repository/  # Data access
│   │       └── service/     # Seller business logic
│   ├── Dockerfile
│   └── pom.xml
├── database/                # MySQL database
│   ├── Dockerfile
│   └── init.sql            # 25 sample products
└── docker-compose.yml      # All services orchestration
```

### Manual Setup (Development)

1. **Start Database:**
```bash
cd database
docker build -t ecommerce-db .
docker run -d -p 3306:3306 --name ecommerce-db ecommerce-db
```

2. **Start Backend:**
```bash
cd backend
mvn clean package
java -jar target/ecommerce-backend-1.0.0.jar
```

3. **Start Frontend:**
```bash
cd frontend
npm install
npm start
```

## 📦 Sample Products

The application comes with 25 pre-loaded products:

### Electronics
- Wireless Headphones ($89.99)
- Smartphone ($699.99)
- Laptop ($1,299.99)
- Smartwatch ($249.99)
- Wireless Mouse ($29.99)

### Clothing
- Cotton T-Shirt ($19.99)
- Denim Jeans ($59.99)
- Hoodie ($45.99)
- Running Shoes ($79.99)
- Leather Jacket ($199.99)

### Home & Garden
- Coffee Maker ($79.99)
- Blender ($59.99)
- Vacuum Cleaner ($149.99)
- Garden Tool Set ($39.99)
- LED Desk Lamp ($34.99)

### Books
- The Great Novel ($14.99)
- Cookbook Collection ($24.99)
- Self-Help Guide ($18.99)
- Programming Guide ($49.99)
- Travel Photography ($34.99)

### Sports
- Yoga Mat ($29.99)
- Dumbbell Set ($89.99)
- Tennis Racket ($129.99)
- Basketball ($24.99)
- Resistance Bands ($19.99)

## 🔌 API Endpoints

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/{id}` | Get product by ID |
| GET | `/api/products/category/{category}` | Get products by category |
| POST | `/api/products` | Create new product |
| PUT | `/api/products/{id}` | Update product |
| DELETE | `/api/products/{id}` | Delete product |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orders` | Create new order |
| GET | `/api/orders` | Get all orders |
| GET | `/api/orders/{id}` | Get order by ID |

## 🛒 User Flow

1. **Browse Products** - View product catalog with category filtering
2. **View Details** - Click on products to see detailed information
3. **Add to Cart** - Select quantity and add items to cart
4. **Review Cart** - Adjust quantities or remove items
5. **Checkout** - Enter shipping information
6. **Confirm** - View order confirmation with order ID

## 🔧 Environment Variables

### Frontend
- `REACT_APP_API_URL` - Backend API URL (default: http://localhost:8080)

### Backend
- `DB_HOST` - Database host (default: localhost)
- `DB_PORT` - Database port (default: 3306)
- `DB_NAME` - Database name (default: ecommerce)
- `DB_USER` - Database user (default: root)
- `DB_PASSWORD` - Database password (default: password)
- `CORS_ALLOWED_ORIGINS` - Allowed CORS origins

### Database
- `MYSQL_ROOT_PASSWORD` - MySQL root password (default: password)
- `MYSQL_DATABASE` - Database name (default: ecommerce)

## 📱 Technologies Used

### Frontend
- React 18.2
- React Router DOM 6.20
- Axios
- CSS3
- Nginx (production)

### Backend
- Spring Boot 3.2.0
- Spring Data JPA
- MySQL Connector/J
- Java 17
- Maven

### Database
- MySQL 8.0

## 🐳 Docker & Kubernetes

All components are containerized and Kubernetes-ready:
- Environment-based configuration
- Health checks
- Multi-stage builds for optimized images
- Persistent volume support for database
- Stateless design (except database)

## 🔒 Security Notes

⚠️ **For Production:**
- Change default passwords
- Use Kubernetes Secrets for credentials
- Enable HTTPS/TLS
- Implement authentication & authorization
- Add input validation
- Enable rate limiting
- Regular security updates

## 📂 Project Structure

```
ecommerce-app/
├── frontend/           # React application
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── App.js
│   ├── Dockerfile
│   └── package.json
├── backend/            # Spring Boot application
│   ├── src/main/java/
│   │   └── com/example/ecommerce/
│   │       ├── controller/
│   │       ├── service/
│   │       ├── repository/
│   │       ├── model/
│   │       └── dto/
│   ├── Dockerfile
│   └── pom.xml
├── database/           # MySQL database
│   ├── init.sql
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

## 🧪 Testing the Application

### Test Product API
```bash
curl http://localhost:8080/api/products
```

### Create Test Order
```bash
curl -X POST http://localhost:8080/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "customerPhone": "555-1234",
    "shippingAddress": "123 Main St, City, State 12345",
    "totalAmount": 109.98,
    "orderItems": [
      {
        "productId": 1,
        "quantity": 1,
        "price": 89.99
      },
      {
        "productId": 6,
        "quantity": 1,
        "price": 19.99
      }
    ]
  }'
```

## 🚀 Deployment

### Docker Compose
```bash
docker-compose up -d
```

### Kubernetes
Create deployments, services, and config maps for each tier. Use Secrets for sensitive data.

## 📝 License

This is a demonstration project for educational purposes.

## 🤝 Contributing

Each component has its own README with detailed information:
- [Frontend README](./frontend/README.md)
- [Backend README](./backend/README.md)
- [Database README](./database/README.md)
