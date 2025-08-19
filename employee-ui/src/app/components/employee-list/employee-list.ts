import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Employee } from '../../models/employee';
import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.scss'
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  editingEmployee: Employee | null = null;
  searchTerm: string = '';
  filteredEmployees: Employee[] = [];

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.employeeService.getEmployees().subscribe({
      next: (data: Employee[]) => {
        this.employees = data;
        this.filterEmployees();
      },
      error: (error: any) => console.error('Error loading employees:', error)
    });
  }

  filterEmployees(): void {
    if (!this.searchTerm.trim()) {
      this.filteredEmployees = [...this.employees];
    } else {
      this.filteredEmployees = this.employees.filter(emp =>
        emp.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        emp.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        emp.department.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  }

  editEmployee(employee: Employee): void {
    this.editingEmployee = { ...employee };
  }

  isEditing(employee: Employee): boolean {
    return this.editingEmployee?.id === employee.id;
  }

  saveEmployee(): void {
    if (this.editingEmployee) {
      if (this.editingEmployee.id) {
        this.employeeService.updateEmployee(this.editingEmployee.id, this.editingEmployee).subscribe({
          next: () => {
            this.loadEmployees();
            this.editingEmployee = null;
          },
          error: (error: any) => console.error('Error updating employee:', error)
        });
      }
    }
  }

  cancelEdit(): void {
    this.editingEmployee = null;
  }

  deleteEmployee(id: number): void {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.employeeService.deleteEmployee(id).subscribe({
        next: () => {
          this.loadEmployees();
        },
        error: (error: any) => console.error('Error deleting employee:', error)
      });
    }
  }

  onSearchChange(): void {
    this.filterEmployees();
  }
}
