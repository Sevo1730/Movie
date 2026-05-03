import Link from 'next/link';
import MovieCard from './MovieCard';
import { Movie } from '@/lib/tmdb';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Props {
  movies: Movie[];
  page: number;
  totalPages: number;
  basePath: string;
  extraParams?: string;
}

export default function MovieGrid({ movies, page, totalPages, basePath, extraParams = '' }: Props) {
  const pages = [];
  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1, 2);
    if (page > 3 && page < totalPages - 1) pages.push(-1, page, -2);
    else if (page >= totalPages - 1) pages.push(-1);
    pages.push(totalPages);
  }

  const linkFor = (p: number) => `${basePath}?page=${p}${extraParams}`;

  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 20 }}>
        {movies.map(m => <MovieCard key={m.id} movie={m} />)}
      </div>
      {totalPages > 1 && (
        <div className="pagination">
          <Link href={linkFor(page - 1)} className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), page <= 1 && 'pointer-events-none opacity-40')}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
            Previous
          </Link>
          {pages.map((p, i) =>
            p < 0 ? (
              <span key={i} style={{ padding: '6px 4px', color: 'var(--text-muted)' }}>…</span>
            ) : (
              <Link key={p} href={linkFor(p)} className={cn(buttonVariants({ variant: p === page ? 'default' : 'outline', size: 'sm' }))}>{p}</Link>
            )
          )}
          <Link href={linkFor(page + 1)} className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), page >= totalPages && 'pointer-events-none opacity-40')}>
            Next
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
          </Link>
        </div>
      )}
    </>
  );
}
