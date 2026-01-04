# Database (MySQL) - Build & Deployment

## 1. Legacy Server (Manual/VM)
- Install MySQL 8+
- Create database and user:
  ```sql
  CREATE DATABASE ecommerce;
  CREATE USER 'ecommerce'@'%' IDENTIFIED BY 'ecommerce';
  GRANT ALL PRIVILEGES ON ecommerce.* TO 'ecommerce'@'%';
  FLUSH PRIVILEGES;
  ```
- Import schema and data:
  ```sh
  mysql -u ecommerce -p ecommerce < init.sql
  ```

## 2. Docker
- Build image:
  ```sh
  docker build -t ecommerce-db:latest .
  ```
- Run container:
  ```sh
  docker run -d -p 3306:3306 \
    -e MYSQL_ROOT_PASSWORD=root \
    -e MYSQL_DATABASE=ecommerce \
    -e MYSQL_USER=ecommerce \
    -e MYSQL_PASSWORD=ecommerce \
    ecommerce-db:latest
  ```

## 3. Kubernetes
- Use the provided StatefulSet and Service manifests (`k8s/database-statefulset.yaml`).
- Deploy:
  ```sh
  kubectl apply -f k8s/database-statefulset.yaml --namespace=e-commerce
  ```
- Persistent storage and credentials are managed via the manifest.

---

# E-Commerce Database

MySQL database for e-commerce application with products, orders, and order items.

## Database Schema

### Tables

1. **products**
   - Product catalog with name, description, price, category, stock
   - Includes 25 sample products across 5 categories

2. **orders**
   - Customer orders with shipping information
   - Tracks order status and total amount

3. **order_items**
   - Individual items within orders
   - Links products to orders with quantity and price

### Categories

- Electronics (5 products)
- Clothing (5 products)
- Home & Garden (5 products)
- Books (5 products)
- Sports (5 products)

## Sample Data

The database comes pre-loaded with 25 diverse products including:
- Electronics: Headphones, Smartphone, Laptop, Smartwatch, Mouse
- Clothing: T-Shirt, Jeans, Hoodie, Shoes, Jacket
- Home: Coffee Maker, Blender, Vacuum, Garden Tools, Desk Lamp
- Books: Fiction, Cookbook, Self-Help, Programming, Photography
- Sports: Yoga Mat, Dumbbells, Tennis Racket, Basketball, Resistance Bands

## Running with Docker

```bash
docker build -t ecommerce-db .
docker run -d -p 3306:3306 --name ecommerce-db ecommerce-db
```

## Environment Variables

- `MYSQL_ROOT_PASSWORD` - Root password (default: password)
- `MYSQL_DATABASE` - Database name (default: ecommerce)

## Connecting

```bash
mysql -h localhost -P 3306 -uroot -ppassword ecommerce
```

## 🔧 Configuration & Environment Variables

### Where to Configure
- Main config: Dockerfile `ENV` or `docker run -e` flags.
- Set `MYSQL_ROOT_PASSWORD`, `MYSQL_DATABASE`, `MYSQL_USER`, `MYSQL_PASSWORD`.

### How to Override
- **Docker/Kubernetes:**
  - Set environment variables in your Dockerfile, docker-compose, or Kubernetes manifest.
- **Legacy/manual:**
  - Set variables in your shell before running the container or MySQL server.

### Where to See/Change
- Edit Dockerfile for defaults.
- Set environment variables in your deployment environment for overrides.
- Check running container environment with `docker inspect` or `kubectl describe pod`.

---
