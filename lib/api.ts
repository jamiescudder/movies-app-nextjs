import { Movie } from '@/types/movie';

const API_BASE_URL = 'https://api.imdbapi.dev';

export async function fetchTopMovies(): Promise<Movie[]> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/titles?types=MOVIE&limit=15`,
      {
        next: { revalidate: 3600 }, // Cache for 1 hour
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch top movies: ${response.status}`);
    }

    const data = await response.json();
    const movies = data.titles || [];
    
    // Enhance movies with cast and director data
    const enhancedMovies = await Promise.all(
      movies.map(async (movie: any) => {
        try {
          const details = await fetchMovieDetails(movie.id);
          return { ...movie, cast: details.cast, director: details.director };
        } catch (error) {
          return { ...movie, cast: [], director: 'Unknown Director' };
        }
      })
    );
    
    return transformApiResponseToMovies(enhancedMovies);
  } catch (error) {
    // Return mock data for demo purposes
    return getMockTopMovies();
  }
}

export async function fetchHighestRatedMovies(): Promise<Movie[]> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/titles?types=MOVIE&limit=15`,
      {
        next: { revalidate: 3600 }, // Cache for 1 hour
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch highest rated movies: ${response.status}`);
    }

    const data = await response.json();
    const movies = data.titles || [];
    
    // Enhance movies with cast and director data
    const enhancedMovies = await Promise.all(
      movies.map(async (movie: any) => {
        try {
          const details = await fetchMovieDetails(movie.id);
          return { ...movie, cast: details.cast, director: details.director };
        } catch (error) {
          return { ...movie, cast: [], director: 'Unknown Director' };
        }
      })
    );
    
    return transformApiResponseToMovies(enhancedMovies);
  } catch (error) {
    // Return mock data for demo purposes
    return getMockHighestRatedMovies();
  }
}

