import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Music } from '../../models/music.model';
import { FormatDurationPipe } from '../../pipes/format-duration.pipe';
import { HighlightDirective } from '../../directives/highlight.directive';

@Component({
  selector: 'app-music-card',
  standalone: true,
  imports: [CommonModule, IonicModule, FormatDurationPipe, HighlightDirective],
  templateUrl: './music-card.component.html',
  styleUrls: ['./music-card.component.scss']
})
export class MusicCardComponent {
  @Input() music!: Music;
  @Input() isFavorite: boolean = false;
  @Output() toggleFavorite = new EventEmitter<void>();
  @Output() cardClick = new EventEmitter<void>();

  onToggleFavorite(event: Event) {
    event.stopPropagation();
    this.toggleFavorite.emit();
  }

  onCardClick() {
    this.cardClick.emit();
  }
}