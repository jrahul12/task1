import { Component, OnInit } from '@angular/core';
import { DonationService } from '../../services/donation.service';
import { IDonation } from '../../model/data';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-donation-dashboard',
  templateUrl: './donation-dashboard.component.html',
  styleUrls: ['./donation-dashboard.component.scss']
})
export class DonationDashboardComponent implements OnInit {
  donationArr: IDonation[] = []
  constructor(private _donate: DonationService,
    private _snackBar: SnackbarService
  ) { }

  ngOnInit(): void {
    this.fetchAll()
    this.onAdd()
    this.onRemove()
    this.onUpdate()
  }

  fetchAll() {
    this._donate.fetchAll().subscribe(res => {
      this.donationArr = res
      this._snackBar.success(`Donation Fetched SuccessFully`)
    })
  }

  onAdd() {
    this._donate.addSub$.subscribe(res => {
      this.donationArr.unshift(res)
      this._snackBar.success(`Donation Added SuccessFully`)
    })
  }

  onRemove() {
    this._donate.removeSub$.subscribe(res => {
      let value = this.donationArr.findIndex(d => d.id === res)
      if (value > -1) {
        this.donationArr.splice(value, 1)
        this._snackBar.success(`Donation Removed SuccessFully`)
      }
    })
  }

  onUpdate() {
    this._donate.updateSub$.subscribe(res => {
      let Index = this.donationArr.findIndex(d => d.id === res.id)
      this.donationArr[Index] = res
      this._snackBar.success(`Donation Updated SuccessFully`)
    })
  }

}
