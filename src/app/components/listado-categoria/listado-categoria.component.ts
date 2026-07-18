import { Component, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { CocktelService } from '../../services/cocktel.service';

@Component({
  selector: 'app-listado-categoria',
  standalone: true,
  imports: [],
  templateUrl: './listado-categoria.component.html',
  styleUrls: ['./listado-categoria.component.css'],
})
export class ListadoCategoriaComponent {
  private readonly cocktelService = inject(CocktelService);
  private readonly route = inject(ActivatedRoute);
  readonly router = inject(Router);

  readonly searchTerm = signal('');
  readonly isLoading = this.cocktelService.categoryDrinks.isLoading;

  readonly drinks = computed(() => {
    const all = this.cocktelService.categoryDrinks.value();
    const term = this.searchTerm().toLowerCase();
    if (!term) return all;
    return all.filter((d) => d.strDrink.toLowerCase().includes(term));
  });

  constructor() {
    this.route.paramMap.subscribe((params) => {
      const cat = params.get('categoria') ?? '';
      if (cat) this.cocktelService.setCategory(cat);
    });
  }

  verDetail(id: string): void {
    this.router.navigate(['detalle', id]);
  }
}
