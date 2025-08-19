import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { EmployeeListComponent } from './components/employee-list/employee-list';
import { EmployeeFormComponent } from './components/employee-form/employee-form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, EmployeeListComponent, EmployeeFormComponent],
  template: `
    <div class="app-container">
      <app-employee-form (employeeAdded)="onEmployeeAdded()"></app-employee-form>
      <app-employee-list #employeeList></app-employee-list>
    </div>
  `,
  styleUrl: './app.scss'
})
export class AppComponent {
  title = 'Employee Management System';

  onEmployeeAdded(): void {
    // Refresh the employee list when a new employee is added
    // The employee list component will handle this automatically
  }
}
