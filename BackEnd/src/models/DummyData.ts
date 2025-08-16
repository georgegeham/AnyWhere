import { Types } from "mongoose";
const dummyQuizzes = [
  {
    title: "JavaScript Basics Quiz",
    course: {
      name: "JavaScript 101",
      code: "JS101",
      id: new Types.ObjectId("66c9f3d92a1e8f9d26f73e11"),
    },
    dueDate: new Date("2025-09-01T23:59:59Z"),
    questions: [
      {
        question: "Which of the following is NOT a JavaScript data type?",
        options: ["String", "Boolean", "Number", "Character"],
        correctAnswer: "Character",
      },
      {
        question: "What keyword is used to declare a constant in JavaScript?",
        options: ["var", "let", "const", "constant"],
        correctAnswer: "const",
      },
    ],
  },
  {
    title: "Database Fundamentals Quiz",
    course: {
      name: "Database Systems",
      code: "DB201",
      id: new Types.ObjectId("66c9f3d92a1e8f9d26f73e12"),
    },
    dueDate: new Date("2025-09-10T23:59:59Z"),
    questions: [
      {
        question: "Which SQL command is used to remove a table?",
        options: ["DELETE", "DROP", "REMOVE", "CLEAR"],
        correctAnswer: "DROP",
      },
      {
        question: "Which of these is a NoSQL database?",
        options: ["MySQL", "PostgreSQL", "MongoDB", "SQLite"],
        correctAnswer: "MongoDB",
      },
    ],
  },
  {
    title: "HTML & CSS Basics Quiz",
    course: {
      name: "Web Design Fundamentals",
      code: "WD101",
      id: new Types.ObjectId("66c9f3d92a1e8f9d26f73e13"),
    },
    dueDate: new Date("2025-08-25T23:59:59Z"),
    questions: [
      {
        question: "What does HTML stand for?",
        options: [
          "Hyper Trainer Marking Language",
          "Hyper Text Markup Language",
          "Hyper Text Marketing Language",
          "Hyper Tool Multi Language",
        ],
        correctAnswer: "Hyper Text Markup Language",
      },
      {
        question: "Which CSS property changes text color?",
        options: ["text-style", "color", "font-color", "text-color"],
        correctAnswer: "color",
      },
    ],
  },
];
const dummyAnnouncements = [
  {
    content:
      "Welcome to the new semester! Please check your course dashboard for updates.",
    creator: {
      name: "Dr. Sarah Johnson",
      imageURL: "https://randomuser.me/api/portraits/women/44.jpg",
      id: "64f5c1e7b9a3f4c8a2e4a111",
    },
    course: {
      name: "Introduction to Computer Science",
      code: "CS101",
      id: "64f5c1e7b9a3f4c8a2e4a211",
    },
    createdAt: "2025-08-01T10:00:00.000Z",
  },
  {
    content: "Project submission deadline extended to next Friday.",
    creator: {
      name: "Prof. Ahmed Ali",
      imageURL: "https://randomuser.me/api/portraits/men/44.jpg",
      id: "64f5c1e7b9a3f4c8a2e4a112",
    },
    course: {
      name: "Software Engineering",
      code: "SE202",
      id: "64f5c1e7b9a3f4c8a2e4a212",
    },
    createdAt: "2025-08-05T15:30:00.000Z",
  },
  {
    content: "Midterm exam will be held in Lab 3 at 9 AM.",
    creator: {
      name: "Dr. Emily Brown",
      imageURL: "https://randomuser.me/api/portraits/women/44.jpg",
      id: "64f5c1e7b9a3f4c8a2e4a113",
    },
    course: {
      name: "Database Systems",
      code: "DB301",
      id: "64f5c1e7b9a3f4c8a2e4a213",
    },
    createdAt: "2025-08-10T08:00:00.000Z",
  },
  {
    content:
      "Midterm exam schedule for Data Structures has been posted. Please check the portal for more details.",
    createdAt: "2025-08-14T10:30:00Z",
    creator: {
      name: "Dr. Sarah Johnson",
      imageURL: "https://randomuser.me/api/portraits/women/44.jpg",
      id: "66be1c2f2f9b4e3f8d7e6b21",
    },
    course: {
      name: "Data Structures",
      code: "CS201",
      id: "66be1c2f2f9b4e3f8d7e6b30",
    },
  },
  {
    content:
      "Guest lecture on AI in Education will take place next Monday in Hall 3.",
    createdAt: "2025-08-15T08:00:00Z",
    creator: {
      name: "Prof. Michael Carter",
      imageURL: "https://randomuser.me/api/portraits/men/44.jpg",
      id: "66be1c2f2f9b4e3f8d7e6b22",
    },
    course: {
      name: "Artificial Intelligence",
      code: "CS401",
      id: "66be1c2f2f9b4e3f8d7e6b31",
    },
  },
];
