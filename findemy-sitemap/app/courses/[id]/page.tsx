import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCourseById, getCourses } from "@/lib/courses";

type Props = { params: Promise<{ id: string }> };

// Pre-render every course page at build time
export async function generateStaticParams() {
  const courses = await getCourses();
  return courses.map((c) => ({ id: c.id }));
}

// Step 4: per-course metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const course = await getCourseById(id);
  if (!course) return { title: "Course not found" };

  return {
    title: course.title,
    description: course.description.slice(0, 155),
    alternates: { canonical: `/courses/${id}` },
    openGraph: {
      title: course.title,
      description: course.description,
      images: [course.imageUrl],
    },
  };
}

export default async function CoursePage({ params }: Props) {
  const { id } = await params;
  const course = await getCourseById(id);
  if (!course) notFound();

  // Step 5: structured data (JSON-LD)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.description,
    provider: { "@type": "Organization", name: "Findemy" },
  };

  return (
    <section className="space-y-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <img src={course.imageUrl} alt={course.title} className="rounded w-full max-w-xl" />
      <h1 className="text-3xl font-bold">{course.title}</h1>
      <p>{course.description}</p>
      <p className="text-gray-600">By {course.instructor} · ₹{course.price}</p>
    </section>
  );
}
