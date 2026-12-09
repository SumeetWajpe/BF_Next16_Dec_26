"use client";

import { incrementLikes, selectCourses } from "../redux/courseSlice";
import { useAppDispatch, useAppSelector } from "../redux/hooks";

export default function CourseList() {
  const courses = useAppSelector(selectCourses);
  const dispatch = useAppDispatch();
  return (
    <ul className="space-y-3">
      {courses.map(course => (
        <li
          key={course.id}
          className="flex items-center justify-between rounded-lg border border-gray-200 p-4"
        >
          <span className="font-medium p-2">{course.title}</span>
          <button
            className="rounded-full border border-gray-300 px-3 py-1 text-sm hover:bg-gray-100"
            onClick={() => dispatch(incrementLikes(course.id))}
          >
            👍 {course.likes}
          </button>
        </li>
      ))}
    </ul>
  );
}
