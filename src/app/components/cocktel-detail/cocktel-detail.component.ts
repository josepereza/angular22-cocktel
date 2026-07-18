import { Component, OnInit, inject, computed } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { CocktelService } from '../../services/cocktel.service';
import type { IngredientWithMeasure } from '../../models/cocktel.models';

@Component({
  selector: 'app-cocktel-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './cocktel-detail.component.html',
  styleUrls: ['./cocktel-detail.component.css'],
})
export class CocktelDetailComponent implements OnInit {
  private readonly cocktelService = inject(CocktelService);
  private readonly route = inject(ActivatedRoute);

  readonly detalle = this.cocktelService.drinkDetail;
  readonly isLoading = this.detalle.isLoading;

  readonly ingredientes = computed<IngredientWithMeasure[]>(() => {
    const drink = this.detalle.value();
    if (!drink) return [];
    const result: IngredientWithMeasure[] = [];
    for (let i = 1; i <= 15; i++) {
      const ing = drink[`strIngredient${i}` as keyof typeof drink] as string | null;
      const measure = drink[`strMeasure${i}` as keyof typeof drink] as string | null;
      if (ing) {
        result.push({ ingredient: ing, measure: measure ?? '' });
      }
    }
    return result;
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.cocktelService.setDetailId(id);
  }
}
