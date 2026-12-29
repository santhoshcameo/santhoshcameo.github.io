import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi';
import { profile } from '@/data/profile';
import ResearchFigure from '@/components/ui/ResearchFigure';

export default function Hero() {
  const surnameStart = profile.name.lastIndexOf(' ');
  return (
    <section className="wrap hero" aria-label="Introduction">
      <div>
        <div className="micro byline">{profile.title} <span>/</span> {profile.location}</div>
        <h1>{profile.name.slice(0, surnameStart)} <span>{profile.name.slice(surnameStart + 1)}</span></h1>
        <p>I build AI systems that work on your behalf. My research explores how teams of agents can communicate, teach each other new skills, and improve with experience across finance, healthcare, and beyond.</p>
        <div className="actions">
          <a className="primary" href="#publications">Explore research <FiArrowDown /></a>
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
