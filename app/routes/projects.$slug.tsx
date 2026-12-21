/**
 * @copyright 2026 Eduardo Turcios. All rights reserved.
 * Unauthorized use, reproduction, or distribution of this file is strictly prohibited.
 */
import { Link, useLoaderData } from 'react-router';
import Markdown from 'react-markdown';
import type { Route } from './+types/projects.$slug';
import { projects } from '~/data/projects';
import { profile } from '~/load-context';
import { TechList } from '~/components/Projects';
import { GitHubIcon, Pixel } from '~/components/Icons';
import about from '../../ABOUT.md?raw';

function getProject(slug: string) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) throw new Response(null, { status: 404 });
  return project;
}

// A static host has no loader data for project URLs served from 404.html.
export function clientLoader({ params, serverLoader }: Route.ClientLoaderArgs) {
  getProject(params.slug);
  return serverLoader();
}

export function loader({ params }: Route.LoaderArgs) {
  const project = getProject(params.slug);
  return {
    project,
    author: profile.name,
    content: project.slug === 'portfolio-site' ? about : null,
  };
}

export function meta({ data }: Route.MetaArgs) {
  if (!data) return [{ title: 'Project not found' }];
  return [
    { title: `${data.project.name} — ${data.author}` },
    { name: 'description', content: data.project.description },
  ];
}

export default function ProjectDetail() {
  const { project, content } = useLoaderData<typeof loader>();
  const { name, description, bullets, image, repository, website, tech } = project;

  return (
    <main id='main' className='detail wrap'>
      <Link className='text-link' to='/#projects'>
        Back to projects
      </Link>
      <h1>
        {name}
        <span>.</span>
      </h1>
      <p className='lede'>{description}</p>
      <TechList tech={tech} />
      {image && <img className='detail-cover' src={image} alt='' width='1254' height='416' />}
      <div className='story'>
        {content ? (
          <Markdown>{content}</Markdown>
        ) : (
          <>
            <h2>How it works</h2>
            {bullets.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </>
        )}
      </div>
      <div className='actions'>
        {website && (
          <a className='button primary' href={website} target='_blank' rel='noopener noreferrer'>
            Visit website
          </a>
        )}
        {repository && (
          <a
            className='button secondary'
            href={repository}
            target='_blank'
            rel='noopener noreferrer'
          >
            <GitHubIcon />
            GitHub
          </a>
        )}
        <Link className='button secondary' to='/#projects'>
          <Pixel icon='folder' />
          All projects
        </Link>
      </div>
    </main>
  );
}
