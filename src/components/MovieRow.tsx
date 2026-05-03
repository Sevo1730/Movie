import Link from 'next/link';
import MovieCard from './MovieCard';
import { Movie } from '@/lib/tmdb';

interface Props {
  title: string;
  movies: Movie[];
  seeMoreHref: string;
  layout?: 'scroll' | 'grid';
}

export default function MovieRow({ title, movies, seeMoreHref, layout = 'scroll' }: Props) {
  return (
    <section style={{ marginBottom: 48 }}>
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
        <Link href={seeMoreHref} className="see-more">
          See more
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
        </Link>
      </div>
      {layout === 'grid' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 20 }}>
          {movies.slice(0, 10).map(m => <MovieCard key={m.id} movie={m} />)}
        </div>
      ) : (
        <div className="scroll-row">
          {movies.map(m => <MovieCard key={m.id} movie={m} width={160} />)}
        </div>
      )}
    </section>
  );
}
