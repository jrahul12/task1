import { Component, Input, OnInit } from '@angular/core';
import { IMovie } from '../../model/data';
import { MovieService } from '../../services/movie.service';
import { ConfirmationService } from '../../services/confirmation.service';

@Component({
  selector: 'app-movie-card',
  templateUrl: './movie-card.component.html',
  styleUrls: ['./movie-card.component.scss']
})
export class MovieCardComponent implements OnInit {

  @Input() movie!: IMovie

  constructor(private _movie: MovieService,
    private _confirm: ConfirmationService
  ) { }

  ngOnInit(): void {
  }

  onRemove(movieId: string) {
    this._confirm.confirmation().subscribe((flag: boolean) => {
      if (flag) {
        this._movie.onRemove(movieId).subscribe(res => {
          this._movie.removeSub$.next(movieId)
        })
      }
    })
  }

  onEdit(movie: IMovie) {
    this._movie.editSub$.next(movie)
  }
}
