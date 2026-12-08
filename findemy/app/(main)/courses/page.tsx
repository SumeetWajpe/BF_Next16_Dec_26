import Course from "@/src/components/course";
import { courses } from "@/src/data/course.data";

export default function ListOfCourses() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map(course => (
        <Course key={course.id} course={course} />
      ))}
    </div>
  );
}
