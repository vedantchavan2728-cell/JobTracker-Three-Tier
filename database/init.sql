CREATE DATABASE IF NOT EXISTS jobtrack;

USE jobtrack;

CREATE TABLE IF NOT EXISTS applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    company VARCHAR(100) NOT NULL,
    job_role VARCHAR(100) NOT NULL,
    location VARCHAR(100) NOT NULL,
    status ENUM(
        'Applied',
        'Interview',
        'Selected',
        'Rejected'
    ) DEFAULT 'Applied',
    applied_date DATE NOT NULL
);