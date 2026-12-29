import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiGooglescholar } from 'react-icons/si';
import { profile } from '@/data/profile';

const links = [
  { name: 'LinkedIn', href: profile.linkedin, Icon: FaLinkedin },
  { name: 'GitHub', href: profile.github, Icon: FaGithub },
  { name: 'Google Scholar', href: profile.googleScholar, Icon: SiGooglescholar },
];

export default function SocialLinks() {
  return (
    <div className="socials">
      {links.map(({ name, href, Icon }) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>
          <Icon size={25} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
