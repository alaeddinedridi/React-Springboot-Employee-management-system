package com.app.employeeManagement.service;

import java.util.List;

import com.app.employeeManagement.model.Employee;

public interface EmployeeService {

	public List<Employee> getAllEmployees();
	public Employee addEmployee(Employee employee);
}
