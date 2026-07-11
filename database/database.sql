CREATE DATABASE college_event;

USE college_event;

CREATE TABLE registrations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(20),
    college VARCHAR(100),
    department VARCHAR(100),
    year VARCHAR(20),
    event_name VARCHAR(100),
    gender VARCHAR(20)
);