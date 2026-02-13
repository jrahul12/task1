import { Injectable } from '@angular/core';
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


}
