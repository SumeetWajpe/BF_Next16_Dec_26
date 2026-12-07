import { Course } from "@/src/types/course.type";

export const courses: Course[] = [
  {
    id: 1,
    title: "Next.js 16 for Beginners",
    rating: 4.7,
    likes: 1200,
    instructor: "Anita Rao",
    price: 499,
    description: "Learn the App Router, pages, layouts and Server Components.",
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
      "Types, interfaces and generics explained with simple examples.",
    imageUrl: "https://picsum.photos/seed/typescript/640/360",
  },
  {
    id: 3,
    title: "Tailwind CSS Crash Course",
    rating: 4.5,
    likes: 780,
    instructor: "Sneha Kulkarni",
    price: 299,
    description: "Build clean, responsive layouts using utility classes.",
    imageUrl: "https://picsum.photos/seed/tailwind/640/360",
  },
];