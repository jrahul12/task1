import { Component, Input, OnInit } from '@angular/core';
import { Icar } from '../../model/data';
import { carservice } from '../../services/cars.service';
import { ConfirmationService } from '../../services/confirmation.service';

@Component({
  selector: 'app-cars-card',
  templateUrl: './cars-card.component.html',
  styleUrls: ['./cars-card.component.scss']
})
export class CarsCardComponent implements OnInit {

  @Input() cars!: Icar[]

  constructor(private _service: carservice,
    private _confirm: ConfirmationService
  ) { }

  ngOnInit(): void {
  }

  onRemove(id: string) {
    this._confirm.confirmation().subscribe((input: boolean) => {
      if (input) {
        this._service.onRemove(id).subscribe(res => {
          this._service.removeSub$.next(id)
        })
      }
    })
  }

  onEdit(car: Icar) {
    this._service.editSub$.next(car)
  }

}
