CREATE DATABASE IF NOT EXISTS trailboard;
USE trailboard;

CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(40) NOT NULL UNIQUE
);

CREATE TABLE trails (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(80) NOT NULL,
  completed TINYINT(1) NOT NULL DEFAULT 0,
  category_id INT NOT NULL,
  trail_id INT NULL,
  FOREIGN KEY (category_id) REFERENCES categories(id),
  FOREIGN KEY (trail_id) REFERENCES trails(id)
);

INSERT INTO categories (name)
VALUES ('Clearing'), ('Repair'), ('Signage'), ('Safety');

INSERT INTO trails (name)
VALUES ('Northern Maple Leaf'), ('Lake Ramsey Loop'), ('Kivi Park Ridge');