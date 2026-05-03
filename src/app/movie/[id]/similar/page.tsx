export const dynamic = 'force-dynamic';
import { tmdb, Movie, ApiResponse } from '@/lib/tmdb';
import MovieGrid from '@/components/MovieGrid';

export default async function SimilarPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ page?: string }> }) {
  const { id } = await params;
  const sp = await searchParams;
  const page = parseInt(sp.page || '1');
  const res = await tmdb.get<ApiResponse<Movie>>(`/movie/${id}/similar`, { params: { page } });
  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px' }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 32 }}>More like this</h1>
      <MovieGrid movies={res.data.results} page={page} totalPages={Math.min(res.data.total_pages, 5)} basePath={`/movie/${id}/similar`} />
    </div>
  );
}
