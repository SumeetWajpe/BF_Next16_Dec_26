import CourseNav from "@/src/components/coursenav";
import CourseSidebar from "@/src/components/coursesidebar";
import { Suspense } from "react";

export default function CoursesLayout({ children }: LayoutProps<"/courses">) {
  return (
    <div className="flex min-h-screen w-full">
      <aside className="sticky top-0 h-screen w-64 shrink-0 overflow-y-auto border-r border-gray-200 bg-gray-50 px-4 py-6">
        <h2 className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
          All courses
        </h2>
        <Suspense
          fallback={<p className="px-3 text-sm text-gray-500">Loading...</p>}
        >
          <CourseSidebar />
        </Suspense>
      </aside>

      <main className="flex-1 px-8 py-6">{children}</main>
    </div>
  );
}
