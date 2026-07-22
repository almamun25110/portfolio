import type { ProjectFeature } from "@/types/project";

interface ProjectFeaturesProps {
  features: ProjectFeature[];
}

export default function ProjectFeatures({
  features,
}: ProjectFeaturesProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {features.map((feature) => (
        <article
          key={feature.title}
          className="rounded-xl border p-6"
        >
          <h3 className="font-semibold">
            {feature.title}
          </h3>

          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            {feature.description}
          </p>
        </article>
      ))}
    </div>
  );
}