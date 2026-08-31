import { Injectable } from '@angular/core';

export interface Employee {
  id: number;
  name: string;
  age: number;
  designation: string;
  address: string;
}

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  employees: Employee[] = [
    { id: 1, name: 'Arun Kumar', age: 24, designation: 'Frontend Developer', address: 'Chennai' },
    { id: 2, name: 'Priya Sharma', age: 27, designation: 'UI Designer', address: 'Bengaluru' },
    { id: 3, name: 'Rahul Das', age: 29, designation: 'Software Tester', address: 'Kolkata' },
    { id: 4, name: 'Anjali Singh', age: 25, designation: 'Backend Developer', address: 'Delhi' },
    { id: 5, name: 'Vikram Rao', age: 30, designation: 'Project Manager', address: 'Hyderabad' },
    { id: 6, name: 'Sneha Iyer', age: 26, designation: 'Angular Developer', address: 'Chennai' },
    { id: 7, name: 'Karan Patel', age: 28, designation: 'Business Analyst', address: 'Mumbai' },
    { id: 8, name: 'Meera Nair', age: 24, designation: 'QA Engineer', address: 'Kochi' },
    { id: 9, name: 'Rohit Verma', age: 31, designation: 'Team Lead', address: 'Pune' },
    { id: 10, name: 'Divya Reddy', age: 27, designation: 'UX Designer', address: 'Hyderabad' }
  ];

  getEmployees() {
    return this.employees;
  }
}