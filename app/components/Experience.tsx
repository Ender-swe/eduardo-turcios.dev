/**
 * @copyright 2026 Eduardo Turcios. All rights reserved.
 * Unauthorized use, reproduction, or distribution of this file is strictly prohibited.
 */
import { experience } from '~/data/experience';

export function Experience() {
  return (
    <section id='experience' className='wrap section'>
      <h2>
        Experience<span>.</span>
      </h2>
      {experience.map(({ organisation, role, location, startDate, endDate, bullets }) => (
        <article className='job' key={organisation}>
          <div className='job-time'>
            <p>
              {startDate} – {endDate}
            </p>
            <p>{location}</p>
          </div>
          <div>
            <h3>{role}</h3>
            <p className='employer'>{organisation}</p>
          </div>
          <div className='job-summary'>
            {bullets.map((bullet) => (
              <p key={bullet}>{bullet}</p>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}
