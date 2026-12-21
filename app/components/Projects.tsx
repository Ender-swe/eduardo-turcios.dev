/**
 * @copyright 2026 Eduardo Turcios. All rights reserved.
 * Unauthorized use, reproduction, or distribution of this file is strictly prohibited.
 */
import { Link } from 'react-router';
import { projects, type Project } from '~/data/projects';
import { GitHubIcon } from './Icons';

export function TechList({ tech }: { tech: string[] }) {
  return (
    <ul className='tech'>
      {tech.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const { name, slug, image, description, repository, website, tech } = project;
  return (
    <article className='project'>
      {image && (
        <div className='cover'>
          <img src={image} alt='' width='1254' height='416' loading='lazy' />
        </div>
      )}
      <div className='project-heading'>
        <h3>
          <Link to={`/projects/${slug}`}>{name}</Link>
        </h3>
        {repository && (
          <a
            className='repository'
            href={repository}
            aria-label={`${name} on GitHub`}
            target='_blank'
            rel='noopener noreferrer'
          >
            <GitHubIcon />
          </a>
        )}
      </div>
      <p>{description}</p>
      <TechList tech={tech.slice(0, 3)} />
      {website && (
        <a className='button' href={website} target='_blank' rel='noopener noreferrer'>
          Visit website
        </a>
      )}
    </article>
  );
}

export function Projects() {
  return (
    <section className='wrap section' id='projects'>
      <h2>
        Selected projects<span>.</span>
      </h2>
      <div className='project-grid'>
        {projects
          .filter((project) => project.image)
          .map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
      </div>
      <details className='archive'>
        <summary>More projects</summary>
        <div className='project-grid'>
          {projects
            .filter((project) => !project.image)
            .map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
        </div>
      </details>
    </section>
  );
}