// Fetch detailed movie data including cast and director
async function fetchMovieDetails(movieId: string): Promise<{cast: string[], director: string}> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/titles/${movieId}`,
      {
        next: { revalidate: 3600 }, // Cache for 1 hour
      }
    );

    if (!response.ok) {
      return { cast: [], director: 'Unknown Director' };
    }

    const data = await response.json();
    
    // Extract cast names from stars data
    const cast = data.stars?.slice(0, 5).map((star: any) => star.displayName || 'Unknown Actor') || [];
    
    // Extract director name
    const director = data.directors?.[0]?.displayName || 'Unknown Director';
    
    return { cast, director };
  } catch (error) {
    return { cast: [], director: 'Unknown Director' };
  }
}

// Transform API response to our Movie interface
function transformApiResponseToMovies(apiTitles: any[]): Movie[] {
  return apiTitles.map((title, index) => ({
    id: title.id || `api-${index}`,
    title: title.primaryTitle || 'Unknown Title',
    year: title.startYear || new Date().getFullYear(),
    rating: title.rating?.aggregateRating || 0,
    poster: title.primaryImage?.url || '',
    plot: title.plot || 'No plot available',
    genre: title.genres || [],
    director: title.director || 'Unknown Director', // Now populated with real director data
    cast: title.cast || [], // Now populated with real cast data
    runtime: title.runtimeSeconds ? `${Math.floor(title.runtimeSeconds / 60)} min` : 'Unknown',
    imdb_id: title.id || ''
  }));
}

// Mock data for demo purposes when API is not available
function getMockTopMovies(): Movie[] {
  return [
    {
      id: '1',
      title: 'Oppenheimer',
      year: 2023,
      rating: 8.5,
      poster: 'https://m.media-amazon.com/images/M/MV5BMDBmYTZjNjUtN2M1MS00MTQ2LTk2ODgtNzc2M2QyZGE5NTVjXkEyXkFqcGdeQXVyNzAwMjU2ZTY@._V1_SX300.jpg',
      plot: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.',
      genre: ['Biography', 'Drama', 'History'],
      director: 'Christopher Nolan',
      cast: ['Cillian Murphy', 'Emily Blunt', 'Matt Damon'],
      runtime: '180 min',
      imdb_id: 'tt15398776'
    },
    {
      id: '2',
      title: 'Barbie',
      year: 2023,
      rating: 7.0,
      poster: 'https://m.media-amazon.com/images/M/MV5BNjU3N2QxNzYtMjk1NC00MTc4LTk1NTQtMmUxNTljM2I0NDFhXkEyXkFqcGdeQXVyODE5NzE3OTE@._V1_SX300.jpg',
      plot: 'Barbie and Ken are having the time of their lives in the colorful and seemingly perfect world of Barbie Land.',
      genre: ['Adventure', 'Comedy', 'Fantasy'],
      director: 'Greta Gerwig',
      cast: ['Margot Robbie', 'Ryan Gosling', 'America Ferrera'],
      runtime: '114 min',
      imdb_id: 'tt1517268'
    },
    {
      id: '3',
      title: 'Spider-Man: Across the Spider-Verse',
      year: 2023,
      rating: 8.6,
      poster: 'https://m.media-amazon.com/images/M/MV5BMzI0NmVkMjEtYmY4MS00ZDMxLTlkZmEtMzU4MDQxYTMzMjU2XkEyXkFqcGdeQXVyMzQ0MzA0NTM@._V1_SX300.jpg',
      plot: 'After reuniting with Gwen Stacy, Brooklyn\'s full-time, friendly neighborhood Spider-Man is catapulted across the Multiverse.',
      genre: ['Animation', 'Action', 'Adventure'],
      director: 'Joaquim Dos Santos',
      cast: ['Shameik Moore', 'Hailee Steinfeld', 'Brian Tyree Henry'],
      runtime: '140 min',
      imdb_id: 'tt9362722'
    },
    {
      id: '4',
      title: 'Guardians of the Galaxy Vol. 3',
      year: 2023,
      rating: 7.9,
      poster: 'https://m.media-amazon.com/images/M/MV5BMDgxOTdjMzYtZGQxMS00ZTAzLWI3YjUtNGE1YzQwYjUyZGRjXkEyXkFqcGdeQXVyMTM1MTE1NDMx._V1_SX300.jpg',
      plot: 'Still reeling from the loss of Gamora, Peter Quill rallies his team to defend the universe.',
      genre: ['Action', 'Adventure', 'Comedy'],
      director: 'James Gunn',
      cast: ['Chris Pratt', 'Zoe Saldana', 'Dave Bautista'],
      runtime: '150 min',
      imdb_id: 'tt6791350'
    },
    {
      id: '5',
      title: 'Fast X',
      year: 2023,
      rating: 5.2,
      poster: 'https://m.media-amazon.com/images/M/MV5BNzZmOTU1ZTEtYzVhNi00NzQxLWI5NjAtNzQxMDI5OWY5ODc3XkEyXkFqcGdeQXVyODE5NzE3OTE@._V1_SX300.jpg',
      plot: 'Dom Toretto and his family are targeted by the vengeful son of drug kingpin Hernan Reyes.',
      genre: ['Action', 'Crime', 'Thriller'],
      director: 'Louis Leterrier',
      cast: ['Vin Diesel', 'Michelle Rodriguez', 'Jason Statham'],
      runtime: '141 min',
      imdb_id: 'tt5433140'
    }
  ];
}

function getMockHighestRatedMovies(): Movie[] {
  return [
    {
      id: '6',
      title: 'The Shawshank Redemption',
      year: 1994,
      rating: 9.3,
      poster: 'https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwMjU5Njc@._V1_SX300.jpg',
      plot: 'Over the course of several years, two convicts form a friendship, seeking consolation and, eventually, redemption through basic compassion.',
      genre: ['Drama'],
      director: 'Frank Darabont',
      cast: ['Tim Robbins', 'Morgan Freeman', 'Bob Gunton'],
      runtime: '142 min',
      imdb_id: 'tt0111161'
    },
    {
      id: '7',
      title: 'The Godfather',
      year: 1972,
      rating: 9.2,
      poster: 'https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg',
      plot: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
      genre: ['Crime', 'Drama'],
      director: 'Francis Ford Coppola',
      cast: ['Marlon Brando', 'Al Pacino', 'James Caan'],
      runtime: '175 min',
      imdb_id: 'tt0068646'
    },
    {
      id: '8',
      title: 'The Dark Knight',
      year: 2008,
      rating: 9.0,
      poster: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg',
      plot: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
      genre: ['Action', 'Crime', 'Drama'],
      director: 'Christopher Nolan',
      cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart'],
      runtime: '152 min',
      imdb_id: 'tt0468569'
    },
    {
      id: '9',
      title: 'Pulp Fiction',
      year: 1994,
      rating: 8.9,
      poster: 'https://m.media-amazon.com/images/M/MV5BNGNhMDIzZTUtNTBlZi00MTRlLWFjM2ItYzViMjE3YzI5MjljXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg',
      plot: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
      genre: ['Crime', 'Drama'],
      director: 'Quentin Tarantino',
      cast: ['John Travolta', 'Uma Thurman', 'Samuel L. Jackson'],
      runtime: '154 min',
      imdb_id: 'tt0110912'
    },
    {
      id: '10',
      title: 'Forrest Gump',
      year: 1994,
      rating: 8.8,
      poster: 'https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg',
      plot: 'The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75.',
      genre: ['Drama', 'Romance'],
      director: 'Robert Zemeckis',
      cast: ['Tom Hanks', 'Robin Wright', 'Gary Sinise'],
      runtime: '142 min',
      imdb_id: 'tt0109830'
    }
  ];
}
