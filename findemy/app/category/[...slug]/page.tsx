import React from "react";

export default async function CategoryPage({
  params,
}: PageProps<"/category/[...slug]">) {
  const { slug } = await params;
  return (
    <div>
      {slug.map((part, index) => (
        <p>{part}</p>
      ))}
    </div>
  );
}
