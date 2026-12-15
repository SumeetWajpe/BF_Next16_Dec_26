"use client";

import { selectTotalLikes } from "../redux/courseSlice";
import { useAppSelector } from "../redux/hooks";

export default function Header() {
  const totalLikes = useAppSelector(selectTotalLikes);

  return (
    <header className="flex items-center border-b border-gray-200 bg-white px-8 py-4">
      <span className="text-xl font-bold text-purple-700">Findemy</span>
      <span className="ml-auto text-sm font-bold">
        👍 Total likes: {totalLikes}
      </span>
    </header>
  );
}
