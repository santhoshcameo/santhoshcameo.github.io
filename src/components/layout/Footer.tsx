import { FiArrowUp } from 'react-icons/fi';
import SocialLinks from '@/components/ui/SocialLinks';
import { profile } from '@/data/profile';

export default function Footer() {
  return (
    <footer id="contact">
      <div className="wrap">
        <h2 className="section-heading">Let’s connect</h2>
        <div className="end-links">
          <SocialLinks />
          <a href="#main">Back to top <FiArrowUp /></a>
        </div>
        <small>&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</small>
      </div>
    </footer>
  );
}
