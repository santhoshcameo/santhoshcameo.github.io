import { NAV_LINKS } from '@/lib/constants';

export default function SectionHeading({ id, title }: { id: string; title?: string }) {
  const index = NAV_LINKS.findIndex(link => link.href === `#${id}`);
  return (
    <h2 className="section-heading">
      <span className="micro">/ 0{index + 1}</span>
      {title || NAV_LINKS[index].label}
    </h2>
  );
}
