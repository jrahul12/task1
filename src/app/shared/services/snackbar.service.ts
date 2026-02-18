import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {

  constructor() { }

  success(title: string) {
    Swal.fire({
      title: title,
      icon: "success",
      draggable: true,
      confirmButtonColor: "#3085d6"
    });
  }

  loader$: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false)

}
