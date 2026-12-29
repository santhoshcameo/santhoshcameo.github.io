import SectionHeading from '@/components/ui/SectionHeading';
import { profile } from '@/data/profile';

const highlights = [
  ['RSNA Magna Cum Laude', 'Chicago 2024'],
  ['Nature Communications', 'Co-Author, 2025'],
  ['MICCAI 2024', 'First Author, Morocco'],
  ['IEEE JBHI', 'Co-Author, Published'],
  ['AI Student of the Year', 'Finalist, AI Awards Ireland 2018'],
  ['Data Scientist Student of the Year', 'Finalist, DatSci Awards Ireland 2018'],
  ['Invited Speaker', 'PET Summit Zurich, World ML Summit Dublin'],
  ['3 Certifications', 'Stanford ML, AWS, Cloudera'],
];

export default function About() {
  return (
    <section id="about" className="chapter wrap split">
      <SectionHeading id="about" />
      <div>
        <p className="bio">{profile.summary}</p>
        <ul className="tags focus-list">
          {profile.taglines.map(topic => <li key={topic}>{topic}</li>)}
        </ul>
        <dl className="highlights">
          {highlights.map(([title, detail]) => (
            <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
