export type Course = {
  id: string;
  title: string;
  description: string;
  instructor: string;
  price: number;
  imageUrl: string;
  updatedAt: string;
};

const courses: Course[] = [
  {
    id: "react-basics",
    title: "React Basics",
    description:
      "Learn components, props, state and hooks by building a small course catalogue from scratch.",
    instructor: "Sumeet Wajpe",
    price: 499,
    imageUrl: "https://picsum.photos/seed/react/800/450",
    updatedAt: "2026-12-10",
  },
  {
    id: "nextjs-16",
    title: "Next.js 16 in Practice",
    description:
      "Build a full Next.js 16 app with the App Router, Server Components, data fetching and SEO.",
    instructor: "Sumeet Wajpe",
    price: 799,
    imageUrl: "https://picsum.photos/seed/nextjs/800/450",
    updatedAt: "2026-12-15",
  },
  {
    id: "typescript-essentials",
    title: "TypeScript Essentials",
    description:
      "Types, interfaces, generics and narrowing, explained with short, practical examples.",
    instructor: "Sumeet Wajpe",
    price: 399,
    imageUrl: "https://picsum.photos/seed/typescript/800/450",
    updatedAt: "2026-11-28",
  },
];

export async function getCourses(): Promise<Course[]> {
  return courses;
}

export async function getCourseById(id: string): Promise<Course | undefined> {
  return courses.find((c) => c.id === id);
}
