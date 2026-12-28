import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { KOTLIN_PROJECTS } from '../data/kotlinProjects';
import { RESOURCES_DATA } from '../data/resources';

const levels = ['Beginner', 'Intermediate', 'Advanced'] as const;
const resourcesById = new Map(RESOURCES_DATA.map(resource => [resource.id, resource]));

export function RecommendedKotlinProjects() {
  const [level, setLevel] = useState<(typeof levels)[number]>('Beginner');

  return (
    <section id="recommended-projects" aria-labelledby="project-heading" className="scroll-mt-24 space-y-5">
      <div>
        <h2 id="project-heading" className="text-3xl sm:text-4xl">Recommended Kotlin projects</h2>
        <p className="mt-2 max-w-2xl text-[#626367]">
          Pick a project by skill level. Each idea gives you a scope, a starter reference and a clear definition of done.
        </p>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Project difficulty">
        {levels.map(option => (
          <button key={option} type="button" aria-pressed={option === level}
            className="project-level resource-more" onClick={() => setLevel(option)}>
            {option}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" aria-label={`${level} project ideas`}>
        {KOTLIN_PROJECTS[level].map(project => {
          const reference = resourcesById.get(project.referenceId);
          return (
            <article key={project.title} className="project-idea">
              <p className="project-stack">{project.stack}</p>
              <h3 className="text-xl">{project.title}</h3>
              <p>{project.scope}</p>
              <p><strong>Done when</strong> {project.done}</p>
              {reference && (
                <a href={reference.externalUrl} target="_blank" rel="noopener noreferrer">
                  {reference.name} <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
