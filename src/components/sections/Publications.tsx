'use client';

import { useState } from 'react';
import { FiPlus, FiSearch, FiStar } from 'react-icons/fi';
import SectionHeading from '@/components/ui/SectionHeading';
import { publications } from '@/data/publications';
import type { Publication, PublicationStatus } from '@/types';

const labels: Record<PublicationStatus, string> = {
  published: 'Published',
  'under-review': 'Under review',
  award: 'Award',
  'in-progress': 'In progress',
};
const statuses = Array.from(new Set(publications.map(paper => paper.status)));
const years = Array.from(new Set(publications.map(paper => paper.year))).sort((a, b) => b - a);

function Paper({ paper }: { paper: Publication }) {
  return (
    <article className={`paper ${paper.featured ? 'featured' : ''}`}>
      <div className="paper-meta micro">
        {paper.featured && <span className="featured-label"><FiStar /> Featured</span>}
        {paper.year} <span className={paper.status}>{labels[paper.status]}</span>
      </div>
      <div>
        <h3>{paper.title}</h3>
        <p className="venue">{paper.venue}</p>
        <p className="authors">{paper.authors}</p>
        {paper.award && <strong className="award">{paper.award}</strong>}
        <ul className="tags">{paper.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      </div>
      {(paper.abstract || paper.keywords?.length) && (
        <details>
          <summary>Abstract<span className="sr-only"> for {paper.title}</span><FiPlus /></summary>
          <p>{paper.abstract}</p>
          {paper.keywords?.length && <p className="keywords">Keywords: {paper.keywords.join(', ')}</p>}
        </details>
      )}
    </article>
  );
}

export default function Publications() {
  const [status, setStatus] = useState<PublicationStatus | 'all'>('all');
  const [query, setQuery] = useState('');
  const [year, setYear] = useState('');
  const matches = publications.filter(paper =>
    (status === 'all' || paper.status === status) &&
    (!year || String(paper.year) === year) &&
    [paper.title, paper.venue, paper.authors, paper.award, ...paper.tags, ...(paper.keywords ?? [])]
      .join(' ').toLowerCase().includes(query.trim().toLowerCase())
  );
  const selected = matches.filter(paper => paper.featured);
  const archive = matches.filter(paper => !paper.featured);

  return (
    <section className="wrap chapter" id="publications">
      <SectionHeading id="publications" />
      <div className="tools">
        <div className="filters" role="group" aria-label="Publication status">
          <button aria-pressed={status === 'all'} onClick={() => setStatus('all')}>All {publications.length}</button>
          {statuses.map(key => (
            <button key={key} aria-pressed={status === key} onClick={() => setStatus(key)}>
              {labels[key]} {publications.filter(paper => paper.status === key).length}
            </button>
          ))}
        </div>
        <label className="search">
          <FiSearch />
          <input type="search" placeholder="Search research" aria-label="Search research"
            value={query} onChange={event => setQuery(event.target.value)} />
        </label>
        <select aria-label="Publication year" value={year} onChange={event => setYear(event.target.value)}>
          <option value="">All years</option>
          {years.map(item => <option key={item}>{item}</option>)}
        </select>
      </div>
      <div role="status" className="results">
        {(status !== 'all' || query || year) && (
          <>
            {matches.length} {matches.length === 1 ? 'result' : 'results'}
            <button onClick={() => { setStatus('all'); setQuery(''); setYear(''); }}>Clear filters</button>
          </>
        )}
      </div>
      {selected.length > 0 && (
        <div className="selected">
          {selected.map(paper => <Paper key={paper.id} paper={paper} />)}
        </div>
      )}
      {archive.map(paper => <Paper key={paper.id} paper={paper} />)}
    </section>
  );
}
