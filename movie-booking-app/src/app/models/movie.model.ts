export type MovieStatus = 'Now Showing' | 'Coming Soon' | 'Housefull';

export interface Movie {
  id: number;
  name: string;
  posterUrl: string;
  language: string;
  genre: string;
  description: string;
  releaseDate: Date;
  durationMinutes: number;
  ticketPrice: number;
  discountPercent: number; // e.g. 20 means 20%
  rating: number;
  totalSeats: number;
  availableSeats: number;
  status: MovieStatus;
  showTimings: string[];
}
