export const dynamic = 'force-dynamic';
import { tmdb, Movie, ApiResponse } from '@/lib/tmdb';
import MovieGrid from '@/components/MovieGrid';

export default async function TopRatedPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const params = await searchParams;
  const page = parseInt(params.page || '1');
  const res = await tmdb.get<ApiResponse<Movie>>('/movie/top_rated', { params: { page } });
  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px' }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 32 }}>Top Rated</h1>
      <MovieGrid movies={res.data.results} page={page} totalPages={Math.min(res.data.total_pages, 20)} basePath="/top-rated" />
    </div>
  );
}
