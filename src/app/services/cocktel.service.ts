import { Injectable, signal } from '@angular/core';
import { httpResource } from '@angular/common/http';
import type { Category, Drink, DrinkDetail } from '../models/cocktel.models';

@Injectable({ providedIn: 'root' })
export class CocktelService {
  readonly #base = 'https://www.thecocktaildb.com/api/json/v2/1';

  readonly categorias = httpResource<Category[]>(() => `${this.#base}/list.php?c=list`, {
    parse: (raw: unknown) => (raw as { drinks: Category[] })?.drinks ?? [],
    defaultValue: [],
  });

  readonly #categoryParam = signal<string | undefined>(undefined);
  readonly categoryDrinks = httpResource<Drink[]>(() => {
    const cat = this.#categoryParam();
    return cat ? `${this.#base}/filter.php?c=${encodeURIComponent(cat)}` : undefined;
  }, {
    parse: (raw: unknown) => (raw as { drinks: Drink[] })?.drinks ?? [],
    defaultValue: [],
  });

  setCategory(cat: string): void {
    this.#categoryParam.set(cat);
  }

  readonly #detailParam = signal<string | undefined>(undefined);
  readonly drinkDetail = httpResource<DrinkDetail | null>(() => {
    const id = this.#detailParam();
    return id ? `${this.#base}/lookup.php?i=${id}` : undefined;
  }, {
    parse: (raw: unknown) => (raw as { drinks: DrinkDetail[] })?.drinks?.[0] ?? null,
    defaultValue: null,
  });

  setDetailId(id: string): void {
    this.#detailParam.set(id);
  }

  readonly #searchParam = signal<string | undefined>(undefined);
  readonly searchResults = httpResource<Drink[]>(() => {
    const q = this.#searchParam();
    return q ? `${this.#base}/search.php?s=${encodeURIComponent(q)}` : undefined;
  }, {
    parse: (raw: unknown) => (raw as { drinks: Drink[] })?.drinks ?? [],
    defaultValue: [],
  });

  setSearchQuery(q: string): void {
    this.#searchParam.set(q);
  }
}
