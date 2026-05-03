export const dynamic = 'force-dynamic';
import { tmdb, Movie, ApiResponse } from '@/lib/tmdb';
import MovieGrid from '@/components/MovieGrid';

export default async function GenrePage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ page?: string; name?: string }> }) {
  const { id } = await params;
  const sp = await searchParams;
  const page = parseInt(sp.page || '1');
  const name = sp.name || 'Genre';
  const res = await tmdb.get<ApiResponse<Movie>>('/discover/movie', { params: { with_genres: id, page, sort_by: 'popularity.desc' } });
  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px' }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 32 }}>{name}</h1>
      <MovieGrid movies={res.data.results} page={page} totalPages={Math.min(res.data.total_pages, 20)} basePath={`/genre/${id}`} extraParams={`&name=${encodeURIComponent(name)}`} />
    </div>
  );
}
