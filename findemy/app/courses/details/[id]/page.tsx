import { courses } from "@/src/data/course.data";
import { Suspense } from "react";

export function generateStaticParams() {
  return courses.map(course => ({
    id: String(course.id),
  }));
}

export default async function CourseDetailsPage({
  params,
}: PageProps<"/courses/details/[id]">) {
  const { id } = await params;
  return (
    <div>
      <Suspense fallback={<p>Loading coursedetails..</p>}>
        <h2>Course Details - {id} goes here..</h2>
      </Suspense>
    </div>
  );
}
