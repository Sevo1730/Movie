'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Star, ArrowRight, ChevronDown, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { tmdb, getImageUrl, GENRES, Movie, ApiResponse } from '@/lib/tmdb';

export default function Navbar() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [showGenre, setShowGenre] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const router = useRouter();
  const searchRef = useRef<HTMLDivElement>(null);
  const genreRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (saved) { setTheme(saved); document.documentElement.setAttribute('data-theme', saved); }
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  };

  const search = useCallback(async (q: string) => {
    if (!q.trim()) { setResults([]); setShowResults(false); return; }
    setLoading(true);
    try {
      const res = await tmdb.get<ApiResponse<Movie>>('/search/movie', { params: { query: q, page: 1 } });
      setResults(res.data.results.slice(0, 5));
      setShowResults(true);
    } catch { setResults([]); }
    setLoading(false);
  }, []);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => search(query), 400);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
  }, [query, search]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setShowResults(false);
      if (genreRef.current && !genreRef.current.contains(e.target as Node)) setShowGenre(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (query.trim()) { router.push(`/search?q=${encodeURIComponent(query.trim())}`); setShowResults(false); }
  };

  return (
    <nav className="navbar">
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 64, display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center' }}>
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="3"/>
            <path d="M7 2v20M17 2v20M2 12h20M2 7h5M17 7h5M2 17h5M17 17h5"/>
          </svg>
          <span style={{ fontWeight: 700, fontSize: 18, color: 'var(--accent)', letterSpacing: '-0.3px' }}>Movie Z</span>
        </Link>

        {/* Center: Genre + Search */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
          {/* Genre dropdown */}
          <div ref={genreRef} style={{ position: 'relative' }}>
            <button
              onClick={() => setShowGenre(!showGenre)}
              style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', border: '1px solid var(--card-border)', borderRadius: 8, background: 'var(--card-bg)', color: 'var(--text)', cursor: 'pointer', fontSize: 14, fontWeight: 500, fontFamily: 'inherit' }}
            >
              <ChevronDown size={14} />
              Genre
            </button>
            {showGenre && (
              <div style={{ position: 'absolute', top: 'calc(100% + 8px)', left: 0, width: 560, background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: 12, boxShadow: '0 8px 32px rgba(0,0,0,0.12)', zIndex: 200, padding: 24 }}>
                <div style={{ marginBottom: 16 }}>
                  <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Genres</h3>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>See lists of movies by genre</p>
                </div>
                <hr style={{ borderColor: 'var(--card-border)', marginBottom: 16 }} />
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {GENRES.map(g => (
                    <Link key={g.id} href={`/genre/${g.id}?name=${g.name}`} className="genre-pill" onClick={() => setShowGenre(false)}>
                      {g.name}
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Search */}
          <div ref={searchRef} style={{ position: 'relative' }}>
            <form onSubmit={handleSearch}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px', border: '1px solid var(--card-border)', borderRadius: 8, background: 'var(--card-bg)', width: 280 }}>
                <Search size={15} color="var(--text-muted)" />
                <Input
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search.."
                  className="border-none bg-transparent shadow-none focus-visible:ring-0 h-auto p-0 text-sm text-(--text) placeholder:text-(--text-muted)"
                />
              </div>
            </form>
          {showResults && (
            <div className="search-dropdown">
              {loading ? (
                <div style={{ display: 'flex', justifyContent: 'center', padding: 32 }}>
                  <div style={{ width: 32, height: 32, border: '3px solid var(--card-border)', borderTopColor: 'var(--accent)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                  <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                </div>
              ) : results.length === 0 ? (
                <div style={{ padding: 24, textAlign: 'center', color: 'var(--text-muted)' }}>No results</div>
              ) : (
                <>
                  {results.map(m => (
                    <Link key={m.id} href={`/movie/${m.id}`} className="search-item" onClick={() => { setShowResults(false); setQuery(''); }}>
                      <img src={getImageUrl(m.poster_path, 'w92')} alt={m.title} style={{ width: 40, height: 60, objectFit: 'cover', borderRadius: 6, background: 'var(--skeleton)', flexShrink: 0 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.title}</div>
                        <div className="rating" style={{ fontSize: 12 }}>
                          <Star size={12} fill="currentColor" /> {m.vote_average.toFixed(1)}<span>/10</span>
                        </div>
                        {m.release_date && <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{m.release_date.slice(0, 4)}</div>}
                      </div>
                      <span style={{ fontSize: 12, color: 'var(--accent)', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 2 }}>See more <ArrowRight size={12} /></span>
                    </Link>
                  ))}
                  <Link
                    href={`/search?q=${encodeURIComponent(query)}`}
                    onClick={() => setShowResults(false)}
                    style={{ display: 'block', padding: '12px 16px', fontSize: 13, color: 'var(--text-muted)', textDecoration: 'none', borderTop: '1px solid var(--card-border)' }}
                  >
                    See all results for &quot;{query}&quot;
                  </Link>
                </>
              )}
            </div>
          )}
        </div>
        </div>

        {/* Theme toggle */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button
          onClick={toggleTheme}
          style={{ width: 36, height: 36, borderRadius: 8, border: '1px solid var(--card-border)', background: 'var(--card-bg)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}
        >
          {theme === 'light' ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
          )}
        </button>
        </div>
      </div>
    </nav>
  );
}
