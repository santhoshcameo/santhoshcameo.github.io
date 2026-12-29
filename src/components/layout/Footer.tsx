import { FiArrowUp, FiArrowUpRight } from 'react-icons/fi';
import { profile } from '@/data/profile';

export default function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="micro">Contact</div>
        <a className="email" href={`mailto:${profile.email}`}>{profile.email} <FiArrowUpRight /></a>
        <div className="end-links">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={profile.googleScholar} target="_blank" rel="noopener noreferrer">Google Scholar</a>
          <a href="#main">Back to top <FiArrowUp /></a>
        </div>
        <small>&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</small>
      </div>
    </footer>
  );
}
