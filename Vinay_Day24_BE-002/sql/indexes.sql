CREATE INDEX idx_employee_name
ON employees(name);

CREATE INDEX idx_employee_email
ON employees(email);

CREATE INDEX idx_attendance_employee
ON attendance(employee_id);

CREATE INDEX idx_leave_employee
ON leaves(employee_id);