import { FiArrowUp, FiArrowUpRight } from 'react-icons/fi';
import { profile } from '@/data/profile';

export default function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <h2 className="section-heading">Let’s connect</h2>
        <div className="end-links">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <FiArrowUpRight /></a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <FiArrowUpRight /></a>
          <a href={profile.googleScholar} target="_blank" rel="noopener noreferrer">Google Scholar <FiArrowUpRight /></a>
          <a href="#main">Back to top <FiArrowUp /></a>
        </div>
        <small>&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</small>
      </div>
    </footer>
  );
}
