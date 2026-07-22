import { experiences } from "@/data/experience";

import ExperienceItem from "./experience-item";

export default function ExperienceTimeline() {
  return (
    <div className="relative space-y-16">
      {experiences.map(
        (experience, index) => (
          <ExperienceItem
            key={experience.id}
            experience={experience}
            index={index}
          />
        )
      )}
    </div>
  );
}