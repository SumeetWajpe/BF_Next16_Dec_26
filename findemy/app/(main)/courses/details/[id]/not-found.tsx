import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";

export default function CourseNotFound() {
  return (
    <div>
      Sorry unable to fetch the course !
      <Link href="/courses" className={buttonVariants()}>
        Browse all courses
      </Link>
    </div>
  );
}
