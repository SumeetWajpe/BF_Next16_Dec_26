"use client";

import { useState } from "react";

type LikeButtonProps = {
  initialLikes: number;
};
export default function LikesButton({ initialLikes }: LikeButtonProps) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);

  function handleClick() {
    if (liked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setLiked(!liked);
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
