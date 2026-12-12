-- FreshCart sample database export (MySQL 8+)
CREATE DATABASE IF NOT EXISTS freshcart;
USE freshcart;
CREATE TABLE IF NOT EXISTS categories (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(80) NOT NULL UNIQUE);
CREATE TABLE IF NOT EXISTS products (id INT PRIMARY KEY, name VARCHAR(120) NOT NULL, category_id INT NOT NULL, price DECIMAL(10,2) NOT NULL, stock INT NOT NULL DEFAULT 0, image_url VARCHAR(500), FOREIGN KEY (category_id) REFERENCES categories(id));
CREATE TABLE IF NOT EXISTS deals (id INT AUTO_INCREMENT PRIMARY KEY, code VARCHAR(30) NOT NULL UNIQUE, description VARCHAR(255), discount_percent DECIMAL(5,2) NOT NULL, active BOOLEAN DEFAULT TRUE);
CREATE TABLE IF NOT EXISTS delivery_slots (id INT AUTO_INCREMENT PRIMARY KEY, slot_label VARCHAR(60) NOT NULL, capacity INT NOT NULL DEFAULT 10, booked INT NOT NULL DEFAULT 0, active BOOLEAN DEFAULT TRUE);
CREATE TABLE IF NOT EXISTS orders (id BIGINT AUTO_INCREMENT PRIMARY KEY, order_code VARCHAR(40) NOT NULL UNIQUE, customer_name VARCHAR(120) NOT NULL, phone VARCHAR(15) NOT NULL, address TEXT NOT NULL, delivery_date DATE NOT NULL, delivery_slot_id INT, subtotal DECIMAL(10,2) NOT NULL, discount DECIMAL(10,2) DEFAULT 0, total DECIMAL(10,2) NOT NULL, status VARCHAR(40) DEFAULT 'Order Placed', created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY (delivery_slot_id) REFERENCES delivery_slots(id));
CREATE TABLE IF NOT EXISTS order_items (id BIGINT AUTO_INCREMENT PRIMARY KEY, order_id BIGINT NOT NULL, product_id INT NOT NULL, quantity INT NOT NULL, unit_price DECIMAL(10,2) NOT NULL, FOREIGN KEY (order_id) REFERENCES orders(id), FOREIGN KEY (product_id) REFERENCES products(id));
INSERT IGNORE INTO categories (id,name) VALUES (1,'Fruits'),(2,'Vegetables'),(3,'Dairy'),(4,'Bakery'),(5,'Beverages'),(6,'Groceries');
INSERT IGNORE INTO products (id,name,category_id,price,stock,image_url) VALUES
(1,'Fresh Apples',1,120,20,'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300'),
(2,'Bananas',1,50,30,'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300'),
(3,'Fresh Tomatoes',2,40,25,'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=300'),
(4,'Carrots',2,60,20,'https://images.unsplash.com/photo-1445282768818-728615cc910a?w=300'),
(5,'Milk',3,30,40,'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300'),
(6,'Bread',4,45,15,'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300'),
(7,'Orange Juice',5,90,18,'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=300'),
(8,'Rice',6,65,35,'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300');
INSERT IGNORE INTO deals (code,description,discount_percent,active) VALUES ('FRESH10','10 percent off eligible cart subtotal',10.00,TRUE);
INSERT IGNORE INTO delivery_slots (slot_label,capacity,booked,active) VALUES ('9 AM - 12 PM',10,0,TRUE),('12 PM - 3 PM',10,0,TRUE),('3 PM - 6 PM',10,0,TRUE),('6 PM - 9 PM',10,0,TRUE);
