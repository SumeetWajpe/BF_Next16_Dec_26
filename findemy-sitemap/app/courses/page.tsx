import type { Metadata } from "next";
import Link from "next/link";
import { getCourses } from "@/lib/courses";

export const metadata: Metadata = {
  title: "All courses",
  description: "Browse every Findemy course.",
  alternates: { canonical: "/courses" },
};

export default async function CoursesPage() {
  const courses = await getCourses();

  return (
    <section>
      <h1 className="text-2xl font-bold mb-4">All courses</h1>
      <ul className="grid gap-4 sm:grid-cols-3">
        {courses.map((course) => (
          <li key={course.id} className="bg-white rounded shadow p-4">
            <Link href={`/courses/${course.id}`}>
              <img src={course.imageUrl} alt={course.title} className="rounded mb-2" />
              <h2 className="font-semibold">{course.title}</h2>
              <p className="text-sm text-gray-600">₹{course.price}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
