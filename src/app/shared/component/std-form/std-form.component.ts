import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istd } from '../../model/data';
import { StdService } from '../../services/std.service';

@Component({
  selector: 'app-std-form',
  templateUrl: './std-form.component.html',
  styleUrls: ['./std-form.component.scss']
})
export class StdFormComponent implements OnInit {

  @ViewChild('stdForm') stdForm!: NgForm;

  isInEditMode: boolean = false;
  editId!: string;

  constructor(private _service: StdService) { }

  ngOnInit(): void {
    this._service.onEdit$.subscribe(res => {
      this.stdForm.form.patchValue(res);
      this.isInEditMode = true;
      this.editId = res.stdId!;
    });
  }

  onAdd() {
    if (this.stdForm.valid) {

      const createObj: Istd = this.stdForm.value;

      this._service.onAdd(createObj).subscribe(res => {

        const newStd: Istd = {
          ...createObj,
          stdId: res.name
        };

        this._service.addsub(newStd);
        this.stdForm.reset();
        this.isInEditMode = false;
      });
    }
  }

  onUpdate() {
    if (this.stdForm.valid) {

      const updatedObj: Istd = {
        ...this.stdForm.value,
        stdId: this.editId
      };

      this._service.onUpdate(updatedObj).subscribe({
        next: () => {

          this._service.updateSub(updatedObj);

          this.stdForm.reset();
          this.isInEditMode = false;
        }
      });
    }
  }
}
