import { Component, OnInit } from '@angular/core';
import { SnackbarService } from './shared/services/snackbar.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'http-routing-task';
  isLoad: boolean = false
  constructor(private _loader: SnackbarService) { }

  ngOnInit(): void {
    this._loader.loader$.subscribe(res => {
      this.isLoad = res
    })
  }
}
