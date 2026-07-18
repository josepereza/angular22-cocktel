import { Component, inject, signal, computed, DestroyRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CocktelService } from '../../services/cocktel.service';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [],
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css'],
})
export class SearchComponent {
  private readonly cocktelService = inject(CocktelService);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  readonly router = inject(Router);

  readonly query = signal('');
  readonly results = this.cocktelService.searchResults;
  readonly isLoading = this.results.isLoading;
  readonly searchTerm = signal('');

  readonly filteredResults = computed(() => {
    const all = this.results.value();
    const term = this.searchTerm().toLowerCase();
    if (!term) return all;
    return all.filter((d) => d.strDrink.toLowerCase().includes(term));
  });

  constructor() {
    this.route.paramMap.subscribe((params) => {
      const q = params.get('query') ?? '';
      this.query.set(q);
      this.searchTerm.set('');
      this.cocktelService.setSearchQuery(q);
    });
  }

  verDetail(id: string): void {
    this.router.navigate(['detalle', id]);
  }
}
