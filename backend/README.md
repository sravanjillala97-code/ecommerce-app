# User Backend - Build & Deployment

## 1. Legacy Server (Manual/VM)
- Prerequisites: Java 17+, Maven, MySQL 8+
- Configure `src/main/resources/application.properties` with your DB credentials.
- Build:
  ```sh
  mvn clean package
  ```
- Run:
  ```sh
  java -jar target/*.jar
  ```

## 2. Docker
- Build image:
  ```sh
  docker build -t ecommerce-app-backend:latest .
  ```
- Run container:
  ```sh
  docker run -d -p 8080:8080 \
    -e DB_HOST=<db_host> \
    -e DB_NAME=ecommerce \
    -e DB_USER=ecommerce \
    -e DB_PASSWORD=ecommerce \
    ecommerce-app-backend:latest
  ```

## 3. Kubernetes
- Build and push image to a registry accessible by your cluster.
- Set DB credentials in the deployment manifest (see `k8s/user-backend.yaml`).
- Deploy:
  ```sh
  kubectl apply -f k8s/user-backend.yaml --namespace=e-commerce
  ```
- Use Kubernetes Secrets for DB credentials.

---

# E-Commerce Backend

Spring Boot backend for e-commerce application with product and order management.

## Features

- Product CRUD operations
- Order management with order items
- Category-based product filtering
- Stock management
- REST API endpoints
- MySQL database integration

## Tech Stack

- Spring Boot 3.2.0
- Spring Data JPA
- MySQL
- Java 17
- Maven

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID
- `GET /api/products/category/{category}` - Get products by category
- `POST /api/products` - Create product
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get all orders
- `GET /api/orders/{id}` - Get order by ID

## Running Locally

```bash
mvn clean package
java -jar target/ecommerce-backend-1.0.0.jar
```

## Environment Variables

- `DB_HOST` - Database host (default: localhost)
- `DB_PORT` - Database port (default: 3306)
- `DB_NAME` - Database name (default: ecommerce)
- `DB_USER` - Database user (default: root)
- `DB_PASSWORD` - Database password (default: password)

## Docker

```bash
docker build -t ecommerce-backend .
docker run -p 8080:8080 ecommerce-backend
```

## 🔧 Configuration & Environment Variables

### Where to Configure
- Main config file: `src/main/resources/application.properties`
- You can set DB credentials, server port, and other properties here.

### How to Override
- **Environment Variables:**
  - Any property can be overridden by setting an environment variable in uppercase and underscores.
    - Example: `DB_USER` or `SPRING_DATASOURCE_USERNAME` will override `spring.datasource.username`.
- **Docker/Kubernetes:**
  - Set environment variables in your Dockerfile, docker-compose, or Kubernetes manifest.
- **Command-line:**
  - You can also override with `--spring.datasource.username=myuser` when running the JAR.

### Using Placeholders
- In `application.properties`, you can use:
  ```
  spring.datasource.username=${DB_USER:defaultuser}
  spring.datasource.password=${DB_PASSWORD:defaultpassword}
  ```
  This will use the environment variable if set, or the default value otherwise.

### Where to See/Change
- Edit `application.properties` for defaults.
- Set environment variables in your deployment environment for overrides.
- Check effective values in logs at startup (Spring Boot prints config summary).

---
