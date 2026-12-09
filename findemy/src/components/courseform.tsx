"use client";

import { useActionState } from "react";
import { addCourse } from "../actions/course.action";

export default function CourseForm() {
  const [state, formAction, isPending] = useActionState(addCourse, {
    error: "",
  });
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Add a new Course</h1>

      <form action={formAction} className="max-w-md space-y-4">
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

        {state.error && <p className="text-sm text-red-500">{state.error}</p>}
        <button
          type="submit"
          disabled={isPending}
          className="rounded bg-purple-500 px-6 py-3 font-bold text-white"
        >
          {isPending ? "Saving..." : " Add New Course"}
        </button>
      </form>
    </div>
  );
}
