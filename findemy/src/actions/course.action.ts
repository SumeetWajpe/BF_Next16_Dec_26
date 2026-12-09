"use server";

const API_URL = "http://localhost:3030";

export async function updateLikes(id: string, likes: number) {
  await fetch(`${API_URL}/courses/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ likes }),
  });
}

export async function addCourse(formData: FormData) {
  const title = formData.get("title") as string;
  const instructor = formData.get("instructor") as string;
  const price = formData.get("price");
  const description = formData.get("description") as string;
  await fetch(`${API_URL}/courses`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title,
      instructor,
      price,
      description,
      rating: 0,
      likes: 0,
      imageUrl: `https://picsum.photos/seed/${encodeURIComponent(title)}/640/360`,
    }),
  });
}
