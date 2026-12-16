import { Suspense } from "react";

async function Slugs({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  return (
    <div>
      <ul>
        {slug.map(part => (
          <li className="mx-5" key={part}>
            {part}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CategoryPage({
  params,
}: PageProps<"/category/[...slug]">) {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Slugs params={params} />
    </Suspense>
  );
}
