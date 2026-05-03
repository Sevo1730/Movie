export const dynamic = 'force-dynamic';
import { tmdb, Movie, ApiResponse, GENRES } from '@/lib/tmdb';
import MovieGrid from '@/components/MovieGrid';
import Link from 'next/link';
import { Star, ArrowLeft, ArrowRight } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string; page?: string }> }) {
  const sp = await searchParams;
  const q = sp.q || '';
  const page = parseInt(sp.page || '1');

  let movies: Movie[] = [];
  let total = 0;
  let totalPages = 1;

  if (q) {
    const res = await tmdb.get<ApiResponse<Movie>>('/search/movie', { params: { query: q, page } });
    movies = res.data.results;
    total = res.data.total_results;
    totalPages = Math.min(res.data.total_pages, 20);
  }

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px' }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Search results</h1>
      <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 32 }}>
        {total} result{total !== 1 ? 's' : ''} for &quot;{q}&quot;
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 40, alignItems: 'start' }}>
        <div>
          {movies.length === 0 ? (
            <div style={{ padding: '32px 24px', border: '1px solid var(--card-border)', borderRadius: 12, textAlign: 'center', color: 'var(--text-muted)' }}>
              No results found.
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '24px 12px' }}>
              {movies.map(m => (
                <div key={m.id} style={{ background: 'var(--card-bg)', borderRadius: 12, padding: 8 }}>
                  <Link href={`/movie/${m.id}`} style={{ display: 'block', textDecoration: 'none' }}>
                    <img
                      src={`https://image.tmdb.org/t/p/w342${m.poster_path}`}
                      alt={m.title}
                      style={{ width: '100%', aspectRatio: '2/3', objectFit: 'cover', borderRadius: 8, background: 'var(--skeleton)', display: 'block' }}
                    />
                    <div style={{ marginTop: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#f59e0b', fontWeight: 600, marginBottom: 3 }}>
                        <Star size={12} fill="currentColor" /> {m.vote_average.toFixed(1)}<span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>/10</span>
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', lineHeight: 1.3, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                        {m.title}
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          )}
          {totalPages > 1 && (
            <div className="pagination">
              {page > 1 && <Link href={`/search?q=${encodeURIComponent(q)}&page=${page - 1}`} className={cn(buttonVariants({ variant: 'outline', size: 'sm' }))}><ArrowLeft size={14} /> Previous</Link>}
              <Link href={`/search?q=${encodeURIComponent(q)}&page=1`} className={cn(buttonVariants({ variant: page === 1 ? 'default' : 'outline', size: 'sm' }))}>1</Link>
              {totalPages > 1 && <Link href={`/search?q=${encodeURIComponent(q)}&page=2`} className={cn(buttonVariants({ variant: page === 2 ? 'default' : 'outline', size: 'sm' }))}>2</Link>}
              {page < totalPages && <Link href={`/search?q=${encodeURIComponent(q)}&page=${page + 1}`} className={cn(buttonVariants({ variant: 'outline', size: 'sm' }))}>Next <ArrowRight size={14} /></Link>}
            </div>
          )}
        </div>

        {/* Genre sidebar */}
        <aside>
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>Search by genre</h3>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 }}>See lists of movies by genre</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {GENRES.map(g => (
              <Link key={g.id} href={`/genre/${g.id}?name=${g.name}`} className="genre-pill">
                {g.name}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
