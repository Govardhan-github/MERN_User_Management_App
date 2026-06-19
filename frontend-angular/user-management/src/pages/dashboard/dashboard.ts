import { Component } from '@angular/core';
import { Header } from '../../components/header/header';
import { ApiService } from '../../service/api-service';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  sub: any;
  bsub: any;
  constructor(private api : ApiService  ) {
    this.api.sub$.subscribe(value => {
      console.log("Received value from header component:", value);
      this.sub = value;
    });
    this.api.bsub$.subscribe(value => {
      console.log("Received value from header component using BehaviorSubject:", value);
      this.bsub = value;
    });
  }


}
