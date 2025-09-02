import React, { useState } from 'react';
import { ExternalLink, Copy, ChevronDown, ChevronUp, ArrowUpDown } from 'lucide-react';
import { useClipboard } from '../hooks/useClipboard';
import '../styles/Publications.css';

interface Publication {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: string;
  type: 'journal' | 'conference' | 'workshop' | 'preprint';
  status: 'published' | 'accepted' | 'under_review' | 'in_preparation';
  doi?: string;
  abstract?: string;
  bibtex?: string;
}

interface PublicationsProps {
  publications: Publication[];
  selectedYear?: string;
  selectedType?: string;
  onFilterChange: (filter: { year?: string; type?: string }) => void;
  className?: string;
}

const Publications = React.memo<PublicationsProps>(({
  publications,
  selectedYear = '',
  selectedType = '',
  onFilterChange,
  className = ''
}) => {
  const [expandedPublication, setExpandedPublication] = useState<string | null>(null);
  const [showBibtex, setShowBibtex] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const { copyToClipboard } = useClipboard();

  const uniqueYears = [...new Set(publications.map(pub => pub.year))].sort((a, b) => b.localeCompare(a));
  const uniqueTypes = [...new Set(publications.map(pub => pub.type))];

  const filteredPublications = publications
    .filter(pub => !selectedYear || pub.year === selectedYear)
    .filter(pub => !selectedType || pub.type === selectedType)
    .sort((a, b) => sortOrder === 'newest' ? b.year.localeCompare(a.year) : a.year.localeCompare(b.year));

  const statusColors = {
    published: 'published',
    accepted: 'accepted',
    under_review: 'under_review',
    in_preparation: 'in_preparation'
  };

  return (
    <section className={`publications ${className}`} id="publications">
      <div className="publications-container">
        <h2 className="publications-title">Publications</h2>

        <div className="publications-controls">
          <div className="publications-filters">
            <select
              className="publications-filter-select"
              value={selectedYear}
              onChange={(e) => onFilterChange({ year: e.target.value, type: selectedType })}
            >
              <option value="">All years</option>
              {uniqueYears.map(year => <option key={year} value={year}>{year}</option>)}
            </select>

            <select
              className="publications-filter-select"
              value={selectedType}
              onChange={(e) => onFilterChange({ year: selectedYear, type: e.target.value })}
            >
              <option value="">All types</option>
              {uniqueTypes.map(type => (
                <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
              ))}
            </select>
          </div>

          <button
            className="publications-sort-button"
            onClick={() => setSortOrder(sortOrder === 'newest' ? 'oldest' : 'newest')}
          >
            <ArrowUpDown size={16} />
            {sortOrder === 'newest' ? 'Newest' : 'Oldest'}
          </button>
        </div>

        <div className="publications-list">
          {filteredPublications.map((publication) => (
            <article key={publication.id} className={`publication-item ${publication.type}`}>
              <div className="publication-header">
                <h3
                  className="publication-title"
                  onClick={() => setExpandedPublication(
                    expandedPublication === publication.id ? null : publication.id
                  )}
                  tabIndex={0}
                  role="button"
                >
                  {publication.title}
                </h3>
                <span className={`publication-status ${statusColors[publication.status]}`}>
                  {publication.status.replace('_', ' ')}
                </span>
              </div>

              <div className="publication-authors">{publication.authors.join(', ')}</div>
              <div className="publication-venue">
                <span className="publication-venue-name">{publication.venue}</span>
                <span className="publication-year">{publication.year}</span>
                <span className={`publication-type ${publication.type}`}>{publication.type}</span>
              </div>

              {publication.abstract && expandedPublication === publication.id && (
                <div className="publication-abstract expanded">{publication.abstract}</div>
              )}

              <div className="publication-actions">
                {publication.doi && (
                  <a
                    href={`https://doi.org/${publication.doi}`}
                    className="publication-action primary"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={16} />
                    DOI
                  </a>
                )}

                {publication.abstract && (
                  <button
                    className="publication-action secondary"
                    onClick={() => setExpandedPublication(
                      expandedPublication === publication.id ? null : publication.id
                    )}
                  >
                    {expandedPublication === publication.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    {expandedPublication === publication.id ? 'Hide' : 'Abstract'}
                  </button>
                )}

                {publication.bibtex && (
                  <button
                    className="publication-action secondary"
                    onClick={() => setShowBibtex(showBibtex === publication.id ? null : publication.id)}
                  >
                    {showBibtex === publication.id ? 'Hide BibTeX' : 'BibTeX'}
                  </button>
                )}
              </div>

              {publication.bibtex && showBibtex === publication.id && (
                <div className="publication-bibtex expanded">
                  <button
                    className="publication-action secondary"
                    onClick={() => copyToClipboard(publication.bibtex!)}
                  >
                    <Copy size={16} />
                    Copy
                  </button>
                  <pre className="publication-bibtex-code">
                    <code>{publication.bibtex}</code>
                  </pre>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
});

Publications.displayName = 'Publications';

export default Publications;