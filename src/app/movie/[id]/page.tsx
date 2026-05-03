export const dynamic = 'force-dynamic';
import { tmdb, MovieDetails, Movie, getImageUrl } from '@/lib/tmdb';
import Link from 'next/link';
import { Star } from 'lucide-react';
import MovieCard from '@/components/MovieCard';
import TrailerModal from '@/components/TrailerModal';

async function getMovie(id: string) {
  const res = await tmdb.get<MovieDetails>(`/movie/${id}`, {
    params: { append_to_response: 'credits,videos,similar' },
  });
  return res.data;
}

export default async function MovieDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let movie: MovieDetails;
  try {
    movie = await getMovie(id);
  } catch {
    return <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)' }}>Movie not found.</div>;
  }

  const director = movie.credits?.crew.find(c => c.job === 'Director');
  const writers = movie.credits?.crew.filter(c => c.department === 'Writing').slice(0, 3) || [];
  const stars = movie.credits?.cast.slice(0, 3) || [];
  const trailer = movie.videos?.results.find(v => v.type === 'Trailer' && v.site === 'YouTube');
  const similar = movie.similar?.results.slice(0, 10) || [];

  const formatDate = (d: string) => d ? d.replace(/-/g, '.') : '';
  const runtime = movie.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : '';

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px' }}>
      {/* Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 6 }}>{movie.title}</h1>
          <div style={{ fontSize: 14, color: 'var(--text-muted)', display: 'flex', gap: 12 }}>
            {movie.release_date && <span>{formatDate(movie.release_date)}</span>}
            {movie.status && <span>• {movie.status === 'Released' ? '' : movie.status}{movie.genres?.find(g => g.name === 'Adult') ? '' : 'PG'}</span>}
            {runtime && <span>• {runtime}</span>}
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>Rating</div>
          <div className="rating" style={{ fontSize: 18 }}>
            <Star size={18} fill="currentColor" /> {movie.vote_average.toFixed(1)}<span style={{ fontSize: 14 }}>/10</span>
          </div>
          {movie.vote_count > 0 && <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{(movie.vote_count / 1000).toFixed(0)}k</div>}
        </div>
      </div>

      {/* Images + trailer */}
      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: 16, marginBottom: 24 }}>
        <img
          src={getImageUrl(movie.poster_path, 'w342')}
          alt={movie.title}
          style={{ width: '100%', aspectRatio: '2/3', objectFit: 'cover', borderRadius: 12, background: 'var(--skeleton)' }}
        />
        <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', background: '#111' }}>
          <img
            src={getImageUrl(movie.backdrop_path, 'w780')}
            alt={movie.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }}
          />
          {trailer && (
            <TrailerModal trailerKey={trailer.key} trailerName={trailer.name} movieTitle={movie.title} movieId={movie.id} />
          )}
        </div>
      </div>

      {/* Genres */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
        {movie.genres?.map(g => (
          <Link key={g.id} href={`/genre/${g.id}?name=${g.name}`} className="genre-pill">{g.name}</Link>
        ))}
      </div>

      {/* Overview */}
      <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--text)', marginBottom: 24 }}>{movie.overview}</p>

      {/* Credits */}
      <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: 16 }}>
        {director && (
          <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: 12, padding: '14px 0', borderBottom: '1px solid var(--card-border)', alignItems: 'center' }}>
            <span style={{ fontWeight: 700, fontSize: 14 }}>Director</span>
            <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>{director.name}</span>
          </div>
        )}
        {writers.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: 12, padding: '14px 0', borderBottom: '1px solid var(--card-border)', alignItems: 'center' }}>
            <span style={{ fontWeight: 700, fontSize: 14 }}>Writers</span>
            <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>{writers.map(w => w.name).join(' · ')}</span>
          </div>
        )}
        {stars.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr', gap: 12, padding: '14px 0', alignItems: 'center' }}>
            <span style={{ fontWeight: 700, fontSize: 14 }}>Stars</span>
            <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>{stars.map(s => s.name).join(' · ')}</span>
          </div>
        )}
      </div>

      {/* Similar movies */}
      {similar.length > 0 && (
        <section style={{ marginTop: 40 }}>
          <div className="section-header">
            <h2 className="section-title">More like this</h2>
            <Link href={`/movie/${id}/similar`} className="see-more">
              See more <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
            </Link>
          </div>
          <div className="scroll-row">
            {similar.map(m => <MovieCard key={m.id} movie={m} width={160} />)}
          </div>
        </section>
      )}
    </div>
  );
}
