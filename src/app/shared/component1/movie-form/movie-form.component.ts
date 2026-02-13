import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { IMovie } from '../../model/data';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-movie-form',
  templateUrl: './movie-form.component.html',
  styleUrls: ['./movie-form.component.scss']
})
export class MovieFormComponent implements OnInit {
  isInEditMode: boolean = false
  editId!: string
  @ViewChild('movieForm') movieForm!: NgForm
  constructor(private _service: MovieService) { }

  ngOnInit(): void {
    this._service.editSub$.subscribe(res => {
      this.movieForm.form.patchValue(res)
      this.isInEditMode = true
      this.editId = res.movieId
    })
  }

  onAdd() {
    if (this.movieForm.valid) {
      const createObj: IMovie = this.movieForm.value;
      this._service.onAdd(createObj).subscribe({
        next: data => {
          const newObj: IMovie = {
            ...createObj,
            movieId: data.name
          }
          this._service.addSub$.next(newObj)
          this.movieForm.reset()
        }
      })
    }
  }

  onUpdate() {
    if (this.movieForm.valid) {
      let createObj: IMovie = {
        ...this.movieForm.value,
        movieId: this.editId
      }
      this._service.onUpdate(createObj).subscribe(res => {
        this._service.updateSub$.next(createObj)
        this.isInEditMode = false
        this.movieForm.reset()
      })
    }
  }
}
