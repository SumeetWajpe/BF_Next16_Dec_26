import { auth } from "@/auth";
import { error } from "console";

const courses = [
  { id: "1", title: "Next.js 16 for Beginners" },
  { id: "2", title: "TypeScript Essentials" },
];

// Anyone can read
export async function GET() {
  return Response.json(courses);
}

// Anyone can add (for now!)
export async function POST(request: Request) {
  const session = await auth();

  // 401
  if (!session) {
    return Response.json({ error: "Please sign in" }, { status: 401 });
  }
  //403
  if (session.user?.email !== "admin@findemy.com") {
    return Response.json({ error: "Admins only" }, { status: 403 });
  }
  const { title } = await request.json();
  const course = { id: String(courses.length + 1), title };
  courses.push(course);
  return Response.json(course, { status: 201 });
}
