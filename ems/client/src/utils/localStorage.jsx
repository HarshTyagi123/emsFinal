

const employees = [ 
  {
    "id": 1,
    "firstname": "Aarav",
    "email": "e@e.com",
    "password": "123",
    "taskCount": {
      "active": 1,
      "newTask": 0,
      "completed": 2,
      "failed": 0
    },
    "tasks": [
      {
        "title": "Prepare Sales Report",
        "description": "Compile Q2 sales data and summarize in a report.",
        "date": "2025-06-20",
        "category": "Sales",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      },
      {
        "title": "Team Meeting",
        "description": "Join weekly sync-up with team.",
        "date": "2025-06-19",
        "category": "Meetings",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Client Feedback Review",
        "description": "Go through client feedback and note key points.",
        "date": "2025-06-18",
        "category": "Client Relations",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      }
    ]
  },
  {
    "id": 2,
    "firstname": "Vikram",
    "email": "employee2@example.com",
    "password": "123",
    "taskCount": {
      "active": 1,
      "newTask": 1,
      "completed": 0,
      "failed": 1
    },
    "tasks": [
      {
        "title": "Fix Login Bug",
        "description": "Resolve the issue preventing user logins.",
        "date": "2025-06-20",
        "category": "Development",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Code Review",
        "description": "Review pull requests assigned today.",
        "date": "2025-06-21",
        "category": "Development",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ]
  },
  {
    "id": 3,
    "firstname": "Ishita",
    "email": "employee3@example.com",
    "password": "123",
    "taskCount": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    },
    "tasks": [
      {
        "title": "Schedule Interview",
        "description": "Coordinate with HR to schedule candidate interviews.",
        "date": "2025-06-22",
        "category": "HR",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Post Job Opening",
        "description": "Post new role openings on job portals.",
        "date": "2025-06-20",
        "category": "HR",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Follow Up with Candidate",
        "description": "Send follow-up emails to candidates post-interview.",
        "date": "2025-06-21",
        "category": "HR",
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 4,
    "firstname": "Rohit",
    "email": "employee4@example.com",
    "password": "123",
    "taskCount": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    },
    "tasks": [
      {
        "title": "Prepare Marketing Strategy",
        "description": "Draft Q3 marketing strategy presentation.",
        "date": "2025-06-18",
        "category": "Marketing",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Social Media Plan",
        "description": "Plan daily social media posts for next week.",
        "date": "2025-06-20",
        "category": "Marketing",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Email Campaign Analysis",
        "description": "Analyze performance of recent email campaigns.",
        "date": "2025-06-21",
        "category": "Marketing",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      }
    ]
  },
  {
    "id": 5,
    "firstname": "Neha",
    "email": "employee5@example.com",
    "password": "123",
    "taskCount": {
      "active": 1,
      "newTask": 1,
      "completed": 2,
      "failed": 1
    },
    "tasks": [
      {
        "title": "Server Maintenance",
        "description": "Perform routine maintenance on production servers.",
        "date": "2025-06-22",
        "category": "IT",
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false
      },
      {
        "title": "Backup Verification",
        "description": "Verify that daily backups are complete and error-free.",
        "date": "2025-06-21",
        "category": "IT",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Update Antivirus",
        "description": "Push antivirus updates to all machines.",
        "date": "2025-06-20",
        "category": "IT",
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true
      },
      {
        "title": "Network Audit",
        "description": "Perform internal network audit for vulnerabilities.",
        "date": "2025-06-19",
        "category": "Security",
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false
      }
    ]
  }
];

  
  

const admin = [ {
    "id": 100,
    "email": "admin@example.com",
    "password": "123"
  }
]

export const setLocalStorage = () =>{
    localStorage.setItem("employees",JSON.stringify(employees))
    localStorage.setItem("admin",JSON.stringify(admin))
}

export const getLocalStorage = () =>{
   const employees = JSON.parse(localStorage.getItem("employees"))
   const admin = JSON.parse(localStorage.getItem("admin"))
   return{employees,admin}
    
}
   
   