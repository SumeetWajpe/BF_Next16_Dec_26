import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

async function Welcome() {
  await connection();
  const session = await auth();
  if (!session) {
    redirect("/api/auth/signin");
  }
  return <p>Welcome back, {session.user?.name} ! Here are your courses.</p>;
}

export default function MyLearningPage() {
  return (
    <main className="p-8">
      <h1 className="mb-4 text-3xl font-bold">My learning</h1>
      <Suspense>
        <Welcome />
      </Suspense>
    </main>
  );
}
