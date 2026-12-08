"use server";

const API_URL = "http://localhost:3030";

export async function updateLikes(id: string, likes: number) {
  await fetch(`${API_URL}/courses/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ likes }),
  });
}
