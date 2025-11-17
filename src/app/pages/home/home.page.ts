import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { MusicService } from '../../services/music.service';
import { Music } from '../../models/music.model';
import { MusicCardComponent } from '../../components/music-card/music-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule, MusicCardComponent, RouterModule],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss']
})
export class HomePage implements OnInit {
  musics: Music[] = [];
  loading: boolean = true;
  error: string = '';
  searchTerm: string = 'rock';
  favorites = new Set<number>();

  constructor(
    private musicService: MusicService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadMusics();
  }

  loadMusics() {
    this.loading = true;
    this.error = '';
    
    this.musicService.searchMusic(this.searchTerm, 20).subscribe({
      next: (data) => {
        this.musics = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erro ao carregar músicas. Tente novamente.';
        this.loading = false;
        console.error('Erro:', err);
      }
    });
  }

  handleSearch(event: any) {
    event.preventDefault();
    if (this.searchTerm.trim()) {
      this.loadMusics();
    }
  }

  toggleFavorite(trackId: number) {
    if (this.favorites.has(trackId)) {
      this.favorites.delete(trackId);
    } else {
      this.favorites.add(trackId);
    }
  }

  goToDetails(trackId: number) {
    console.log('Navegando para:', trackId);
    this.router.navigate(['/details', trackId]);
  }

  isFavorite(trackId: number): boolean {
    return this.favorites.has(trackId);
  }
}