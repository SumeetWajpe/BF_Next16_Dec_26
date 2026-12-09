"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";

const API_URL = "http://localhost:3030";

export async function updateLikes(id: string, likes: number) {
  await fetch(`${API_URL}/courses/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ likes }),
  });
  updateTag("courses");
}

export type FormState = {
  error: string;
};

export async function addCourse(
  prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const title = formData.get("title") as string;
  const instructor = formData.get("instructor") as string;
  const price = Number(formData.get("price"));
  const description = formData.get("description") as string;

  if (!title || !instructor || !description) {
    return { error: "Please fill in the the fields !" };
  }

  if (price <= 0) {
    return { error: "Price must be greater than 0." };
  }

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

  //revalidatePath("/courses", "layout");
  updateTag("courses");
  redirect("/courses");
}
