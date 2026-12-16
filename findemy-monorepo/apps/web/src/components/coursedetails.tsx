import Image from "next/image";
import { notFound } from "next/navigation";
import LikeButton from "./likesbutton";
import TrackCourseView from "./trackcourseview";
import { getCourseById } from "../services/course.service";

type CourseDetailsProps = {
  params: Promise<{ id: string }>;
};

export default async function CourseDetails({ params }: CourseDetailsProps) {
  const { id } = await params;
  const course = await getCourseById(id);

  if (!course) {
    notFound();
  }

  return (
    <div className="mt-4 flex flex-col gap-8 rounded-lg border border-gray-200 bg-card text-card-foreground p-6 shadow-sm md:flex-row">
      <TrackCourseView course={course} />
      <div className="md:w-[70%]">
        <Image
          src={course.imageUrl}
          alt={course.title}
          width={1280}
          height={720}
          className="h-[70vh] w-full rounded-lg object-cover"
        />
      </div>

      <div className="flex flex-col space-y-4 md:w-[30%]">
        <h1 className="text-3xl font-bold">{course.title}</h1>
        <p className="text-gray-500">By {course.instructor}</p>

        <div className="flex items-center gap-4">
          <span>⭐ {course.rating}</span>
          <LikeButton initialLikes={course.likes} courseId={course.id} />
        </div>

        <p className="text-card-foreground">{course.description}</p>

        <div className="mt-auto flex items-center gap-4 border-t border-gray-200 pt-4">
          <span className="text-3xl font-bold">₹{course.price}</span>
          <button className="rounded bg-purple-700 px-6 py-3 font-bold text-white hover:bg-purple-800">
            Buy now
          </button>
        </div>
      </div>
    </div>
  );
}
