import { Component, Input, SimpleChanges } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSidenavModule} from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-side-menu',
  imports: [MatSidenavModule, MatFormFieldModule, MatSelectModule, MatButtonModule,MatIconModule,RouterModule],
  templateUrl: './side-menu.html',
  styleUrl: './side-menu.scss',
})
export class SideMenu {

  @Input() isOpen = true;

   ngOnChanges(changes: SimpleChanges) {
    console.log('isOpen:', changes['isOpen']?.currentValue);
  }

}
