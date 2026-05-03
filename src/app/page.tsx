export const dynamic = 'force-dynamic';
import { tmdb, Movie, ApiResponse } from '@/lib/tmdb';
import HeroBanner from '@/components/HeroBanner';
import MovieRow from '@/components/MovieRow';

async function getData() {
  const [nowPlaying, upcoming, popular, topRated] = await Promise.all([
    tmdb.get<ApiResponse<Movie>>('/movie/now_playing'),
    tmdb.get<ApiResponse<Movie>>('/movie/upcoming'),
    tmdb.get<ApiResponse<Movie>>('/movie/popular'),
    tmdb.get<ApiResponse<Movie>>('/movie/top_rated'),
  ]);
  return {
    nowPlaying: nowPlaying.data.results.slice(0, 5),
    upcoming: upcoming.data.results.slice(0, 10),
    popular: popular.data.results.slice(0, 10),
    topRated: topRated.data.results.slice(0, 10),
  };
}

export default async function HomePage() {
  const data = await getData();
  return (
    <>
      <HeroBanner movies={data.nowPlaying} />
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px' }}>
        <MovieRow title="Upcoming" movies={data.upcoming} seeMoreHref="/upcoming" layout="grid" />
        <MovieRow title="Popular" movies={data.popular} seeMoreHref="/popular" layout="grid" />
        <MovieRow title="Top Rated" movies={data.topRated} seeMoreHref="/top-rated" layout="grid" />
      </div>
    </>
  );
}
