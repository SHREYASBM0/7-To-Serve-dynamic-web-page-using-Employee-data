import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Employee, EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  employees: Employee[] = [];

  constructor(private employeeService: EmployeeService) {
    this.employees = this.employeeService.getEmployees();
  }
}