import { Component, OnInit } from '@angular/core';
import { MovieService } from '../../services/movie.service';
import { IMovie } from '../../model/data';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-movie-dashboard',
  templateUrl: './movie-dashboard.component.html',
  styleUrls: ['./movie-dashboard.component.scss']
})
export class MovieDashboardComponent implements OnInit {

  movieArr: IMovie[] = []

  constructor(private _movie: MovieService,
    private _snackBar: SnackbarService
  ) { }

  ngOnInit(): void {
    this.fetchAll()
    this.onAdd()
    this.onRemove()
    this.onUpdate()
  }

  fetchAll() {
    this._movie.fetchAll().subscribe(res => {
      this.movieArr = res
      this._snackBar.success(`Movie Fetched SuccessFully`)
    })
  }

  onAdd() {
    this._movie.addSub$.subscribe(res => {
      this.movieArr.unshift(res)
      this._snackBar.success(`Movie Added SuccessFully`)
    })
  }

  onRemove() {
    this._movie.removeSub$.subscribe(res => {
      let value = this.movieArr.findIndex(m => m.movieId === res)
      if (value > -1) {
        this.movieArr.splice(value, 1)
        this._snackBar.success(`Movie Removed SuccessFully`)
      }
    })
  }

  onUpdate() {
    this._movie.updateSub$.subscribe(res => {
      let value = this.movieArr.findIndex(m => m.movieId === res.movieId)
      this.movieArr[value] = res
      this._snackBar.success(`Movie Updated SuccessFully`)
    })
  }

}
