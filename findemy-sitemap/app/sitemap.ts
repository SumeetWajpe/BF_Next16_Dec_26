import type { MetadataRoute } from "next";
import { getCourses } from "@/lib/courses";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL!;

// Steps 1 + 2: served at /sitemap.xml
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const courses = await getCourses();

  const coursePages = courses.map((course) => ({
    url: `${BASE_URL}/courses/${course.id}`,
    lastModified: new Date(course.updatedAt),
    images: [course.imageUrl],
  }));

  return [
    { url: `${BASE_URL}/`, lastModified: new Date() },
    { url: `${BASE_URL}/courses`, lastModified: new Date() },
    ...coursePages,
  ];
}
