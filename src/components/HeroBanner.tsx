'use client';
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Star, X, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { Movie, getImageUrl, tmdb } from '@/lib/tmdb';

interface Props { movies: Movie[]; }

export default function HeroBanner({ movies }: Props) {
  const [current, setCurrent] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [trailerKey, setTrailerKey] = useState<string | null>(null);
  const [loadingTrailer, setLoadingTrailer] = useState(false);

  const next = useCallback(() => setCurrent(c => (c + 1) % movies.length), [movies.length]);
  const prev = useCallback(() => setCurrent(c => (c - 1 + movies.length) % movies.length), [movies.length]);

  const openTrailer = useCallback(async (movieId: number) => {
    setShowVideo(true);
    setTrailerKey(null);
    setLoadingTrailer(true);
    try {
      const res = await tmdb.get<{ results: { key: string; type: string; site: string }[] }>(`/movie/${movieId}/videos`);
      const trailer = res.data.results.find(v => v.type === 'Trailer' && v.site === 'YouTube');
      setTrailerKey(trailer?.key ?? null);
    } catch { setTrailerKey(null); }
    setLoadingTrailer(false);
  }, []);

  useEffect(() => {
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next]);

  if (!movies.length) return null;
  const m = movies[current];

  return (
    <div style={{ position: 'relative', height: '85vh', minHeight: 600, overflow: 'hidden' }}>
      {/* Background */}
      <img
        src={getImageUrl(m.backdrop_path, 'original')}
        alt={m.title}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
      />
      {/* Gradients */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.5) 55%, rgba(0,0,0,0.05) 100%)' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 40%)' }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 64px', maxWidth: 620 }}>

        <h1 style={{ fontSize: 52, fontWeight: 800, color: 'white', lineHeight: 1.05, marginBottom: 14, letterSpacing: '-1.5px' }}>{m.title}</h1>

        {/* Rating */}
        <div style={{ marginBottom: 16 }}>
          <div className="rating" style={{ fontSize: 14 }}>
            <Star size={14} fill="currentColor" /> {m.vote_average.toFixed(1)}<span style={{ color: 'rgba(255,255,255,0.55)' }}>/10</span>
          </div>
        </div>

        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)', lineHeight: 1.75, marginBottom: 28, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {m.overview}
        </p>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: 12 }}>
          <button
            onClick={() => openTrailer(m.id)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '12px 26px', background: 'white', color: '#0a0a0a', border: 'none', borderRadius: 10, fontWeight: 700, fontSize: 15, cursor: 'pointer', fontFamily: 'inherit' }}
          >
            <Play size={16} fill="currentColor" />
            Watch Trailer
          </button>
        </div>
      </div>

      {/* Prev arrow */}
      <button
        onClick={prev}
        style={{ position: 'absolute', left: 20, top: '50%', transform: 'translateY(-50%)', zIndex: 3, width: 44, height: 44, borderRadius: '50%', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(8px)', color: 'white' }}
      >
        <ChevronLeft size={22} />
      </button>

      {/* Next arrow */}
      <button
        onClick={next}
        style={{ position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)', zIndex: 3, width: 44, height: 44, borderRadius: '50%', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.25)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(8px)', color: 'white' }}
      >
        <ChevronRight size={22} />
      </button>

      {/* Dots */}
      <div style={{ position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 6, zIndex: 3 }}>
        {movies.map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)} style={{ width: i === current ? 24 : 8, height: 8, borderRadius: 4, background: i === current ? 'white' : 'rgba(255,255,255,0.4)', border: 'none', cursor: 'pointer', transition: 'all 0.3s' }} />
        ))}
      </div>

      {/* Video modal */}
      {showVideo && (
        <div onClick={() => setShowVideo(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div onClick={e => e.stopPropagation()} style={{ width: '80vw', maxWidth: 860, background: '#000', borderRadius: 16, overflow: 'hidden' }}>
            <div style={{ padding: '14px 20px', background: '#111', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: 'white', fontSize: 14, fontWeight: 600 }}>{m.title}: Trailer</span>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <Link href={`/movie/${m.id}`} onClick={() => setShowVideo(false)} style={{ fontSize: 12, background: 'var(--accent)', color: 'white', padding: '6px 14px', borderRadius: 6, textDecoration: 'none', fontWeight: 600 }}>
                  Movie Details
                </Link>
                <button onClick={() => setShowVideo(false)} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', cursor: 'pointer', display: 'flex' }}><X size={20} /></button>
              </div>
            </div>
            <div style={{ aspectRatio: '16/9', background: '#000' }}>
              {loadingTrailer ? (
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: 36, height: 36, border: '3px solid rgba(255,255,255,0.2)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
                  <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                </div>
              ) : trailerKey ? (
                <iframe
                  src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
                  style={{ width: '100%', height: '100%', border: 'none' }}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                />
              ) : (
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 14 }}>Trailer олдсонгүй</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
