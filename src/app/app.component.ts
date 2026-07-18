import { Component, inject, signal, DestroyRef, ChangeDetectionStrategy, afterNextRender } from '@angular/core';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { CocktelService } from './services/cocktel.service';

export const iconMap: Record<string, string> = {
  'Ordinary Drink': 'bi-cup-straw',
  Cocktail: 'bi-cup-straw',
  Cocoa: 'bi-cup-hot',
  'Coffee / Tea': 'bi-cup-hot',
  'Homemade Liqueur': 'bi-flask',
  'Other / Unknown': 'bi-question-circle',
  'Punch / Party Drink': 'bi-stars',
  Shake: 'bi-cup-straw',
  Shot: 'bi-bullseye',
  'Soft Drink': 'bi-droplet',
  Beer: 'bi-beer',
};

function pathIsIntro(): boolean {
  const p = window.location.pathname;
  return p === '' || p === '/' || p === '/intro';
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  private readonly cocktelService = inject(CocktelService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly categorias = this.cocktelService.categorias.value;
  readonly sidebarOpen = signal(false);
  readonly isScrolled = signal(false);
  readonly isIntroRoute = signal(pathIsIntro());

  get transNav(): boolean {
    return this.isIntroRoute() && !this.isScrolled();
  }

  getIcon(cat: string): string {
    return iconMap[cat] || 'bi-arrow-right-circle';
  }

  toggleSidebar(): void {
    this.sidebarOpen.update((v) => !v);
  }

  goToCategory(cat: string): void {
    this.sidebarOpen.set(false);
    this.router.navigate(['/listadoCategoria', cat]);
  }

  searchAll(query: string): void {
    const q = query.trim();
    if (!q) return;
    this.sidebarOpen.set(false);
    this.router.navigate(['/search', q]);
  }

  formatCategoryName(cat: string): string {
    return cat.replace(/___/g, ' / ').replace(/_/g, ' ');
  }

  constructor() {
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => {
      this.isIntroRoute.set(pathIsIntro());
    });

    afterNextRender({
      write: () => {
        this.isIntroRoute.set(pathIsIntro());
        const sentinel = document.getElementById('scroll-sentinel');
        if (!sentinel) return;
        const observer = new IntersectionObserver(
          ([entry]) => this.isScrolled.set(!entry.isIntersecting),
          { threshold: 0 },
        );
        observer.observe(sentinel);
        this.destroyRef.onDestroy(() => observer.disconnect());
      },
    });
  }
}
