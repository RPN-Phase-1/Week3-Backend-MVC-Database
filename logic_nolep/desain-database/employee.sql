CREATE TABLE Employee (
  employee_id INTEGER PRIMARY KEY AUTOINCREMENT,
  employee_name VARCHAR(100) NOT NULL,
  role VARCHAR(20) CHECK (role IN ('manager', 'employee')),
  salary DECIMAL CHECK (salary >= 0),
  email VARCHAR(100) UNIQUE NOT NULL,
  manager_id INTEGER,
  FOREIGN KEY (manager_id) REFERENCES Employee (employee_id)
);

CREATE TABLE Project (
  project_id INTEGER PRIMARY KEY AUTOINCREMENT,
  manager_id INTEGER,
  project_title VARCHAR(150) NOT NULL,
  project_description TEXT,
  start_date DATE,
  end_date DATE,
  status VARCHAR(20) CHECK (status IN ('active', 'completed', 'on_hold')),
  budget DECIMAL(15,2),
  revenue DECIMAL(15,2),
  FOREIGN KEY (manager_id) REFERENCES Employee (employee_id)
);

CREATE TABLE Attendance (
  attendance_id INTEGER PRIMARY KEY AUTOINCREMENT,
  employee_id INTEGER,
  date DATE DEFAULT CURRENT_DATE,
  in_time TIMESTAMP,
  out_time TIMESTAMP,
  status VARCHAR(20),
  FOREIGN KEY (employee_id) REFERENCES Employee (employee_id) ON DELETE CASCADE
);

CREATE TABLE Task (
  task_id INTEGER PRIMARY KEY AUTOINCREMENT,
  project_id INTEGER,
  employee_id INTEGER,
  task_name VARCHAR(255) NOT NULL,
  task_status VARCHAR(20) CHECK (task_status IN ('todo', 'in_progress', 'done')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  deadline DATE,
  FOREIGN KEY (project_id) REFERENCES Project (project_id) ON DELETE CASCADE,
  FOREIGN KEY (employee_id) REFERENCES Employee (employee_id)
);

CREATE TABLE Team (
  team_id INTEGER PRIMARY KEY AUTOINCREMENT,
  employee_id INTEGER,
  project_id INTEGER,
  emp_role VARCHAR(50),
  FOREIGN KEY (employee_id) REFERENCES Employee (employee_id),
  FOREIGN KEY (project_id) REFERENCES Project (project_id)
);

CREATE TABLE Expense (
  transaction_id INTEGER PRIMARY KEY AUTOINCREMENT,
  paid_employee_id INTEGER,
  project_id INTEGER,
  description TEXT,
  amount DECIMAL NOT NULL,
  date DATE DEFAULT CURRENT_DATE,
  FOREIGN KEY (paid_employee_id) REFERENCES Employee (employee_id),
  FOREIGN KEY (project_id) REFERENCES Project (project_id)
);

-- check attandance
SELECT 
    e.employee_name, 
    a.date, 
    a.in_time, 
    a.out_time, 
    a.status AS attendance_status
FROM Employee e
JOIN Attendance a ON e.employee_id = a.employee_id
ORDER BY a.date DESC, e.employee_name;

-- task list
SELECT 
    e.employee_name, 
    p.project_title, 
    t.task_name, 
    t.task_status, 
    t.deadline
FROM Employee e
JOIN Task t ON e.employee_id = t.employee_id
JOIN Project p ON t.project_id = p.project_id
ORDER BY e.employee_name, t.deadline ASC;

-- pm management
SELECT 
    m.employee_name AS manager_name, 
    p.project_title, 
    p.status AS project_status, 
    p.start_date, 
    p.end_date
FROM Project p
JOIN Employee m ON p.manager_id = m.employee_id
WHERE m.role = 'manager'
ORDER BY manager_name, p.start_date DESC;

-- employee team
SELECT 
    p.project_title, 
    e.employee_name, 
    tm.emp_role AS team_role
FROM Project p
JOIN Team tm ON p.project_id = tm.project_id
JOIN Employee e ON tm.employee_id = e.employee_id
ORDER BY p.project_title, e.employee_name;

-- expense
SELECT 
    p.project_title, 
    SUM(ex.amount) AS total_project_expenses
FROM Project p
JOIN Expense ex ON p.project_id = ex.project_id
GROUP BY p.project_id, p.project_title
ORDER BY total_project_expenses DESC;

-- profit
SELECT 
    p.project_title, 
    p.revenue,
    SUM(ex.amount) AS total_expenses,
    (p.revenue - SUM(ex.amount)) AS calculated_profit
FROM Project p
JOIN Expense ex ON p.project_id = ex.project_id
GROUP BY p.project_id, p.project_title, p.revenue
ORDER BY calculated_profit DESC;