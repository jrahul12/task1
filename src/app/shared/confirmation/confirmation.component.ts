import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-confirmation',
  templateUrl: './confirmation.component.html',
  styleUrls: ['./confirmation.component.scss']
})
export class ConfirmationComponent implements OnInit {

  constructor(private _dailogRef: MatDialogRef<ConfirmationComponent>) { }

  ngOnInit(): void {
  }

  onClick(flag: boolean) {
    this._dailogRef.close(flag)
  }

}
