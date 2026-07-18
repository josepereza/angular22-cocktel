import { ApplicationConfig } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { IntroComponent } from './components/intro/intro.component';
import { ListadoCategoriaComponent } from './components/listado-categoria/listado-categoria.component';
import { CocktelDetailComponent } from './components/cocktel-detail/cocktel-detail.component';
import { SearchComponent } from './components/search/search.component';

const routes: Routes = [
  { path: '', component: IntroComponent },
  { path: 'intro', component: IntroComponent },
  { path: 'listadoCategoria/:categoria', component: ListadoCategoriaComponent },
  { path: 'detalle/:id', component: CocktelDetailComponent },
  { path: 'search/:query', component: SearchComponent },
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
  ],
};
