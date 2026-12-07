import { Course as CourseType } from "@/src/types/course.type";
import Image from "next/image";
import LikesButton from "./likesbutton";
import Link from "next/link";
type CourseProps = {
  course: CourseType;
};

export default function Course({ course }: CourseProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <Link href={"/courses/details/" + course.id}>
        <Image
          src={course.imageUrl}
          alt={course.title}
          width={640}
          height={360}
          className="h-40 w-full object-cover"
        />
      </Link>

      <div className="p-5">
        <h2 className="text-lg font-bold">{course.title}</h2>
        <p className="text-sm text-gray-500">By {course.instructor}</p>
        <p className="mt-2 text-sm text-gray-700">{course.description}</p>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-sm">⭐ {course.rating}</span>
            <LikesButton initialLikes={course.likes} />
          </div>
          <span className="text-lg font-bold">₹{course.price}</span>
        </div>
      </div>
    </div>
  );
}
