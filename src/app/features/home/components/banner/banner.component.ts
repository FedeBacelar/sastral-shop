import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-banner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './banner.component.html',
  styleUrls: ['./banner.component.scss']
})
export class BannerComponent implements OnInit, OnDestroy {
  currentIndex = 0;
  totalBanners = 4;
  private intervalId: number | null = null;
  private readonly AUTO_CHANGE_INTERVAL = 8000; // 8 segundos

  ngOnInit(): void {
    this.startAutoChange();
  }

  ngOnDestroy(): void {
    this.stopAutoChange();
  }

  getBannerImage(index: number): string {
    return `assets/images/banner/Banner${index + 1}.png`;
  }

  goToBanner(index: number): void {
    this.currentIndex = index;
    this.restartAutoChange();
  }

  private startAutoChange(): void {
    this.intervalId = window.setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.totalBanners;
    }, this.AUTO_CHANGE_INTERVAL);
  }

  private stopAutoChange(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  private restartAutoChange(): void {
    this.stopAutoChange();
    this.startAutoChange();
  }

  getBannerIndices(): number[] {
    return Array.from({ length: this.totalBanners }, (_, i) => i);
  }
}

