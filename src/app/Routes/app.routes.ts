import { Routes } from '@angular/router';
import { HeroesComponent } from '../heroes/heroes';
import { DashboardComponent } from '../dashboard-component/dashboard-component';
import { HeroDetail } from '../hero-detail/hero-detail';
import { RenderMode } from '@angular/ssr';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'heroes', component: HeroesComponent },
  { path: 'dashboard', component: DashboardComponent },
  {
    path: 'detail/:id',
    component: HeroDetail,
  },
];
