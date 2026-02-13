import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmationComponent } from '../confirmation/confirmation.component';

@Injectable({
  providedIn: 'root'
})
export class ConfirmationService {

  constructor(private _matDailog: MatDialog) { }

  confirmation() {
    let dailog = this._matDailog.open(ConfirmationComponent, {
      width: '400px',
      disableClose: true
    })
    return dailog.afterClosed()
  }

}
