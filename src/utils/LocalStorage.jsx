const admin = [
    {
      "id": 1,
      "email": "admin@example.com",
      "password": "123"
    }
  ]

const employees = [
  {
    id: 1,
    firstName: "Amit",
    email: "amit@example.com",
    password: "123",
    taskStats: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        taskNumber: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Design Login Page",
        description: "Create UI for login page",
        date: "2025-01-10",
        category: "Design"
      },
      {
        taskNumber: 2,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Fix Header Bug",
        description: "Resolve header alignment issue",
        date: "2025-01-05",
        category: "Bug Fix"
      },
      {
        taskNumber: 3,
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "API Integration",
        description: "Integrate payment API",
        date: "2025-01-03",
        category: "Development"
      }
    ]
  },

  {
    id: 2,
    firstName: "Rahul",
    email: "rahul@example.com",
    password: "123",
    taskStats: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        taskNumber: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Create Database Schema",
        description: "Design tables and relations",
        date: "2025-01-12",
        category: "Database"
      },
      {
        taskNumber: 2,
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        title: "Optimize Queries",
        description: "Improve database query performance",
        date: "2025-01-09",
        category: "Database"
      },
      {
        taskNumber: 3,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Backup Data",
        description: "Take full database backup",
        date: "2025-01-04",
        category: "Maintenance"
      }
    ]
  },

  {
    id: 3,
    firstName: "Sneha",
    email: "sneha@example.com",
    password: "123",
    taskStats: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        taskNumber: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Write API Documentation",
        description: "Document all REST APIs",
        date: "2025-01-11",
        category: "Documentation"
      },
      {
        taskNumber: 2,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Code Review",
        description: "Review teammate’s code",
        date: "2025-01-06",
        category: "Review"
      },
      {
        taskNumber: 3,
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Unit Testing",
        description: "Write unit tests for services",
        date: "2025-01-02",
        category: "Testing"
      }
    ]
  },

  {
    id: 4,
    firstName: "Priya",
    email: "priya@example.com",
    password: "123",
    taskStats: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0
    },
    tasks: [
      {
        taskNumber: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Create Landing Page",
        description: "Build responsive landing page",
        date: "2025-01-13",
        category: "Frontend"
      },
      {
        taskNumber: 2,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "CSS Refactoring",
        description: "Clean and optimize CSS code",
        date: "2025-01-07",
        category: "Frontend"
      },
      {
        taskNumber: 3,
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        title: "Accessibility Check",
        description: "Ensure WCAG compliance",
        date: "2025-01-08",
        category: "UI/UX"
      }
    ]
  },

  {
    id: 5,
    firstName: "Vikram",
    email: "vikram@example.com",
    password: "123",
    taskStats: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1
    },
    tasks: [
      {
        taskNumber: 1,
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        title: "Server Monitoring",
        description: "Monitor server health and uptime",
        date: "2025-01-14",
        category: "DevOps"
      },
      {
        taskNumber: 2,
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        title: "Deploy Update",
        description: "Deploy latest build to staging",
        date: "2025-01-06",
        category: "Deployment"
      },
      {
        taskNumber: 3,
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        title: "Docker Setup",
        description: "Configure Docker containers",
        date: "2025-01-01",
        category: "DevOps"
      }
    ]
  }
];


// localStorage.clear()

export const setLocalStorage = ()=>{
    localStorage.setItem('admin',JSON.stringify(admin))
    localStorage.setItem('employees',JSON.stringify(employees))

}

export const getLocalStorage = ()=>{
    const admin = JSON.parse(localStorage.getItem('admin'))
    const employees = JSON.parse(localStorage.getItem('employees'))

    return{employees}
}