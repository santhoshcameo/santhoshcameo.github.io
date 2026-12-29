import { FiArrowDown, FiArrowUpRight, FiMail } from 'react-icons/fi';
import { profile } from '@/data/profile';
import ResearchFigure from '@/components/ui/ResearchFigure';

export default function Hero() {
  const [first, last] = profile.name.split(' ');
  return (
    <section className="wrap hero" aria-label="Introduction">
      <div>
        <div className="micro byline">{profile.title} <span>/</span> {profile.location}</div>
        <h1>{first} <span>{last}</span></h1>
        <p>I build AI systems for clinical care and study what medical models remember about their patients.</p>
        <div className="actions">
          <a className="primary" href="#publications">Explore research <FiArrowDown /></a>
          <a href={`mailto:${profile.email}`}><FiMail /> Email me</a>
        </div>
        <div className="socials">
          <a href={profile.googleScholar} target="_blank" rel="noopener noreferrer">Google Scholar <FiArrowUpRight /></a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <FiArrowUpRight /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <FiArrowUpRight /></a>
        </div>
      </div>
      <ResearchFigure />
    </section>
  );
}
