import { FiPlus } from 'react-icons/fi';
import SectionHeading from '@/components/ui/SectionHeading';
import { experiences } from '@/data/experience';

export default function Experience() {
  return (
    <section id="experience" className="chapter wrap split">
      <SectionHeading id="experience" />
      <div className="timeline">
        {experiences.map((job, i) => (
          <details key={job.id} open={i === 0}>
            <summary>
              <span className="micro">{job.period} / {job.location}</span>
              <span className="role">{job.role}</span>
              <span>{job.company}</span>
              <FiPlus />
            </summary>
            <ul>{job.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
          </details>
        ))}
      </div>
    </section>
  );
}
