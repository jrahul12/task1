import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { BlogService } from '../../services/blog.service';
import { Iblog } from '../../model/data';

@Component({
  selector: 'app-blog-form',
  templateUrl: './blog-form.component.html',
  styleUrls: ['./blog-form.component.scss']
})
export class BlogFormComponent implements OnInit {

  isInEditMode: boolean = false
  editId!: string
  @ViewChild('blogForm') blogForm!: NgForm
  constructor(private _blog: BlogService) { }

  ngOnInit(): void {
    this._blog.editSub$.subscribe(res => {
      this.blogForm.form.patchValue(res)
      this.isInEditMode = true
      this.editId = res.blogId
    })
  }

  onAdd() {
    if (this.blogForm.valid) {
      let createObj: Iblog = this.blogForm.value
      this._blog.onAdd(createObj).subscribe({
        next: data => {
          const newObj: Iblog = {
            ...createObj,
            blogId: data.name
          }
          this._blog.addSub$.next(newObj)
          this.blogForm.reset()
        }
      })
    }
  }

  onUpdate() {
    if (this.blogForm.valid) {
      let createObj: Iblog = {
        ...this.blogForm.value,
        blogId: this.editId
      }
      this._blog.onUpdate(createObj).subscribe(res => {
        this._blog.updateSub$.next(createObj)
        this.isInEditMode = false
        this.blogForm.reset()
      })
    }
  }

}
