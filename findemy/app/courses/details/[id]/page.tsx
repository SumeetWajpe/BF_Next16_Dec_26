import CourseDetails from "@/src/components/coursedetails";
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
  return (
    <div>
      <Suspense fallback={<p>Loading coursedetails..</p>}>
        <CourseDetails params={params} />
      </Suspense>
    </div>
  );
}

// category/development
// category/development/web-dev
// category/development/mobile/portrait
