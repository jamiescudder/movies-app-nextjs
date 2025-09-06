import { fetchTopMovies, fetchHighestRatedMovies } from '@/lib/api';
import MovieCarousel from '@/components/MovieCarousel';

export default async function Home() {
  // Fetch data in parallel
  const [topMovies, highestRatedMovies] = await Promise.all([
    fetchTopMovies(),
    fetchHighestRatedMovies(),
  ]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white text-center mb-2">
            🎬 Movie Hub
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-center">
            Discover the top movies of the month and highest rated films
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-8">
        <MovieCarousel
          title="🔥 Top Movies of the Month"
          subtitle="The most popular movies trending right now"
          movies={topMovies.slice(0, 12)}
        />
        
        <MovieCarousel
          title="⭐ Highest Rated Movies"
          subtitle="Critically acclaimed films with the best ratings"
          movies={highestRatedMovies.slice(0, 12)}
        />
        
        <MovieCarousel
          title="🎬 Latest Releases"
          subtitle="Fresh movies just added to the collection"
          movies={[...topMovies, ...highestRatedMovies].slice(0, 12)}
        />
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-gray-600 dark:text-gray-300">
            <p className="mb-2">
              🎬 Movie Hub - Discover amazing films
            </p>
            <p className="text-sm">
              Built with Next.js and Tailwind CSS
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
