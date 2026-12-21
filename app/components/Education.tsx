/**
 * @copyright 2026 Eduardo Turcios. All rights reserved.
 * Unauthorized use, reproduction, or distribution of this file is strictly prohibited.
 */
import { education } from '~/data/education';

export function Education() {
  return (
    <section id='education'>
      <h2 className='subheading'>Education</h2>
      {education.map(({ institution, degree, field, graduationDate }) => (
        <article key={institution}>
          <h3>{institution}</h3>
          <div className='credential'>
            <p>
              {degree} — {field}
            </p>
            <p>{graduationDate}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
