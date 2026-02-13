import { Component, Input, OnInit } from '@angular/core';
import { Istd } from '../../model/data';
import { StdService } from '../../services/std.service';
import { ConfirmationService } from '../../services/confirmation.service';

@Component({
  selector: 'app-std-card',
  templateUrl: './std-card.component.html',
  styleUrls: ['./std-card.component.scss']
})
export class StdCardComponent implements OnInit {

  @Input() stdArr!: Istd[]

  constructor(private _std: StdService,
    private _confirm: ConfirmationService
  ) { }

  ngOnInit(): void {
  }

  onRemove(id: string) {
    this._confirm.confirmation().subscribe((flag: boolean) => {
      if (flag) {
        this._std.onRemove(id).subscribe(res => {
          this._std.removeSub(id)
        })
      }
    })
  }

  onEdit(std: Istd) {
    this._std.onEdit$.next(std)
  }
}
