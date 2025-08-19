# Employee Management System

A modern, responsive Employee Management System built with Angular 17 and Spring Boot, featuring a beautiful UI with full CRUD operations.

## 🚀 Features

- **Modern UI/UX**: Beautiful, responsive design with smooth animations
- **Full CRUD Operations**: Create, Read, Update, and Delete employees
- **Real-time Search**: Search employees by name, email, or department
- **Inline Editing**: Edit employee details directly in the table
- **Form Validation**: Comprehensive form validation with visual feedback
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Statistics Dashboard**: View total employee counts
- **Modern Styling**: CSS custom properties, gradients, and shadows

## 🛠️ Tech Stack

### Frontend
- **Angular 17** - Latest Angular framework with standalone components
- **SCSS** - Advanced CSS with variables and mixins
- **TypeScript** - Type-safe JavaScript
- **Responsive Design** - Mobile-first approach

### Backend
- **Spring Boot 3.5.4** - Java-based REST API
- **Spring Data JPA** - Database operations
- **MySQL** - Database
- **Lombok** - Reduce boilerplate code

## 📋 Prerequisites

- Node.js 18+ and npm
- Java 24+
- MySQL 8.0+
- Maven 3.6+

## 🚀 Quick Start

### 1. Start the Spring Boot Backend

Navigate to the root directory and start the Spring Boot application:

```bash
cd ..
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### 2. Start the Angular Frontend

In a new terminal, navigate to the Angular project and start the development server:

```bash
cd employee-ui
ng serve --port 5500
```

The frontend will be available at `http://localhost:5500`

### 3. Database Setup

Make sure MySQL is running and create a database named `ems`:

```sql
CREATE DATABASE ems;
```

Update the database credentials in `src/main/resources/application.properties` if needed.

## 🎯 How to Use

### Adding a New Employee
1. Click the "➕ Add New Employee" button
2. Fill in the required fields:
   - Full Name
   - Email Address
   - Department (select from dropdown)
   - Annual Salary
3. Click "Add Employee"

### Managing Employees
- **View**: All employees are displayed in a responsive table
- **Search**: Use the search bar to filter employees by name, email, or department
- **Edit**: Click the "✏️ Edit" button to edit employee details inline
- **Delete**: Click the "🗑️ Delete" button to remove an employee

### Features
- **Real-time Search**: Search updates as you type
- **Inline Editing**: Edit employee details without leaving the table
- **Form Validation**: Visual feedback for form errors
- **Responsive Design**: Works on all device sizes
- **Statistics**: View total employee counts

## 🎨 UI Components

### Employee List Component
- Displays all employees in a responsive table
- Search functionality with real-time filtering
- Inline editing capabilities
- Statistics dashboard
- Responsive design for all screen sizes

### Employee Form Component
- Collapsible form for adding new employees
- Form validation with visual feedback
- Department selection dropdown
- Salary input with currency symbol
- Smooth animations and transitions

## 🔧 Configuration

### Backend Configuration
The Spring Boot application is configured to:
- Run on port 8080
- Connect to MySQL database `ems`
- Enable CORS for `http://localhost:5500`
- Use Hibernate with auto-update DDL

### Frontend Configuration
The Angular application:
- Runs on port 5500
- Connects to backend at `http://localhost:8080`
- Uses modern Angular features (standalone components, signals)
- Implements responsive design patterns

## 📱 Responsive Design

The application is fully responsive and includes:
- Mobile-first design approach
- Breakpoints for tablet (768px) and desktop (1024px+)
- Touch-friendly interface elements
- Optimized layouts for different screen sizes

## 🎭 Styling Features

- **CSS Custom Properties**: Consistent theming with CSS variables
- **Modern Gradients**: Beautiful gradient backgrounds and buttons
- **Smooth Animations**: CSS transitions and keyframe animations
- **Box Shadows**: Depth and visual hierarchy
- **Typography**: Inter font family for excellent readability

## 🚀 Development

### Project Structure
```
employee-ui/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── employee-list/
│   │   │   └── employee-form/
│   │   ├── services/
│   │   ├── models/
│   │   └── app.ts
│   ├── styles.scss
│   └── main.ts
├── package.json
└── angular.json
```

### Available Commands
```bash
# Install dependencies
npm install

# Start development server
ng serve

# Build for production
ng build

# Run tests
ng test

# Lint code
ng lint
```

## 🔒 Security Features

- CORS configuration for local development
- Input validation and sanitization
- SQL injection prevention through JPA
- XSS protection through Angular's built-in security

## 📊 Performance Features

- Lazy loading of components
- Optimized bundle size
- Efficient change detection
- Responsive image handling
- Minimal DOM manipulation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 🆘 Support

If you encounter any issues:
1. Check the console for error messages
2. Verify database connectivity
3. Ensure both frontend and backend are running
4. Check browser compatibility

## 🎉 What's Next?

Potential enhancements for the future:
- User authentication and authorization
- Advanced filtering and sorting
- Export functionality (PDF, Excel)
- Real-time notifications
- Dark mode theme
- Multi-language support
- Advanced analytics dashboard
