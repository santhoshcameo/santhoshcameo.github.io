'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { FiArrowUpRight } from 'react-icons/fi';
import { useTheme } from 'next-themes';
import SectionHeading from '@/components/ui/SectionHeading';
import { GITHUB_USERNAME } from '@/lib/constants';
import { profile } from '@/data/profile';

const Calendar = dynamic(() => import('react-github-calendar').then(mod => mod.GitHubCalendar), {
  ssr: false,
});

export default function GitHubActivity() {
  const [year, setYear] = useState('');
  const [years, setYears] = useState<number[]>([]);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const current = new Date().getFullYear();
    setYears(Array.from({ length: current - 2016 }, (_, i) => current - i));
  }, []);

  return (
    <section id="github" className="chapter wrap">
      <SectionHeading id="github" title="GitHub activity" />
      <div className="calendar-controls">
        <a href={profile.github} target="_blank" rel="noopener noreferrer">@{GITHUB_USERNAME} <FiArrowUpRight /></a>
        <select aria-label="Contribution year" value={year} onChange={event => setYear(event.target.value)}>
          <option value="">Last 12 months</option>
          {years.map(value => <option key={value}>{value}</option>)}
        </select>
      </div>
      <div className="calendar" tabIndex={0} role="region" aria-label="GitHub contribution calendar">
        <Calendar key={year} username={GITHUB_USERNAME} year={year ? Number(year) : 'last'}
          colorScheme={resolvedTheme === 'dark' ? 'dark' : 'light'}
          theme={{ light: ['#e7e5dc', '#07564f'], dark: ['#243a38', '#91e0ca'] }}
          blockSize={15} blockMargin={5} fontSize={13}
          errorMessage="The calendar is unavailable. Visit GitHub above for contributions." />
      </div>
    </section>
  );
}
