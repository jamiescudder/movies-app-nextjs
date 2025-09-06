import Image from 'next/image';
import { Movie } from '@/types/movie';

interface MovieCardProps {
  movie: Movie;
  onClick?: (movie: Movie) => void;
}

export default function MovieCard({ movie, onClick }: MovieCardProps) {
  return (
    <div 
      className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group cursor-pointer"
      onClick={() => onClick?.(movie)}
    >
      <div className="relative aspect-[2/3] overflow-hidden">
        <Image
          src={movie.poster}
          alt={`${movie.title} poster`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
        />
        <div className="absolute top-2 right-2 bg-yellow-500 text-black px-2 py-1 rounded-full text-sm font-bold">
          ⭐ {movie.rating}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2 line-clamp-2">
          {movie.title}
        </h3>
        
        <div className="text-sm text-gray-600 dark:text-gray-300 mb-2">
          <span className="font-medium">{movie.year}</span>
          <span className="mx-2">•</span>
          <span>{movie.runtime}</span>
        </div>
        
        <div className="text-sm text-gray-600 dark:text-gray-300 mb-3">
          <span className="font-medium">Director:</span> {movie.director}
        </div>
        
        <div className="flex flex-wrap gap-1 mb-3">
          {movie.genre.slice(0, 3).map((genre, index) => (
            <span
              key={index}
              className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-full text-xs"
            >
              {genre}
            </span>
          ))}
        </div>
        
        <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-3">
          {movie.plot}
        </p>
        
        {movie.cast && movie.cast.length > 0 && (
          <div className="mt-3 text-xs text-gray-500 dark:text-gray-400">
            <span className="font-medium">Cast:</span> {movie.cast.slice(0, 2).join(', ')}
            {movie.cast.length > 2 && '...'}
          </div>
        )}
      </div>
    </div>
  );
}
