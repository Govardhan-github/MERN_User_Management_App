import { Component } from '@angular/core';
import { Router, RouterLink } from "@angular/router";

@Component({
  selector: 'app-admin-login',
  imports: [RouterLink],
  templateUrl: './admin-login.html',
  styleUrl: './admin-login.scss',
})
export class AdminLogin {
  constructor(private router: Router) {}
  submitHandler(event: Event) {
    event.preventDefault();
    console.log('Admin Login Form Submitted');
    this.router.navigate(['/dashboard']);
  }
}
