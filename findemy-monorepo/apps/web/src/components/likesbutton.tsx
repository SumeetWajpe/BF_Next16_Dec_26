"use client";

import { useState } from "react";
import { updateLikes } from "../actions/course.action";
import { track } from "@repo/analytics";

type LikeButtonProps = {
  courseId: string;
  initialLikes: number;
};
export default function LikesButton({
  courseId,
  initialLikes,
}: LikeButtonProps) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);

  async function handleClick() {
    const newLikes = liked ? likes - 1 : likes + 1;
    setLikes(newLikes);
    setLiked(!liked);

    track("Course Liked", { courseId, liked: !liked });
    await updateLikes(courseId, newLikes);
  }
  return (
    <div>
      <button
        onClick={handleClick}
        className={`rounded-full border px-3 py-1 text-sm transition ${
          liked
            ? "border-purple-600 bg-purple-600 text-white"
            : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
        }`}
      >
        👍 {likes}
      </button>
    </div>
  );
}
