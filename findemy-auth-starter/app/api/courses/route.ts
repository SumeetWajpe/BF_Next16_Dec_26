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
  const { title } = await request.json();
  const course = { id: String(courses.length + 1), title };
  courses.push(course);
  return Response.json(course, { status: 201 });
}
