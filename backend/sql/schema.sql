CREATE DATABASE IF NOT EXISTS ecommerce_db;
USE ecommerce_db;

CREATE TABLE IF NOT EXISTS users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') NOT NULL DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(150) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  image_url TEXT,
  stock INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  status ENUM('Pending','Processing','Shipped','Delivered','Cancelled') DEFAULT 'Pending',
  shipping_address TEXT NOT NULL,
  phone VARCHAR(30) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_orders_user FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS order_items (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  order_id BIGINT NOT NULL,
  product_id BIGINT NOT NULL,
  quantity INT NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  CONSTRAINT fk_items_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  CONSTRAINT fk_items_product FOREIGN KEY (product_id) REFERENCES products(id)
);

INSERT INTO products (name, description, price, image_url, stock)
SELECT 'Wireless Headphones', 'Comfortable wireless headphones for everyday listening.', 1499.00, 'https://images.unsplash.com/photo-1509330831002-7a8b3b7b1f6d?w=700', 20
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Wireless Headphones');

INSERT INTO products (name, description, price, image_url, stock)
SELECT 'Smart Watch', 'Smart watch with activity and notification features.', 2299.00, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700', 15
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Smart Watch');

INSERT INTO products (name, description, price, image_url, stock)
SELECT 'Backpack', 'Everyday backpack with useful storage compartments.', 999.00, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700', 25
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Backpack');

INSERT INTO products (name, description, price, image_url, stock)
SELECT 'Running Shoes', 'Lightweight shoes for walking and running.', 1899.00, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700', 18
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Running Shoes');
CREATE DATABASE IF NOT EXISTS ecommerce_db;
USE ecommerce_db;

CREATE TABLE IF NOT EXISTS users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') NOT NULL DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(150) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  image_url TEXT,
  stock INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  status ENUM('Pending','Processing','Shipped','Delivered','Cancelled') DEFAULT 'Pending',
  shipping_address TEXT NOT NULL,
  phone VARCHAR(30) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_orders_user FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS order_items (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  order_id BIGINT NOT NULL,
  product_id BIGINT NOT NULL,
  quantity INT NOT NULL,
  unit_price DECIMAL(10,2) NOT NULL,
  CONSTRAINT fk_items_order FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  CONSTRAINT fk_items_product FOREIGN KEY (product_id) REFERENCES products(id)
);

INSERT INTO products (name, description, price, image_url, stock)
SELECT 'Wireless Headphones', 'Comfortable wireless headphones for everyday listening.', 1499.00, 'https://images.unsplash.com/photo-1509330831002-7a8b3b7b1f6d?w=700', 20
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Wireless Headphones');

INSERT INTO products (name, description, price, image_url, stock)
SELECT 'Smart Watch', 'Smart watch with activity and notification features.', 2299.00, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700', 15
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Smart Watch');

INSERT INTO products (name, description, price, image_url, stock)
SELECT 'Backpack', 'Everyday backpack with useful storage compartments.', 999.00, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700', 25
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Backpack');

INSERT INTO products (name, description, price, image_url, stock)
SELECT 'Running Shoes', 'Lightweight shoes for walking and running.', 1899.00, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700', 18
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Running Shoes');
