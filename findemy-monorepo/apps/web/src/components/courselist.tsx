import { getCourses } from "../services/course.service";
import Course from "./course";

export default async function CourseList() {
  const courses = await getCourses();
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map(course => (
        <Course key={course.id} course={course} />
      ))}
    </div>
  );
}
