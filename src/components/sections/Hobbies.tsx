import SectionHeading from '@/components/ui/SectionHeading';
import { GiBoxingGlove, GiCricketBat } from 'react-icons/gi';

export default function Hobbies() {
  return (
    <section id="hobbies" className="chapter wrap split">
      <SectionHeading id="hobbies" />
      <div>
        <p className="bio">When I&apos;m not training models, I&apos;m training myself.</p>
        <div className="sports">
          <article>
            <GiCricketBat aria-hidden="true" />
            <h3>Cricket</h3>
            <p>German Bundesliga Cricket Player for TSV 1949 Pfaffengrund e.V. — Heidelberg</p>
          </article>
          <article>
            <GiBoxingGlove aria-hidden="true" />
            <h3>MMA</h3>
            <p>Club level</p>
          </article>
        </div>
      </div>
    </section>
  );
}
