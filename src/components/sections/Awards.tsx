import SectionHeading from '@/components/ui/SectionHeading';
import { awards } from '@/data/awards';

const categories = [
  ['award', 'Awards'],
  ['talk', 'Invited talks, conferences & presentations'],
  ['certification', 'Certifications & mentoring'],
];

export default function Awards() {
  return (
    <section id="awards" className="chapter wrap split">
      <SectionHeading id="awards" title="Recognition" />
      <div>
        {categories.map(([category, label]) => (
          <div className="recognition" key={category}>
            <h3>{label}</h3>
            <dl>
              {awards.filter(item => item.category === category).map(item => (
                <div key={item.id}>
                  <dt>{item.title} {item.year && <span className="micro">{item.year}</span>}</dt>
                  <dd>{item.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}
