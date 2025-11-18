import { Component, signal, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AppInitializationService } from './core/services/app-initialization.service';
import { AppInitializerComponent } from './shared/components/app-initializer/app-initializer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, AppInitializerComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('sastral-shop');
  protected readonly appInitializationService = inject(AppInitializationService);

  ngOnInit(): void {}
}
