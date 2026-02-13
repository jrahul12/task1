import { Component, OnInit, ViewChild } from '@angular/core';
import { DonationService } from '../../services/donation.service';
import { NgForm } from '@angular/forms';
import { IDonation } from '../../model/data';

@Component({
  selector: 'app-donation-form',
  templateUrl: './donation-form.component.html',
  styleUrls: ['./donation-form.component.scss']
})
export class DonationFormComponent implements OnInit {

  @ViewChild('donationForm') donationForm!: NgForm
  isInEditMode: boolean = false
  editId!: string
  constructor(private _donation: DonationService
  ) { }

  ngOnInit(): void {
    this._donation.editSub$.subscribe(res => {
      this.donationForm.form.patchValue(res)
      this.isInEditMode = true
      this.editId = res.id
    })
  }

  onAdd() {
    if (this.donationForm.valid) {
      let createObj: IDonation = this.donationForm.value
      this._donation.onAdd(createObj).subscribe({
        next: data => {
          const newObj: IDonation = {
            ...createObj,
            id: data.name
          }
          this._donation.addSub$.next(newObj)
          this.donationForm.reset()
        }
      })
    }
  }

  onUpdate() {
    if (this.donationForm.value) {
      let createObj: IDonation = {
        ...this.donationForm.value,
        id: this.editId
      }
      this._donation.onUpdate(createObj).subscribe(res => {
        this._donation.updateSub$.next(createObj)
        this.donationForm.reset()
        this.isInEditMode = false
      })
    }
  }

}
