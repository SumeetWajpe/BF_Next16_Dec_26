"use client";

type LikeButtonProps = {
  initialLikes: number;
};
export default function LikesButton({ initialLikes }: LikeButtonProps) {
  function handleClick() {
    console.log("You clicked -> likes ++ !");
  }
  return (
    <div>
      <button
        onClick={handleClick}
        className={`rounded-full border px-3 py-1 text-sm transition ${
          initialLikes
            ? "border-purple-600 bg-purple-600 text-white"
            : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
        }`}
      >
        👍 {initialLikes}
      </button>
    </div>
  );
}
