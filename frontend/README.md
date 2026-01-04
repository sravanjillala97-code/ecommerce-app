# User Frontend - Build & Deployment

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
  docker build -t ecommerce-app-frontend:latest .
  ```
- Run container:
  ```sh
  docker run -d -p 80:80 \
    -e REACT_APP_API_URL=http://user-backend:8080 \
    ecommerce-app-frontend:latest
  ```

## 3. Kubernetes
- Build and push image to a registry accessible by your cluster.
- Set `REACT_APP_API_URL` in the deployment manifest (see `k8s/user-frontend.yaml`).
- Deploy:
  ```sh
  kubectl apply -f k8s/user-frontend.yaml --namespace=e-commerce
  ```
- Expose via LoadBalancer or Ingress as needed.

---

# E-Commerce Frontend

React-based e-commerce frontend with product catalog, shopping cart, and checkout functionality.

## Features

- Product listing with category filtering
- Product detail pages
- Shopping cart with quantity management
- Checkout process with customer information
- Order confirmation
- Responsive design
- React Router for navigation

## Tech Stack

- React 18.2
- React Router DOM 6.20
- Axios for API calls
- CSS3 for styling

## Running Locally

```bash
npm install
npm start
```

Visit http://localhost:3000

## Environment Variables

- `REACT_APP_API_URL` - Backend API URL (default: http://localhost:8080)

## Docker

```bash
docker build -t ecommerce-frontend .
docker run -p 80:80 ecommerce-frontend
```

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
