import SectionHeading from '@/components/ui/SectionHeading';
import { educationList } from '@/data/education';

export default function Education() {
  return (
    <section id="education" className="chapter wrap split">
      <SectionHeading id="education" />
      <div className="ledger">
        {educationList.map(edu => (
          <article key={edu.id}>
            <div className="micro">{[edu.period, edu.location].filter(Boolean).join(' / ')}</div>
            <h3>{edu.degree}</h3>
            <p>{edu.institution}</p>
            {edu.honors && <strong>{edu.honors}</strong>}
            {edu.thesis && <p>Thesis: {edu.thesis}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}
