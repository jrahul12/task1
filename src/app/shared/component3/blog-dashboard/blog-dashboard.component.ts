import { Component, OnInit } from '@angular/core';
import { BlogService } from '../../services/blog.service';
import { Iblog } from '../../model/data';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-blog-dashboard',
  templateUrl: './blog-dashboard.component.html',
  styleUrls: ['./blog-dashboard.component.scss']
})
export class BlogDashboardComponent implements OnInit {

  blogArr: Iblog[] = []

  constructor(private _blog: BlogService,
    private _snackBar: SnackbarService
  ) { }

  ngOnInit(): void {
    this.fetchAll()
    this.onAdd()
    this.onRemove()
    this.onUpdate()
  }

  fetchAll() {
    this._blog.fetchAll().subscribe(res => {
      this.blogArr = res
      this._snackBar.success(`Card Fetched SuccessFully`)
    })
  }

  onAdd() {
    this._blog.addSub$.subscribe(res => {
      this.blogArr.unshift(res)
      this._snackBar.success(`Card Added SuccessFully`)
    })
  }

  onRemove() {
    this._blog.removeSub$.subscribe(res => {
      let value = this.blogArr.findIndex(b => b.blogId === res)
      if (value > -1) {
        this.blogArr.splice(value, 1)
        this._snackBar.success(`Card Removed SuccessFully`)
      }
    })
  }

  onUpdate() {
    this._blog.updateSub$.subscribe(res => {
      let Index = this.blogArr.findIndex(b => b.blogId === res.blogId)
      this.blogArr[Index] = res
      this._snackBar.success(`Card Updated SuccessFully`)
    })
  }

}
