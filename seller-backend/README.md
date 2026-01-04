# Admin Backend - Deployment Guide

## 1. Legacy Server (Manual/VM)
- Prerequisites: Java 17+, Maven, MySQL 8+
- Configure `src/main/resources/application.properties` with your DB credentials.
- **To make backend accessible from other devices:**
  - Set `server.address=0.0.0.0` in `application.properties` (or as an environment variable) to listen on all interfaces.
  - Set `server.port=8080` (or your chosen port).
- Build:
  ```sh
  mvn clean package
  ```
- Run:
  ```sh
  java -jar target/*.jar
  ```
- **CORS:**
  - Update your Spring Boot CORS configuration to allow your frontend's domain or IP (see `WebMvcConfigurer` or CORS filter in your code).

## 2. Docker
- Build image:
  ```sh
  docker build -t ecommerce-app-seller-backend:latest .
  ```
- Run container:
  ```sh
  docker run -d -p 8080:8080 \
    -e DB_HOST=<db_host> \
    -e DB_NAME=ecommerce \
    -e DB_USER=ecommerce \
    -e DB_PASSWORD=ecommerce \
    -e SERVER_ADDRESS=0.0.0.0 \
    ecommerce-app-seller-backend:latest
  ```
- **CORS:**
  - Ensure your backend allows requests from your frontend's public address.

## 3. Kubernetes
- Build and push image to a registry accessible by your cluster.
- Set DB credentials in the deployment manifest (see `k8s/admin-backend.yaml`).
- Set `server.address` and `server.port` as environment variables if needed.
- Deploy:
  ```sh
  kubectl apply -f k8s/admin-backend.yaml --namespace=e-commerce
  ```
- Use Kubernetes Secrets for DB credentials.
- **CORS:**
  - Update your backend CORS config to allow your frontend's domain or service name.

## API URL for Frontend
- In your frontend `.env` or deployment, set the API URL to your backend's public address (e.g., `REACT_APP_API_URL=https://yourdomain.com/api` or `http://<server-ip>:8080`).
- Rebuild and redeploy the frontend after changing the API URL.

## DNS/Domain
- Point your domain to your server's public IP and use it in your frontend config.

## HTTPS
- For production, use HTTPS (get a free SSL certificate from Let's Encrypt).

## 🔧 Configuration & Environment Variables

### Where to Configure
- Main config file: `src/main/resources/application.properties`
- Set DB credentials, server port, and other properties here.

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
