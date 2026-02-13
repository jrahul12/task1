import { Component, Input, OnInit } from '@angular/core';
import { Iblog } from '../../model/data';
import { BlogService } from '../../services/blog.service';
import { ConfirmationService } from '../../services/confirmation.service';

@Component({
  selector: 'app-blog-card',
  templateUrl: './blog-card.component.html',
  styleUrls: ['./blog-card.component.scss']
})
export class BlogCardComponent implements OnInit {
  @Input() blog!: Iblog
  constructor(private _service: BlogService,
    private _confirm: ConfirmationService
  ) { }

  ngOnInit(): void {
  }

  onRemove(blogId: string) {
    this._confirm.confirmation().subscribe((input: boolean) => {
      if (input) {
        this._service.onRemove(blogId).subscribe(res => {
          this._service.removeSub$.next(blogId)
        })
      }
    })
  }

  onEdit(blog: Iblog) {
    this._service.editSub$.next(blog)
  }
}
