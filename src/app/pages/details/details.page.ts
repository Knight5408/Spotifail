import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { MusicService } from '../../services/music.service';
import { Music } from '../../models/music.model';
import { DetailRowComponent } from '../../components/detail-row/detail-row.component';
import { FormatDurationPipe } from '../../pipes/format-duration.pipe';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule, IonicModule, DetailRowComponent, FormatDurationPipe],
  templateUrl: './details.page.html',
  styleUrls: ['./details.page.scss']
})
export class DetailsPage implements OnInit {
  music: Music | null = null;
  loading: boolean = true;
  error: string = '';
  trackId: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private musicService: MusicService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.trackId = +params['id'];
      this.loadMusicDetails();
    });
  }

  loadMusicDetails() {
    if (!this.trackId) return;

    this.loading = true;
    this.error = '';

    this.musicService.getMusicById(this.trackId).subscribe({
      next: (data) => {
        this.music = data || null;
        this.loading = false;
        if (!data) {
          this.error = 'Música não encontrada';
        }
      },
      error: (err) => {
        this.error = 'Erro ao carregar detalhes da música.';
        this.loading = false;
        console.error('Erro:', err);
      }
    });
  }

  goBack() {
    this.router.navigate(['/home']);
  }

  getHighResImage(url: string): string {
    return url.replace('100x100', '600x600');
  }
}