import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Employee } from '../../models/employee';
import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.scss'
})
export class EmployeeFormComponent {
  @Output() employeeAdded = new EventEmitter<void>();
  
  employee: Employee = {
    name: '',
    email: '',
    department: '',
    salary: 0
  };

  departments = [
    'Engineering',
    'Marketing',
    'Sales',
    'Human Resources',
    'Finance',
    'Operations',
    'Customer Support',
    'Product Management'
  ];

  isSubmitting = false;
  showForm = false;

  constructor(private employeeService: EmployeeService) {}

  toggleForm(): void {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.resetForm();
    }
  }

  resetForm(): void {
    this.employee = {
      name: '',
      email: '',
      department: '',
      salary: 0
    };
  }

  onSubmit(): void {
    if (this.isFormValid()) {
      this.isSubmitting = true;
      
      this.employeeService.createEmployee(this.employee).subscribe({
        next: () => {
          this.employeeAdded.emit();
          this.resetForm();
          this.showForm = false;
          this.isSubmitting = false;
        },
        error: (error: any) => {
          console.error('Error creating employee:', error);
          this.isSubmitting = false;
        }
      });
    }
  }

  isFormValid(): boolean {
    return this.employee.name.trim() !== '' &&
           this.employee.email.trim() !== '' &&
           this.employee.department.trim() !== '' &&
           this.employee.salary > 0;
  }

  getValidationClass(field: keyof Employee): string {
    if (field === 'salary') {
      return this.employee[field] > 0 ? 'valid' : 'invalid';
    }
    const value = this.employee[field];
    if (typeof value === 'string') {
      return value.trim() !== '' ? 'valid' : 'invalid';
    }
    return value && value.toString().trim() !== '' ? 'valid' : 'invalid';
  }
}
