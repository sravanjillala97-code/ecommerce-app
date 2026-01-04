# Admin Frontend - Deployment Guide

## 1. Legacy Server (Manual/VM)
- Prerequisites: Node.js 18+, npm
- Install dependencies:
  ```sh
  npm install
  ```
- Build for production:
  ```sh
  npm run build
  ```
- Serve the build folder (e.g., with `serve` or Nginx):
  ```sh
  npx serve -s build
  # or copy build/ to your web server root
  ```
- Set API URL in `.env` as `REACT_APP_API_URL`

## 2. Docker
- Build image:
  ```sh
  docker build -t ecommerce-app-seller-frontend:latest .
  ```
- Run container:
  ```sh
  docker run -d -p 80:80 \
    -e REACT_APP_API_URL=http://admin-backend:8080 \
    ecommerce-app-seller-frontend:latest
  ```

## 3. Kubernetes
- Build and push image to a registry accessible by your cluster.
- Set `REACT_APP_API_URL` in the deployment manifest (see `k8s/admin-frontend.yaml`).
- Deploy:
  ```sh
  kubectl apply -f k8s/admin-frontend.yaml --namespace=e-commerce
  ```
- Expose via LoadBalancer or Ingress as needed.

## 🔧 Configuration & Environment Variables

### Where to Configure
- Main config file: `.env` in the project root.
- Set `REACT_APP_API_URL` to your backend API endpoint.

### How to Override
- **Docker/Kubernetes:**
  - Set environment variables in your Dockerfile, docker-compose, or Kubernetes manifest.
- **Build-time:**
  - You must set/change `REACT_APP_API_URL` before running `npm run build`.

### Where to See/Change
- Edit `.env` for local/dev.
- Set environment variables in your deployment environment for Docker/K8s.
- Check the built JavaScript bundle or browser dev tools to confirm the API URL.

---
