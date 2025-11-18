import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoryPreviewComponent } from '../components/category-preview/category-preview.component';
import { SectionHeaderComponent } from '@/app/shared/components/section-header/section-header.component';
import { BannerComponent } from '../components/banner/banner.component';
@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, BannerComponent, CategoryPreviewComponent, SectionHeaderComponent],
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.scss']
})
export class HomePageComponent {
}

