import CourseDetails from "@/src/components/coursedetails";
import { Suspense } from "react";

export default function CourseDetailsPage({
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
