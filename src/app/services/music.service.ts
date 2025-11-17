import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, tap } from 'rxjs';
import { Music, iTunesResponse } from '../models/music.model';

@Injectable({
  providedIn: 'root'
})
export class MusicService {
  private baseUrl = 'https://itunes.apple.com/search';

  constructor(private http: HttpClient) {}

  searchMusic(term: string = 'rock', limit: number = 20): Observable<Music[]> {
    const url = `${this.baseUrl}?term=${encodeURIComponent(term)}&media=music&entity=song&limit=${limit}`;
    console.log('Buscando:', url);
    
    return this.http.get<iTunesResponse>(url).pipe(
      tap(response => console.log('Resposta da API:', response)),
      map(response => response.results || []),
      tap(musics => console.log('Músicas encontradas:', musics.length))
    );
  }

  getMusicById(id: number): Observable<Music | undefined> {
    const url = `${this.baseUrl}?term=rock&media=music&entity=song&limit=100`;
    return this.http.get<iTunesResponse>(url).pipe(
      map(response => response.results.find(item => item.trackId === id))
    );
  }
}