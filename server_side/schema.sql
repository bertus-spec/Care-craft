-- Database schema for CARE CRAFT application
-- Run this SQL script to create the necessary tables

-- Create database (if not exists)
CREATE DATABASE IF NOT EXISTS care_craft_db;
USE care_craft_db;

-- Products table
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL DEFAULT 0,
    category VARCHAR(100) NOT NULL,
    rating DECIMAL(3, 2) DEFAULT 0,
    image VARCHAR(255),
    location VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Donations table
CREATE TABLE IF NOT EXISTS donations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100) NOT NULL,
    target_amount DECIMAL(15, 2) NOT NULL DEFAULT 0,
    current_amount DECIMAL(15, 2) DEFAULT 0,
    image VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Users table for authentication
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    balance DECIMAL(15, 2) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample data for testing
INSERT INTO products (name, description, price, category, rating, image, location) VALUES
('Tas Anyaman Rotan Premium', 'Tas anyaman tangan dari rotan pilihan dengan desain modern. Kuat dan tahan lama untuk penggunaan sehari-hari.', 125000, 'crafts', 4.8, '🧺', 'Desa Sukawana, Bali'),
('Keripik Singkong Organik', 'Keripik singkong gurih dengan bahan alami tanpa pengawet. Dibuat oleh ibu-ibu di desa.', 25000, 'food', 4.9, '🍪', 'Desa Cirebon, Jawa Barat');

INSERT INTO donations (title, description, category, target_amount, current_amount, image) VALUES
('Pembangunan Jalan Menuju Desa Terpencil', 'Proyek pembangunan jalan sepanjang 5km yang menghubungkan 3 desa terpencil dengan akses transportasi yang lebih baik untuk anak-anak sekolah dan distribusi kebutuhan pokok.', 'pembangunan', 150000000, 100000000, 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=200&fit=crop'),
('Program Makan Siang untuk Anak Sekolah', 'Program pemberian makan siang bergizi untuk 200 anak sekolah di 4 desa terpencil untuk meningkatkan konsentrasi belajar dan kesehatan anak.', 'makanan', 75000000, 60000000, 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400&h=200&fit=crop');
