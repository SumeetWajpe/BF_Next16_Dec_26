import CourseList from "@/src/components/courselist";
import { Suspense } from "react";

export default function ListOfCourses() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <CourseList />
    </Suspense>
  );
}
