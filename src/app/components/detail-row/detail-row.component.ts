import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-detail-row',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './detail-row.component.html',
  styleUrls: ['./detail-row.component.scss']
})
export class DetailRowComponent {
  @Input() icon!: string;
  @Input() label!: string;
  @Input() value!: string | null;
}