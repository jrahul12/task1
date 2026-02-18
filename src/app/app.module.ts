import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { StdDashboardComponent } from './shared/component/std-dashboard/std-dashboard.component';
import { StdFormComponent } from './shared/component/std-form/std-form.component';
import { StdCardComponent } from './shared/component/std-card/std-card.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from "@angular/common/http";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { FormsModule } from '@angular/forms';
import { MovieDashboardComponent } from './shared/component1/movie-dashboard/movie-dashboard.component';
import { MovieFormComponent } from './shared/component1/movie-form/movie-form.component';
import { MovieCardComponent } from './shared/component1/movie-card/movie-card.component';
import { BlogDashboardComponent } from './shared/component3/blog-dashboard/blog-dashboard.component';
import { BlogFormComponent } from './shared/component3/blog-form/blog-form.component';
import { BlogCardComponent } from './shared/component3/blog-card/blog-card.component';
import { DonationDashboardComponent } from './shared/component4/donation-dashboard/donation-dashboard.component';
import { DonationFormComponent } from './shared/component4/donation-form/donation-form.component';
import { DonationCardComponent } from './shared/component4/donation-card/donation-card.component';
import { NavbarComponent } from './shared/navbar/navbar.component';
import { CarsDashboardComponent } from './shared/component5/cars-dashboard/cars-dashboard.component';
import { CarsFormComponent } from './shared/component5/cars-form/cars-form.component';
import { CarsCardComponent } from './shared/component5/cars-card/cars-card.component';
import { MatDialogModule } from "@angular/material/dialog";
import { ConfirmationComponent } from './shared/confirmation/confirmation.component';
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { AuthInterceptor } from './shared/services/auth.interceptor';

@NgModule({
  declarations: [
    AppComponent,
    StdDashboardComponent,
    StdFormComponent,
    StdCardComponent,
    MovieDashboardComponent,
    MovieFormComponent,
    MovieCardComponent,
    BlogDashboardComponent,
    BlogFormComponent,
    BlogCardComponent,
    DonationDashboardComponent,
    DonationFormComponent,
    DonationCardComponent,
    NavbarComponent,
    CarsDashboardComponent,
    CarsFormComponent,
    CarsCardComponent,
    ConfirmationComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    MatButtonModule,
    MatIconModule,
    FormsModule,
    MatDialogModule,
    MatProgressSpinnerModule
  ],
  providers: [{
    provide: HTTP_INTERCEPTORS,
    useClass: AuthInterceptor,
    multi: true
  }],
  bootstrap: [AppComponent]
})
export class AppModule { }
