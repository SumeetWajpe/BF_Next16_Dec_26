type CourseProps = {
  name: string;
};

export default function Course({ name }: CourseProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-bold">{name}</h2>
    </div>
  );
}
