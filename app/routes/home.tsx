/**
 * @copyright 2026 Eduardo Turcios. All rights reserved.
 * Unauthorized use, reproduction, or distribution of this file is strictly prohibited.
 */
import type { Route } from './+types/home';
import { Hero } from '~/components/Hero';
import { Projects } from '~/components/Projects';
import { Education } from '~/components/Education';
import { Experience } from '~/components/Experience';
import { Contact } from '~/components/Contact';
import { profile } from '~/load-context';

export function loader() {
  return profile;
}

export function meta({ data }: Route.MetaArgs) {
  const title = `${data?.name} — Software Engineer`;
  const description =
    'Full-stack developer and Marine Corps veteran in Houston, Texas. Explore my software projects, experience, and technical background.';
  return [
    { title },
    { name: 'description', content: description },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:image', content: 'https://www.eduardo-turcios.dev/images/rooftop.webp' },
  ];
}

const skills = [
  ['Languages', 'TypeScript, JavaScript, C#, Go, Python, SQL'],
  ['Web & APIs', 'React, .NET, Node.js, Express, gRPC, Protocol Buffers, Socket.IO, Sequelize'],
  ['Infrastructure', 'Azure, Docker, Nginx, PostgreSQL, GitHub Actions, Git'],
];

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <main id='main'>
        <Hero profile={loaderData} />
        <Projects />
        <Experience />
        <section id='about' className='wrap section'>
          <h2>
            About me<span>.</span>
          </h2>
          <p className='bio'>
            After four years in the Marine Corps, I studied computer science in New York. I’m now
            based in Houston, where I build web applications and work in the field surveying
            utilities.
          </p>
          <div className='background'>
            <Education />
            <section id='skills'>
              <h2 className='subheading'>Technical skills</h2>
              {skills.map(([group, items]) => (
                <article key={group}>
                  <h3>{group}</h3>
                  <p>{items}</p>
                </article>
              ))}
            </section>
          </div>
        </section>
      </main>
      <Contact profile={loaderData} />
    </>
  );
}
