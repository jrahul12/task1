import { Component, Input, OnInit } from '@angular/core';
import { IDonation } from '../../model/data';
import { DonationService } from '../../services/donation.service';
import { ConfirmationService } from '../../services/confirmation.service';

@Component({
  selector: 'app-donation-card',
  templateUrl: './donation-card.component.html',
  styleUrls: ['./donation-card.component.scss']
})
export class DonationCardComponent implements OnInit {

  @Input() donation!: IDonation

  constructor(private _service: DonationService,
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

  onEdit(donation: IDonation) {
    this._service.editSub$.next(donation)
  }

}
