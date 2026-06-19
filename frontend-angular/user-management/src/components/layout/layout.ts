
import { Component, EventEmitter, Input, input, Output } from '@angular/core';
import { Header } from "../header/header";
import { RouterModule } from "@angular/router";
import { SideMenu } from '../side-menu/side-menu';

@Component({
  selector: 'app-layout',
  imports: [Header, RouterModule,SideMenu],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export class Layout {
  isSidebarOpen = false;

  toggleSidebar() {
    // Implementation for toggling sidebar;
    console.log("Sidebar toggled");
    this.isSidebarOpen = !this.isSidebarOpen;
  
  }
}
