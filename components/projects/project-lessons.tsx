interface ProjectLessonsProps {
  lessons: string[];
}

export default function ProjectLessons({
  lessons,
}: ProjectLessonsProps) {
  return (
    <ul className="space-y-3">
      {lessons.map((lesson) => (
        <li
          key={lesson}
          className="flex gap-3"
        >
          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />

          <span>{lesson}</span>
        </li>
      ))}
    </ul>
  );
}