import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { carservice } from '../../services/cars.service';
import { Icar } from '../../model/data';

@Component({
  selector: 'app-cars-form',
  templateUrl: './cars-form.component.html',
  styleUrls: ['./cars-form.component.scss']
})
export class CarsFormComponent implements OnInit {

  isInEditMode: boolean = false
  editId!: string
  @ViewChild('carsForm') carsForm!: NgForm

  constructor(private _service: carservice) { }

  ngOnInit(): void {
    this._service.editSub$.subscribe(res => {
      this.carsForm.form.patchValue(res)
      this.isInEditMode = true
      this.editId = res.id
    })
  }

  onAdd() {
    if (this.carsForm.valid) {

      const createObj: Icar = this.carsForm.value;

      this._service.onAdd(createObj).subscribe(res => {

        const newProduct: Icar = {
          ...createObj,
          id: res.name
        };
        this._service.addSub$.next(newProduct);
        this.carsForm.reset();
      });
    }
  }

  onUpdate() {
    if (this.carsForm.valid) {
      let createObj: Icar = {
        ...this.carsForm.value,
        id: this.editId
      }
      this._service.onUpdate(createObj).subscribe(res => {
        this._service.updateSub$.next(createObj)
        this.carsForm.reset()
        this.isInEditMode = false
      })
    }
  }

}
