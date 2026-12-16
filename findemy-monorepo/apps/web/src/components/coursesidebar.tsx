import CourseNav from "./coursenav";
import { getCourses } from "@/src/services/course.service";

export default async function CourseSidebar() {
  const courses = await getCourses();

  return (
    <CourseNav courses={courses.map(({ id, title }) => ({ id, title }))} />
  );
}
