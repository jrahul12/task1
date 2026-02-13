import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MovieDashboardComponent } from './shared/component1/movie-dashboard/movie-dashboard.component';
import { DonationDashboardComponent } from './shared/component4/donation-dashboard/donation-dashboard.component';
import { StdDashboardComponent } from './shared/component/std-dashboard/std-dashboard.component';
import { BlogDashboardComponent } from './shared/component3/blog-dashboard/blog-dashboard.component';
import { CarsDashboardComponent } from './shared/component5/cars-dashboard/cars-dashboard.component';

const routes: Routes = [
  {
    path: '',
    component: MovieDashboardComponent
  },
  {
    path: 'movie',
    component: MovieDashboardComponent
  },
  {
    path: 'donation',
    component: DonationDashboardComponent
  },
  {
    path: 'student',
    component: StdDashboardComponent
  },
  {
    path: 'post',
    component: BlogDashboardComponent
  },
  {
    path: 'cars',
    component: CarsDashboardComponent
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
