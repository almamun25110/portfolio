import ProjectCardSkeleton from "./project-card-skeleton";

interface ProjectGridSkeletonProps {
  count?: number;
}

export default function ProjectGridSkeleton({
  count = 4,
}: ProjectGridSkeletonProps) {
  return (
    <div className="grid gap-8 sm:grid-cols-1 lg:grid-cols-2">
      {Array.from({ length: count }).map((_, index) => (
        <ProjectCardSkeleton key={index} />
      ))}
    </div>
  );
}