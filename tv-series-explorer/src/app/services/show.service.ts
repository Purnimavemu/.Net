import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { TvEpisode, TvSearchResult, TvShow } from '../models/show.model';

@Injectable({
  providedIn: 'root',
})
export class ShowService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://api.tvmaze.com';

  getAllShows(): Observable<TvShow[]> {
    return this.http.get<TvShow[]>(`${this.baseUrl}/shows?page=0`);
  }

  getShowById(id: number): Observable<TvShow> {
    return this.http.get<TvShow>(`${this.baseUrl}/shows/${id}`);
  }

  searchShows(name: string): Observable<TvShow[]> {
    const query = encodeURIComponent(name.trim());
    return this.http
      .get<TvSearchResult[]>(`${this.baseUrl}/search/shows?q=${query}`)
      .pipe(map((results) => results.map((entry) => entry.show)));
  }

  getEpisodesByShowId(id: number): Observable<TvEpisode[]> {
    return this.http.get<TvEpisode[]>(`${this.baseUrl}/shows/${id}/episodes`);
  }
}
