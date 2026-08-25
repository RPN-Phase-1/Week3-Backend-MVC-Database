CREATE DATABASE project_management;

USE project_management;

CREATE TABLE Employee (
    id_employee INT AUTO_INCREMENT PRIMARY KEY,
    employee_name VARCHAR(255),
    email VARCHAR(255) UNIQUE,
    role VARCHAR(255),
    hourly_rate DECIMAL(15,2)
);

CREATE TABLE Attendance (
    id_attendance INT AUTO_INCREMENT PRIMARY KEY,
    id_employee INT,
    attendance_date DATE,
    attendance_status ENUM(
        'Hadir',
        'Tidak Hadir',
        'Cuti',
        'Sakit',
        'Izin'
    ),

    CONSTRAINT fk_attendance_employee
        FOREIGN KEY (id_employee)
        REFERENCES Employee(id_employee),

    CONSTRAINT unique_employee_attendance
        UNIQUE (id_employee, attendance_date)
);


CREATE TABLE Project (
    id_project INT AUTO_INCREMENT PRIMARY KEY,
    project_name VARCHAR(255),
    project_description TEXT,
    id_manager INT,
    value_project DECIMAL(15,2),
    status_project ENUM(
        'On Progress',
        'Completed',
        'Cancelled'
    ),

    CONSTRAINT fk_project_manager
        FOREIGN KEY (id_manager)
        REFERENCES Employee(id_employee)
);


CREATE TABLE Task (
    id_task INT AUTO_INCREMENT PRIMARY KEY,
    task_name VARCHAR(255),
    task_description TEXT,
    deadline DATE,
    task_status ENUM(
        'Not Started',
        'On Progress',
        'Completed'
    ),
    id_project INT,
    id_employee INT,

    CONSTRAINT fk_task_project
        FOREIGN KEY (id_project)
        REFERENCES Project(id_project),

    CONSTRAINT fk_task_employee
        FOREIGN KEY (id_employee)
        REFERENCES Employee(id_employee)
);


CREATE TABLE Project_Employee (
    id_project_employee INT AUTO_INCREMENT PRIMARY KEY,
    id_project INT,
    id_employee INT,
    hourly_rate DECIMAL(15,2),
    total_working_time DECIMAL(10,2),

    CONSTRAINT fk_project_employee_project
        FOREIGN KEY (id_project)
        REFERENCES Project(id_project),

    CONSTRAINT fk_project_employee_employee
        FOREIGN KEY (id_employee)
        REFERENCES Employee(id_employee),

    CONSTRAINT unique_project_employee
        UNIQUE (id_project, id_employee)
);

CREATE TABLE Expenses (
    id_expenses INT AUTO_INCREMENT PRIMARY KEY,
    id_project_employee INT,
    total_expenses DECIMAL(15,2),
    expenses_date DATE,
    expenses_status ENUM(
        'Pending',
        'Paid'
    ),

    CONSTRAINT fk_expenses_project_employee
        FOREIGN KEY (id_project_employee)
        REFERENCES Project_Employee(id_project_employee)
);