import { Course } from "../types/course.type";
import { cacheLife, cacheTag } from "next/cache";
import { logger } from "@repo/logger";

const API_URL = "http://localhost:3030";

export async function getCourses(): Promise<Course[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("courses");
  // make an API call ()
  // fetch(url)
  //if(res-> ok) return json()

  // await new Promise(resolve => setTimeout(resolve, 2000)); // Just depicting skeleton
  logger.debug("fetching all courses from API");

  const res = await fetch(`${API_URL}/courses`);
  if (!res.ok) {
    throw new Error("Failed to fetch courses !");
  }
  return res.json();
}

export async function getCourseById(id: string): Promise<Course | undefined> {
  "use cache";
  cacheLife({ revalidate: 3600 });
  cacheTag("courses");

  logger.debug({ courseId: id }, "fetching course from API");

  const res = await fetch(`${API_URL}/courses/${id}`);

  if (res.status === 404) {
    return undefined;
  }

  if (!res.ok) {
    throw new Error("Failed to fetch course !");
  }

  return res.json();
}
