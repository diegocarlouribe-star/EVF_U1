import { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { SobreMi } from './sobre-mi/sobre-mi';
import { MisHabilidades } from './mis-habilidades/mis-habilidades';

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'sobre-mi', component: SobreMi },
  { path: 'mis-habilidades', component: MisHabilidades },
];
