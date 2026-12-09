import { addCourse } from "@/src/actions/course.action";

export default function NewCoursePage() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Add a new Course</h1>

      <form action={addCourse} className="max-w-md space-y-4">
        <input
          type="text"
          name="title"
          placeholder="Course Title"
          className="w-full rounded border border-gray-300 p-3"
        />
        <input
          type="text"
          name="instructor"
          placeholder="Course Instructor"
          className="w-full rounded border border-gray-300 p-3"
        />
        <input
          type="number"
          name="price"
          placeholder="Course Price"
          className="w-full rounded border border-gray-300 p-3"
        />
        <textarea
          name="description"
          placeholder="Description"
          rows={4}
          className="w-full rounded border border-gray-300 p-3"
        ></textarea>
        <button
          type="submit"
          className="rounded bg-purple-500 px-6 py-3 font-bold text-white"
        >
          Add New Course
        </button>
      </form>
    </div>
  );
}
