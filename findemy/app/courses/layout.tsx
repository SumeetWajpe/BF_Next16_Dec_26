import { courses } from "@/src/data/course.data";
import Link from "next/link";

export default function CoursesLayout({ children }: LayoutProps<"/">) {
  return (
    <div>
      <div className="mx-auto flex max-w-6xl gap-8 p-8">
        <aside className="w-56 shrink-0">
          <h2 className="mb-3 font-bold">All courses</h2>
          <ul className="space-y-2 text-sm">
            {courses.map(course => (
              <li key={course.id}>
                <Link
                  href={`/courses/details/${course.id}`}
                  className="hover:text-purple-700"
                >
                  {course.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}
