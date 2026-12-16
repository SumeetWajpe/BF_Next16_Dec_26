"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { withContext } from "@repo/logger";

const API_URL = "http://localhost:3030";

export async function updateLikes(id: string, likes: number) {
  const log = withContext({ action: "updateLikes", courseId: id });
  log.info({ likes }, "updating likes");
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
  const log = withContext({ action: "addCourse" });

  if (!title || !instructor || !description) {
    log.warn({ title, instructor }, "validation failed: missing fields");
    return { error: "Please fill in the the fields !" };
  }

  if (price <= 0) {
    log.warn({ price }, "validation failed: bad price");
    return { error: "Price must be greater than 0." };
  }

  const res = await fetch(`${API_URL}/courses`, {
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

  if (!res.ok) {
    log.error({ status: res.status }, "API rejected the new course");
    return { error: "Could not save the course. Please retry." };
  }
  log.info({ title, price }, "course created");

  //revalidatePath("/courses", "layout");
  updateTag("courses");
  redirect("/courses");
}
