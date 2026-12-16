import CourseList from "@/src/components/courselist";
import { Suspense } from "react";

export default function ListOfCourses() {
  return (
    <Suspense fallback={<CourseListSkeleton />}>
      <CourseList />
    </Suspense>
  );
}

function CourseListSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map(n => (
        <div key={n} className="rounded-lg border border-gray-200 bg-white">
          <div className="h-40 bg-gray-200" />
          <div className="space-y-3 p-5">
            <div className="h-5 w-3/4 rounded bg-gray-200" />
            <div className="h-4 w-1/2 rounded bg-gray-200" />
          </div>
        </div>
      ))}
    </div>
  );
}
