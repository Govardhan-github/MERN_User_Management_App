import { Component } from '@angular/core';
import { EmployeeLogin } from '../../components/employee-login/employee-login';
import { AdminLogin } from '../../components/admin-login/admin-login';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [EmployeeLogin,AdminLogin],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  loginType: any;

  constructor(private router : ActivatedRoute){
    // this.loginType = this.router.snapshot.paramMap.get('type') || '';

    // console.log(this.loginType);
  }

   ngOnInit() {
    this.router.params.subscribe(params =>{ 
      console.log(params);
      this.loginType = params['type'];
    } );
  
  }

}
