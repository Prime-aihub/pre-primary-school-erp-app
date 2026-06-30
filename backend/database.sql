CREATE TABLE users (

id INT AUTO_INCREMENT PRIMARY KEY,

username VARCHAR(100) NOT NULL,

password VARCHAR(255) NOT NULL,

role ENUM(
'admin',
'teacher',
'student'
) NOT NULL,

status ENUM(
'active',
'inactive'
) DEFAULT 'active'

);

CREATE TABLE students (

id INT AUTO_INCREMENT PRIMARY KEY,

student_id VARCHAR(50) UNIQUE,

full_name VARCHAR(150),

class_name VARCHAR(50),

parent_name VARCHAR(150),

parent_mobile VARCHAR(20),

email VARCHAR(100),

photo VARCHAR(255),

user_id INT,

FOREIGN KEY (user_id)
REFERENCES users(id)

);

CREATE TABLE teachers (

id INT AUTO_INCREMENT PRIMARY KEY,

teacher_id VARCHAR(50) UNIQUE,

full_name VARCHAR(150),

mobile VARCHAR(20),

email VARCHAR(100),

assigned_class VARCHAR(50),

photo VARCHAR(255),

user_id INT,

FOREIGN KEY (user_id)
REFERENCES users(id)

);

CREATE TABLE classes (

id INT AUTO_INCREMENT PRIMARY KEY,

class_name VARCHAR(50),

teacher_id VARCHAR(50),

student_count INT DEFAULT 0

);