import { Course } from "@/src/types/course.type";

export const courses: Course[] = [
  {
    id: 1,
    title: "Next.js 16 for Beginners",
    rating: 4.7,
    likes: 1200,
    instructor: "Anita Rao",
    price: 499,
    description:
      "Start building modern web applications with Next.js 16, the React framework used by teams of every size. This course begins with the App Router and shows how folders become routes, how pages and layouts fit together, and how nested layouts let you share headers and sidebars without repeating code. You will learn the difference between Server Components and Client Components, when to add the 'use client' directive, and how to keep most of your code on the server for faster pages. We cover dynamic routes, catch-all segments, loading and error states, and fetching data directly inside components. Along the way you will build a small course catalogue app step by step. By the end, you will be comfortable creating, structuring and deploying a real Next.js project with confidence.",
    imageUrl: "https://picsum.photos/seed/nextjs/640/360",
  },
  {
    id: 2,
    title: "TypeScript Essentials",
    rating: 4.6,
    likes: 950,
    instructor: "Rahul Mehta",
    price: 399,
    description:
      "TypeScript adds a type system on top of JavaScript so you can catch mistakes before your code ever runs. This course explains the essentials in plain language with short, practical examples. You will start with basic types, type inference and union types, then move on to interfaces and type aliases for describing the shape of your data. We look at functions, optional and default parameters, and how to type arrays and objects safely. Generics are introduced gradually, so you understand why they exist before writing your own. You will also learn about narrowing, utility types such as Partial and Pick, and how to configure tsconfig for a real project. Finally, we apply everything to a React codebase, so you leave ready to use TypeScript in your daily work.",
    imageUrl: "https://picsum.photos/seed/typescript/640/360",
  },
  {
    id: 3,
    title: "Tailwind CSS Crash Course",
    rating: 4.5,
    likes: 780,
    instructor: "Sneha Kulkarni",
    price: 299,
    description:
      "Tailwind CSS lets you style interfaces directly in your markup using small utility classes, without switching between files. In this crash course you will learn the core ideas quickly and start building clean, responsive layouts right away. We cover spacing, typography, colours, borders and shadows, then move on to Flexbox and Grid for arranging content on the page. You will see how responsive prefixes such as md and lg adapt a design to phones, tablets and desktops, and how state variants like hover and focus add interactivity. The course also explains customising the theme, using arbitrary values, and keeping class lists readable as components grow. Through several mini projects, including a pricing card and a dashboard layout, you will gain the confidence to style any page with Tailwind.",
    imageUrl: "https://picsum.photos/seed/tailwind/640/360",
  },
  {
    id: 4,
    title: "React Hooks in Depth",
    rating: 4.8,
    likes: 1100,
    instructor: "Vikram Iyer",
    price: 449,
    description:
      "Hooks are the foundation of modern React, and this course helps you understand them properly rather than just copying patterns. We begin with useState and useEffect, explaining how renders work, why effects run when they do, and how to avoid common bugs such as stale values and infinite loops. You will then explore useRef for working with the DOM, useMemo and useCallback for performance, and useReducer for managing more complex state. We discuss useContext for sharing data across components and show how to write your own custom hooks to reuse logic cleanly. Newer hooks such as useTransition and useOptimistic are covered with real examples. Each lesson ends with a short exercise, so by the end you will write React components that are predictable, readable and easy to maintain.",
    imageUrl: "https://picsum.photos/seed/reacthooks/640/360",
  },
  {
    id: 5,
    title: "Node.js and REST APIs",
    rating: 4.6,
    likes: 870,
    instructor: "Priya Nair",
    price: 549,
    description:
      "Learn how to build reliable back-end services with Node.js and design REST APIs that front-end applications can depend on. The course starts with how Node.js works, including the event loop, modules and asynchronous code with promises and async/await. You will then create an API using Express, defining routes, handling requests and responses, and organising code into controllers and services. We cover validating input, returning helpful error messages, and using proper HTTP status codes. You will connect the API to a database, add authentication with JSON Web Tokens, and protect routes with middleware. Testing, logging and environment configuration are explained so your service is ready for production. By the end, you will have built and deployed a complete API for a course catalogue that you can connect to any front end.",
    imageUrl: "https://picsum.photos/seed/nodeapi/640/360",
  },
];
