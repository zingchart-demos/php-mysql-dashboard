-- Schema and seed plans for the dashboard.
-- Usage:  mysql -u root < schema.sql   (then load http://localhost:8000/genDB.php to generate sales)

CREATE DATABASE IF NOT EXISTS mydb;
USE mydb;

DROP TABLE IF EXISTS sales;
DROP TABLE IF EXISTS plans;

CREATE TABLE plans (
  id       INT AUTO_INCREMENT PRIMARY KEY,
  name     VARCHAR(50)   NOT NULL UNIQUE,
  cost     DECIMAL(8,2)  NOT NULL,
  expected INT           NOT NULL  -- expected number of sales
);

CREATE TABLE sales (
  sale_id INT AUTO_INCREMENT PRIMARY KEY,
  date    DATE NOT NULL,
  id      INT  NOT NULL,           -- references plans.id (name kept to match the PHP queries)
  FOREIGN KEY (id) REFERENCES plans(id)
);

-- genDB.php inserts sales for plan ids 1-5, in this order.
INSERT INTO plans (name, cost, expected) VALUES
  ('personal',   19.99, 50),
  ('startup',    29.99, 40),
  ('business',   49.99, 30),
  ('premium',    99.99, 20),
  ('enterprise', 199.99, 10);
