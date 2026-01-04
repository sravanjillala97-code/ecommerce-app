# Seller Portal - Quick Start Guide

## What is this?

A complete admin portal for sellers to manage products and orders in your e-commerce application. This connects to the same database as your customer-facing store.

## Features

✅ **Dashboard** - View total products, orders, pending orders, and total revenue
✅ **Product Management** - Add, edit, delete products with categories and stock tracking  
✅ **Order Management** - View all customer orders and update their status
✅ **Inventory Alerts** - Low stock warnings on product list
✅ **Order Workflow** - Update orders: Pending → Processing → Shipped → Delivered

## How to Run

### Option 1: Run Everything with Docker Compose

```bash
cd ecommerce-app
docker-compose up --build
```

Wait 2-3 minutes, then open:
- **Customer Store**: http://localhost
- **Seller Portal**: http://localhost:81

### Option 2: Run Seller Portal Only (for development)

**Prerequisites:**
- Database running on port 3306
- Node.js installed

**Seller Backend:**
```bash
cd ecommerce-app/seller-backend
mvn spring-boot:run
```
Access API at: http://localhost:9090

**Seller Frontend:**
```bash
cd ecommerce-app/seller-frontend
npm install
npm start
```
Access portal at: http://localhost:3000

## Using the Seller Portal

### 1. View Dashboard
- Open http://localhost:81
- See statistics: total products, orders, revenue
- Quick overview of business metrics

### 2. Manage Products
- Click "Products" in sidebar
- **Add Product**: Click "Add New Product" button
  - Enter name, description, price, stock, category
  - Add image URL
  - Click "Add Product"
- **Edit Product**: Click "Edit" on any product row
  - Modify fields
  - Click "Update Product"
- **Delete Product**: Click "Delete" on any product row
  - Confirm deletion

### 3. Manage Orders
- Click "Orders" in sidebar
- View all customer orders with status
- **View Details**: Click "View Details" on any order
  - See customer information
  - View order items and total
  - Update order status using buttons

### 4. Update Order Status
When viewing order details, use buttons:
- **Mark as Processing** - Order is being prepared
- **Mark as Shipped** - Order has been sent
- **Mark as Delivered** - Customer received order
- **Cancel Order** - Order cancelled

## API Endpoints

All seller APIs are at: http://localhost:9090

### Products
- GET `/api/seller/products` - List all products
- GET `/api/seller/products/{id}` - Get one product
- POST `/api/seller/products` - Create product
- PUT `/api/seller/products/{id}` - Update product
- DELETE `/api/seller/products/{id}` - Delete product

### Orders
- GET `/api/seller/orders` - List all orders
- GET `/api/seller/orders/{id}` - Get order details
- PUT `/api/seller/orders/{id}/status` - Update status

### Dashboard
- GET `/api/seller/dashboard/stats` - Get statistics

## Product Categories

When adding/editing products, choose from:
- Electronics
- Clothing
- Home
- Books
- Sports

## Database Connection

The seller portal shares the same database as the customer store:
- **Host**: ecommerce-db (or localhost:3306)
- **Database**: ecommerce
- **Tables**: products, orders, order_items

Any changes made in the seller portal are immediately visible in the customer store.

## Troubleshooting

### Cannot access seller portal
- Check if port 81 is available
- Verify Docker containers are running: `docker ps`
- Check logs: `docker-compose logs seller-frontend`

### API errors
- Ensure seller-backend is running on port 9090
- Check CORS settings in `application.properties`
- Verify database connection

### Products not showing
- Check database has data: `docker exec -it ecommerce-db mysql -p`
- Verify backend logs: `docker-compose logs seller-backend`

## Development Tips

### Add new product category
1. Update category dropdown in `AddProduct.js` and `EditProduct.js`
2. Update validation if needed

### Customize dashboard stats
1. Edit `Dashboard.js` component
2. Add new API endpoint in `DashboardController.java`
3. Update `OrderService.java` or `ProductService.java` for calculations

### Add authentication
1. Install authentication library (e.g., Spring Security)
2. Add login page to seller-frontend
3. Protect routes in `App.js`
4. Add JWT tokens to API calls in `api.js`

## Tech Stack

- **Frontend**: React 18, React Router 6, Axios
- **Backend**: Spring Boot 3.2, Spring Data JPA
- **Database**: MySQL 8.0
- **Deployment**: Docker, Nginx

## Next Steps

- [ ] Add user authentication/authorization
- [ ] Implement product image uploads
- [ ] Add analytics and reporting
- [ ] Create email notifications for orders
- [ ] Add product search and filtering
- [ ] Implement bulk operations
- [ ] Add export to CSV functionality
