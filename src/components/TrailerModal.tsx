'use client';
import { useState } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Props {
  trailerKey: string;
  trailerName: string;
  movieTitle: string;
  movieId: number;
}

export default function TrailerModal({ trailerKey, trailerName, movieTitle, movieId }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Play button overlay */}
      <button
        onClick={() => setOpen(true)}
        style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          background: 'transparent', border: 'none', cursor: 'pointer',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8
        }}
      >
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(255,255,255,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#0a0a0a"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        </div>
        <span style={{ color: 'white', fontSize: 13, fontWeight: 500 }}>Play trailer · 2:35</span>
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <div onClick={e => e.stopPropagation()} style={{ width: '80vw', maxWidth: 860, background: '#000', borderRadius: 12, overflow: 'hidden' }}>
            <div style={{ padding: '12px 16px', background: '#111', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: 'white', fontSize: 14, fontWeight: 600 }}>{movieTitle}: {trailerName}</span>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <Link
                  href={`/movie/${movieId}`}
                  onClick={() => setOpen(false)}
                  className={cn(buttonVariants({ size: 'sm' }), 'bg-(--accent) text-white hover:bg-(--accent)/90 text-xs')}
                >
                  SEE MOVIE DETAILS
                </Link>
                <Button onClick={() => setOpen(false)} variant="ghost" size="icon-sm" className="text-white/70 hover:text-white hover:bg-white/10">
                  <X size={18} />
                </Button>
              </div>
            </div>
            <div style={{ aspectRatio: '16/9' }}>
              <iframe
                src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
                style={{ width: '100%', height: '100%', border: 'none' }}
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
