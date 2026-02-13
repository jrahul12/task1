import { Component, OnInit } from '@angular/core';
import { carservice } from '../../services/cars.service';
import { Icar } from '../../model/data';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-cars-dashboard',
  templateUrl: './cars-dashboard.component.html',
  styleUrls: ['./cars-dashboard.component.scss']
})
export class CarsDashboardComponent implements OnInit {

  carsArr: Icar[] = []

  constructor(private _cars: carservice,
    private _snackBar: SnackbarService
  ) { }

  ngOnInit(): void {
    this.fetchAll()
    this.onAdd()
    this.onRemove()
    this.onUpdate()
  }

  fetchAll() {
    this._cars.fetchAll().subscribe(res => {
      this.carsArr = res
      this._snackBar.success(`Cars Fetched SuccessFully`)
    })
  }

  onAdd() {
    this._cars.addSub$.subscribe(res => {
      this.carsArr.unshift(res)
      this._snackBar.success(`Cars Added SuccessFully`)
    })
  }

  onRemove() {
    this._cars.removeSub$.subscribe(res => {
      let value = this.carsArr.findIndex(c => c.id === res)
      if (value > -1) {
        this.carsArr.splice(value, 1)
        this._snackBar.success(`Cars Removed SuccessFully`)
      }
    })
  }

  onUpdate() {
    this._cars.updateSub$.subscribe(res => {
      let Index = this.carsArr.findIndex(c => c.id === res.id)
      this.carsArr[Index] = res
      this._snackBar.success(`Cars Updated SuccessFully`)
    })
  }

}
