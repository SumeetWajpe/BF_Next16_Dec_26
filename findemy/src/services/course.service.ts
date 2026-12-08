import { Course } from "../types/course.type";

const API_URL = "http://localhost:3030";

export async function getCourses(): Promise<Course[]> {
  // make an API call ()
  // fetch(url)
  //if(res-> ok) return json()

  const res = await fetch(`${API_URL}/courses`);
  if (!res.ok) {
    throw new Error("Failed to fetch courses !");
  }
  return res.json();
}
