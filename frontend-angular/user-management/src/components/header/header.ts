import { Component, EventEmitter, Output, output } from '@angular/core';
import {MatIconModule} from '@angular/material/icon';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { ApiService } from '../../service/api-service';
@Component({
  selector: 'app-header',
  imports: [MatToolbarModule, MatButtonModule, MatIconModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})

export class Header {
  constructor(private api : ApiService) {}
  @Output() sidebarToggled = new EventEmitter<void>();

  toggleSidebar(){

    console.log("Sidebar toggled from header"); 
    this.sidebarToggled.emit();
    console.log("Event emitted from header",this.sidebarToggled);

  }
  onSelectHandler(event : Event){
     const selectedValue = (event.target as HTMLSelectElement).value;
    console.log("Button clicked in header component");
    this.api
    this.api.sub$.next(selectedValue);
    this.api.bsub$.next(selectedValue);

  }
}
