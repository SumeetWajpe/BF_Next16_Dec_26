"use client";
import { useEffect, useState } from "react";

type Course = { id: string; title: string; trainer: string; price: number };

// Small helper: send any GraphQL query to our API
async function gql(query: string) {
  const res = await fetch("/api/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
  });
  const { data } = await res.json();
  return data;
}

export default function Home() {
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    gql(`{ courses { id title trainer  price } }`).then(data =>
      setCourses(data.courses),
    );
  }, []);

  return (
    <main className="p-8 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Findemy</h1>

      <ul className="space-y-3">
        {courses.map(c => (
          <li key={c.id} className="border rounded p-4">
            <h2 className="font-semibold">{c.title}</h2>
            <p className="text-sm text-gray-600">
              {c.trainer} · ₹{c.price}
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}
