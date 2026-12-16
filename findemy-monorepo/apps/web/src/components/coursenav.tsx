"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type CourseNavProps = {
  courses: { id: string; title: string }[];
};

export default function CourseNav({ courses }: CourseNavProps) {
  const pathname = usePathname();

  return (
    <ul className="space-y-1">
      {courses.map(course => {
        const href = `/courses/details/${course.id}`;
        const isActive = pathname === href;

        return (
          <li key={course.id}>
            <Link
              href={href}
              className={`block rounded-md border-l-4 px-3 py-2 text-sm transition-colors ${
                isActive
                  ? "border-purple-700 bg-purple-50 font-semibold text-purple-800"
                  : "border-transparent text-gray-700 hover:bg-gray-100 hover:text-purple-700"
              }`}
            >
              {course.title}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
