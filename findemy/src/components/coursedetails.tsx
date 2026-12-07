import Image from "next/image";
import { notFound } from "next/navigation";
import { courses } from "@/src/data/course.data";
import LikeButton from "./likesbutton";

type CourseDetailsProps = {
  params: Promise<{ id: string }>;
};

export default async function CourseDetails({ params }: CourseDetailsProps) {
  const { id } = await params;
  const course = courses.find(c => c.id === Number(id));

  if (!course) {
    notFound();
  }

  return (
    <div className="mt-4 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <Image
        src={course.imageUrl}
        alt={course.title}
        width={1280}
        height={720}
        className="h-72 w-full object-cover"
      />

      <div className="space-y-4 p-8">
        <h1 className="text-3xl font-bold">{course.title}</h1>
        <p className="text-gray-500">By {course.instructor}</p>
        <p className="text-gray-700">{course.description}</p>

        <div className="flex items-center gap-4">
          <span>⭐ {course.rating}</span>
          <LikeButton initialLikes={course.likes} />
        </div>

        <div className="flex items-center gap-4 border-t border-gray-200 pt-4">
          <span className="text-3xl font-bold">₹{course.price}</span>
          <button className="rounded bg-purple-700 px-6 py-3 font-bold text-white hover:bg-purple-800">
            Buy now
          </button>
        </div>

        {course.description}
      </div>
    </div>
  );
}
