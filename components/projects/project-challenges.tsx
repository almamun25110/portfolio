import type { ProjectChallenge } from "@/types/project";

interface ProjectChallengesProps {
  challenges: ProjectChallenge[];
}

export default function ProjectChallenges({
  challenges,
}: ProjectChallengesProps) {
  return (
    <div className="space-y-6">
      {challenges.map((item, index) => (
        <article
          key={`${item.challenge}-${index}`}
          className="rounded-xl border p-6"
        >
          <h3 className="font-semibold">
            Challenge
          </h3>

          <p className="mt-2 text-muted-foreground">
            {item.challenge}
          </p>

          <h3 className="mt-6 font-semibold">
            Solution
          </h3>

          <p className="mt-2 text-muted-foreground">
            {item.solution}
          </p>
        </article>
      ))}
    </div>
  );
}