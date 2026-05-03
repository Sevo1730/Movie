"use client";
import Link from 'next/link';
import { Star } from 'lucide-react';
import { Movie, getImageUrl } from '@/lib/tmdb';

interface Props {
  movie: Movie;
  width?: number;
}

export default function MovieCard({ movie, width }: Props) {
  return (
    <Link
      href={`/movie/${movie.id}`}
      className="movie-card"
      style={{ display: 'block', width: width ?? '100%', textDecoration: 'none', borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.10)' }}
    >
      {/* Poster + gradient overlay */}
      <div style={{ position: 'relative' }}>
        <img
          src={getImageUrl(movie.poster_path, 'w342')}
          alt={movie.title}
          style={{ display: 'block', width: '100%', aspectRatio: '2/3', objectFit: 'cover', background: 'var(--skeleton)' }}
          onError={(e) => { (e.target as HTMLImageElement).src = `https://placehold.co/${width ?? 200}x${Math.round((width ?? 200) * 1.5)}?text=${encodeURIComponent(movie.title)}`; }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.15) 45%, transparent 70%)' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '12px 12px 10px' }}>
          <p style={{ color: 'white', fontWeight: 700, fontSize: 13, lineHeight: 1.3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {movie.title}
          </p>
        </div>
      </div>

      {/* Bottom info */}
      <div style={{ background: 'var(--card-bg)', padding: '10px 12px 12px', borderTop: '1px solid var(--card-border)' }}>
        <div className="rating" style={{ marginBottom: 4 }}>
          <Star size={13} fill="currentColor" /> {movie.vote_average.toFixed(1)}<span>/10</span>
        </div>
        <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', lineHeight: 1.3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {movie.title}
        </p>
      </div>
    </Link>
  );
}
