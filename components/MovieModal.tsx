'use client';

import { useState, useEffect } from 'react';
import { Movie } from '@/types/movie';
import Image from 'next/image';

interface MovieModalProps {
  movie: Movie | null;
  isOpen: boolean;
  onClose: () => void;
}

interface ActorDetails {
  id: string;
  name: string;
  image?: string;
  bio?: string;
  knownFor?: string[];
}

export default function MovieModal({ movie, isOpen, onClose }: MovieModalProps) {
  const [actorDetails, setActorDetails] = useState<ActorDetails[]>([]);
  const [loading, setLoading] = useState(false);
  const [expandedActors, setExpandedActors] = useState<Set<number>>(new Set());

  // Fetch actor details when modal opens
  useEffect(() => {
    if (isOpen && movie && movie.cast.length > 0) {
      setLoading(true);
      setExpandedActors(new Set()); // Reset expanded actors when modal opens
      fetchActorDetails(movie.cast.slice(0, 5)).then((details) => {
        setActorDetails(details);
        setLoading(false);
      });
    }
  }, [isOpen, movie]);

  const toggleActorExpansion = (index: number) => {
    setExpandedActors(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !movie) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop - dimmed background */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-20 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal - 75% of original size */}
      <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-4xl w-[75%] mx-4 max-h-[75vh] overflow-hidden">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black bg-opacity-50 hover:bg-opacity-75 transition-colors"
          aria-label="Close modal"
        >
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Modal content */}
        <div className="flex flex-col lg:flex-row max-h-[75vh] overflow-y-auto">
          {/* Left side - Movie poster and basic info */}
          <div className="lg:w-1/3 p-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
            {/* Subtle overlay pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/30"></div>
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20"></div>
            </div>
            <div className="sticky top-6 relative z-10">
              <div className="relative aspect-[2/3] rounded-xl overflow-hidden shadow-2xl mb-6 ring-2 ring-white/20">
                <Image
                  src={movie.poster}
                  alt={`${movie.title} poster`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              
              <div className="space-y-4">
                <div>
                  <h1 className="text-2xl font-bold text-white mb-2 drop-shadow-lg">
                    {movie.title}
                  </h1>
                  <div className="flex items-center gap-4 text-sm text-gray-200">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      {movie.rating}/10
                    </span>
                    <span>{movie.year}</span>
                    <span>{movie.runtime}</span>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-white mb-2">Genres</h3>
                  <div className="flex flex-wrap gap-2">
                    {movie.genre.map((genre, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white border border-white/30 rounded-full text-sm"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-white mb-2">Director</h3>
                  <p className="text-gray-200">{movie.director}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Plot and cast */}
          <div className="lg:w-2/3 p-6 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900">
            <div className="space-y-6">
              {/* Plot */}
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Plot</h2>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {movie.plot}
                </p>
              </div>

              {/* Cast */}
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Cast</h2>
                {loading ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-slate-600"></div>
                    <span className="ml-2 text-slate-600 dark:text-slate-300">Loading cast details...</span>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {actorDetails.map((actor, index) => (
                      <div key={actor.id || index} className="flex items-start space-x-3 p-3 rounded-lg bg-white/60 dark:bg-slate-700/60 backdrop-blur-sm border border-slate-200/50 dark:border-slate-600/50">
                        {actor.image ? (
                          <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-slate-300 dark:ring-slate-600">
                            <Image
                              src={actor.image}
                              alt={actor.name}
                              fill
                              className="object-cover"
                              sizes="48px"
                            />
                          </div>
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-slate-300 dark:bg-slate-600 flex items-center justify-center flex-shrink-0 ring-2 ring-slate-300 dark:ring-slate-600">
                            <svg className="w-6 h-6 text-slate-500" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                            </svg>
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-slate-900 dark:text-white">{actor.name}</h3>
                          {actor.bio && (
                            <div className="mt-1">
                              <p className={`text-sm text-slate-600 dark:text-slate-300 ${
                                expandedActors.has(index) ? '' : 'line-clamp-2'
                              }`}>
                                {actor.bio}
                              </p>
                              {actor.bio.length > 100 && (
                                <button
                                  onClick={() => toggleActorExpansion(index)}
                                  className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 mt-1 font-medium"
                                >
                                  {expandedActors.has(index) ? 'Read Less' : 'Read More'}
                                </button>
                              )}
                            </div>
                          )}
                          {actor.knownFor && actor.knownFor.length > 0 && (
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                              Known for: {actor.knownFor.slice(0, 2).join(', ')}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Function to fetch actor details (mock implementation)
async function fetchActorDetails(castNames: string[]): Promise<ActorDetails[]> {
  // In a real implementation, you would fetch from an API
  // For now, we'll return mock data
  return castNames.map((name, index) => ({
    id: `actor-${index}`,
    name,
    image: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random&color=fff&size=200`,
    bio: `Professional actor known for their work in film and television. ${name} has appeared in numerous productions and has gained recognition for their versatile performances.`,
    knownFor: ['Film Acting', 'Television', 'Theater']
  }));
}
