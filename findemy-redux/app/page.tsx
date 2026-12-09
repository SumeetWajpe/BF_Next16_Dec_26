import CourseList from "@/src/components/courselist";

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="mb-6 text-3xl font-bold">Courses</h1>
      <CourseList />
    </main>
  );
}
