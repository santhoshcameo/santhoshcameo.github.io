import SectionHeading from '@/components/ui/SectionHeading';
import { skillCategories } from '@/data/skills';

export default function Skills() {
  return (
    <section id="skills" className="chapter wrap split">
      <SectionHeading id="skills" />
      <div className="ledger">
        {skillCategories.map(group => (
          <article key={group.title}>
            <h3>{group.title}</h3>
            <ul className="tags">{group.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}
