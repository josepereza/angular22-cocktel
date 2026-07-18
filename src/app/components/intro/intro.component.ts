import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { CocktelService } from '../../services/cocktel.service';
import { iconMap } from '../../app.component';

@Component({
  selector: 'app-intro',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './intro.component.html',
  styleUrls: ['./intro.component.css'],
})
export class IntroComponent {
  private readonly cocktelService = inject(CocktelService);
  private readonly router = inject(Router);

  readonly categorias = this.cocktelService.categorias.value;

  readonly featuredCategories = ['Ordinary_Drink', 'Cocktail', 'Shot', 'Beer', 'Punch___Party_Drink'];

  getIcon(cat: string): string {
    return iconMap[cat] || 'bi-arrow-right-circle';
  }

  searchAll(query: string): void {
    const q = query.trim();
    if (!q) return;
    this.router.navigate(['/search', q]);
  }

  formatCategoryName(cat: string): string {
    return cat.replace(/___/g, ' / ').replace(/_/g, ' ');
  }
}
