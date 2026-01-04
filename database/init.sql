-- Create database
CREATE DATABASE IF NOT EXISTS ecommerce;
USE ecommerce;

-- Create products table
CREATE TABLE IF NOT EXISTS products (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    category VARCHAR(100) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_category (category)
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(255) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(50),
    shipping_address VARCHAR(500) NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    order_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(50) NOT NULL DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_customer_email (customer_email),
    INDEX idx_status (status)
);

-- Create order_items table
CREATE TABLE IF NOT EXISTS order_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    INDEX idx_order_id (order_id),
    INDEX idx_product_id (product_id)
);

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_username (username)
);

-- Create admin_users table
CREATE TABLE IF NOT EXISTS admin_users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(255),
    role VARCHAR(50) DEFAULT 'admin',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_username (username)
);

-- Insert default admin user
INSERT INTO admin_users (username, email, password, full_name, role) VALUES
('admin', 'admin@ecommerce.com', 'admin123', 'Admin User', 'admin')
ON DUPLICATE KEY UPDATE email = email;

-- Insert sample products
INSERT INTO products (name, description, price, category, stock, image_url) VALUES
-- Electronics
('Wireless Headphones', 'High-quality Bluetooth headphones with noise cancellation', 89.99, 'electronics', 50, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'),
('Smartphone', 'Latest model with advanced camera and long battery life', 699.99, 'electronics', 30, 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400'),
('Laptop', '15-inch laptop with powerful processor and SSD storage', 1299.99, 'electronics', 20, 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400'),
('Smartwatch', 'Fitness tracker with heart rate monitor and GPS', 249.99, 'electronics', 40, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400'),
('Wireless Mouse', 'Ergonomic wireless mouse with precision tracking', 29.99, 'electronics', 100, 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400'),

-- Clothing
('Cotton T-Shirt', 'Comfortable cotton t-shirt in various colors', 19.99, 'clothing', 200, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400'),
('Denim Jeans', 'Classic fit denim jeans with stretch fabric', 59.99, 'clothing', 150, 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400'),
('Hoodie', 'Warm and cozy hoodie with front pocket', 45.99, 'clothing', 80, 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400'),
('Running Shoes', 'Lightweight running shoes with cushioned sole', 79.99, 'clothing', 60, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400'),
('Leather Jacket', 'Genuine leather jacket with zipper closure', 199.99, 'clothing', 25, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400'),

-- Home & Garden
('Coffee Maker', 'Programmable coffee maker with thermal carafe', 79.99, 'home', 45, 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400'),
('Blender', 'High-speed blender for smoothies and soups', 59.99, 'home', 55, 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=400'),
('Vacuum Cleaner', 'Powerful bagless vacuum with HEPA filter', 149.99, 'home', 30, 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400'),
('Garden Tool Set', 'Complete set of essential gardening tools', 39.99, 'home', 70, 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400'),
('LED Desk Lamp', 'Adjustable LED lamp with USB charging port', 34.99, 'home', 90, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400'),

-- Books
('The Great Novel', 'Bestselling fiction book of the year', 14.99, 'books', 120, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400'),
('Cookbook Collection', 'Collection of easy and delicious recipes', 24.99, 'books', 80, 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400'),
('Self-Help Guide', 'Transform your life with practical advice', 18.99, 'books', 95, 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400'),
('Programming Guide', 'Learn modern programming from scratch', 49.99, 'books', 60, 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400'),
('Travel Photography', 'Stunning photographs from around the world', 34.99, 'books', 50, 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400'),

-- Sports
('Yoga Mat', 'Non-slip yoga mat with carrying strap', 29.99, 'sports', 100, 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400'),
('Dumbbell Set', 'Adjustable dumbbell set for home workouts', 89.99, 'sports', 40, 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400'),
('Tennis Racket', 'Professional-grade tennis racket', 129.99, 'sports', 35, 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=400&q=80'),
('Basketball', 'Official size basketball for indoor/outdoor use', 24.99, 'sports', 75, 'https://images.unsplash.com/photo-1519861531473-9200262188bf?w=400&q=80'),
('Resistance Bands', 'Set of resistance bands for strength training', 19.99, 'sports', 150, 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=400');

-- Display inserted products
SELECT COUNT(*) as total_products FROM products;
SELECT category, COUNT(*) as product_count FROM products GROUP BY category;
