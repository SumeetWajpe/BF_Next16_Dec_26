import Link from "next/link";

export default function HomePage() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">Welcome to Findemy</h1>
      <p>Hands-on courses for developers.</p>
      <Link href="/courses" className="inline-block bg-purple-700 text-white px-4 py-2 rounded">
        Browse courses
      </Link>
    </section>
  );
}
