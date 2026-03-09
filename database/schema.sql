-- Create database
CREATE DATABASE IF NOT EXISTS bookstore_db;
USE bookstore_db;

-- Books table
CREATE TABLE IF NOT EXISTS books (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    category VARCHAR(255),
    price DOUBLE,
    rating DOUBLE,
    description TEXT
);

-- Optional: sample data
-- INSERT INTO books (title, author, category, price, rating, description) VALUES
-- ('Clean Code', 'Robert Martin', 'Programming', 39.99, 4.5, 'A handbook of agile software craftsmanship.'),
-- ('The Pragmatic Programmer', 'David Thomas', 'Programming', 44.99, 4.6, 'Your journey to mastery.');
