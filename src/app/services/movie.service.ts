import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Movie, MovieSearchResponse, MovieDetails } from '../models/movie.interface';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private readonly API_KEY = environment.apiKey;
  private readonly BASE_URL = environment.baseUrl;
  private readonly IMAGE_BASE_URL = environment.imageBaseUrl;

  private guestSessionId: string | null = null;
  private guestSessionId$: Observable<string> | null = null;

  constructor(private http: HttpClient) { }

  searchMovies(query: string, page: number = 1): Observable<MovieSearchResponse> {
    const params = new HttpParams()
      .set('api_key', this.API_KEY)
      .set('query', query)
      .set('page', page.toString());

    return this.http.get<MovieSearchResponse>(`${this.BASE_URL}/search/movie`, { params });
  }

  getMovieDetails(movieId: number): Observable<MovieDetails> {
    const params = new HttpParams().set('api_key', this.API_KEY);
    return this.http.get<MovieDetails>(`${this.BASE_URL}/movie/${movieId}`, { params });
  }

  getGuestSessionId(): Observable<{ guest_session_id: string }> {
    const params = new HttpParams().set('api_key', this.API_KEY);
    return this.http.get<{ guest_session_id: string }>(`${this.BASE_URL}/authentication/guest_session/new`, { params });
  }

  rateMovie(movieId: number, rating: number, sessionId: string): Observable<any> {
    const params = new HttpParams()
      .set('api_key', this.API_KEY)
      .set('guest_session_id', sessionId);
    
    return this.http.post(`${this.BASE_URL}/movie/${movieId}/rating`, { value: rating }, { params });
  }

  getImageUrl(posterPath: string): string {
    if (!posterPath) {
      return 'assets/no-poster.svg';
    }
    return `${this.IMAGE_BASE_URL}${posterPath}`;
  }
}
