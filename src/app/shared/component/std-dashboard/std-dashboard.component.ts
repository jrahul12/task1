import { Component, OnInit } from '@angular/core';
import { StdService } from '../../services/std.service';
import { Istd } from '../../model/data';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-std-dashboard',
  templateUrl: './std-dashboard.component.html',
  styleUrls: ['./std-dashboard.component.scss']
})
export class StdDashboardComponent implements OnInit {

  stdArr: Istd[] = [];

  constructor(private _std: StdService,
    private _snackBar: SnackbarService
  ) { }

  ngOnInit(): void {
    this.fetchAll();
    this.handleAdd();
    this.handleRemove();
    this.handleUpdate();
  }

  fetchAll() {
    this._std.fetchAll().subscribe(res => {
      this.stdArr = res;
      this._snackBar.success(`Students Fetched SuccessFully`)
    });
  }

  handleAdd() {
    this._std.addObs.subscribe(res => {
      this.stdArr.unshift(res);
      this._snackBar.success(`Students Added SuccessFully`)
    });
  }

  handleRemove() {
    this._std.removeObs.subscribe(id => {
      const index = this.stdArr.findIndex(s => s.stdId === id);
      if (index > -1) {
        this.stdArr.splice(index, 1);
        this._snackBar.success(`Students Removed SuccessFully`)
      }
    });
  }

  handleUpdate() {
    this._std.updateObs.subscribe(updatedStd => {
      const index = this.stdArr.findIndex(s => s.stdId === updatedStd.stdId);
      if (index > -1) {
        this.stdArr[index] = updatedStd;
        console.log(updatedStd);
        this._snackBar.success(`Students Updated SuccessFully`)
      }
    });
  }
}
