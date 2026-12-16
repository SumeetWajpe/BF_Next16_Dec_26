"use client";

import { useEffect } from "react";
import { track } from "@repo/analytics";
import { Course } from "../types/course.type";

export default function TrackCourseView({ course }: { course: Course }) {
  useEffect(() => {
    track("Course Viewed", { courseId: course.id, title: course.title, price: course.price });
  }, [course]);
  return null;
}
